import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { Input } from '@/components/ds/Input';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { NGO_CAUSES } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize, borderWidth } from '@/constants/spacing';

export default function NgoDetailScreen() {
  const { ngoId } = useLocalSearchParams<{ ngoId: string }>();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { pointBalance, donatePoints } = useRewardsFlow();
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState('');

  const ngo = useMemo(() => NGO_CAUSES.find((n) => n.id === ngoId), [ngoId]);

  const parsedAmount = Math.floor(Number.parseInt(amount.replace(/[^0-9]/g, ''), 10) || 0);
  const canDonate = parsedAmount >= 1 && parsedAmount <= pointBalance;

  const submitDonation = () => {
    if (!ngo) return;
    const pts = parsedAmount;
    if (pts < 1 || pts > pointBalance) {
      Alert.alert('Check amount', 'Enter a whole number of points between 1 and your available balance.');
      return;
    }
    const ok = donatePoints(pts);
    if (!ok) {
      Alert.alert('Could not donate', 'Your balance may have changed. Try a smaller amount.');
      return;
    }
    setModalOpen(false);
    setAmount('');
    Alert.alert('Thank you', `You donated ${pts.toLocaleString()} points to ${ngo.name}.`);
  };

  if (!ngo) {
    return (
      <View style={styles.root}>
        <Header title="Partner" showBack />
        <View style={[styles.empty, { paddingTop: topPad + space['7xl'] * 2 }]}>
          <Text style={[textStyles.h3, { color: Colors.textPrimary as string }]}>Cause not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Header title={ngo.name} showBack />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={topPad}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.content, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Card padding="lg">
            <View style={styles.heroIcon}>
              <Feather name="sunrise" size={iconSize.md} color={Colors.interactivePrimaryOnDefault as string} />
            </View>
            <Text style={[textStyles.labelMd, styles.tagline]}>{ngo.tagline}</Text>
            <Text style={[textStyles.paragraphRegular, styles.body]}>{ngo.description}</Text>
            <View style={styles.impact}>
              <Feather name="info" size={iconSize.sm} color={Colors.statusInfoStrong as string} />
              <Text style={[textStyles.paragraphSmall, styles.impactText]}>{ngo.impactLine}</Text>
            </View>
          </Card>

          <View style={styles.balanceRow}>
            <Text style={[textStyles.caption, styles.balanceLabel]}>Your balance</Text>
            <Text style={[textStyles.labelLgStrong, styles.balanceVal]}>{pointBalance.toLocaleString()} pts</Text>
          </View>

          <Button title="Donate points" icon="heart" onPress={() => setModalOpen(true)} />

          <View style={{ height: space['8xl'] }} />
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal visible={modalOpen} animationType="fade" transparent statusBarTranslucent>
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.modalBackdropFill}
            onPress={() => setModalOpen(false)}
            accessibilityLabel="Dismiss"
          />
          <View style={[styles.modalCard, { paddingBottom: Math.max(insets.bottom, space['3xl']) }]}>
            <View style={styles.modalHandleRow}>
              <Text style={[textStyles.h3, styles.modalTitle]}>Donate to {ngo.name}</Text>
              <Pressable onPress={() => setModalOpen(false)} hitSlop={12} accessibilityLabel="Close">
                <Feather name="x" size={iconSize.md} color={Colors.iconSecondary as string} />
              </Pressable>
            </View>
            <Text style={[textStyles.paragraphSmall, styles.modalLead]}>
              Points convert to partner grants on a fixed schedule. You won’t see a progress bar for this donation yet —
              this flow confirms your intent only.
            </Text>
            <Input
              label="Amount (points)"
              keyboardType="number-pad"
              placeholder="e.g. 100"
              value={amount}
              onChangeText={setAmount}
            />
            <Text style={[textStyles.small, styles.modalHint]}>
              Available: {pointBalance.toLocaleString()} pts
              {parsedAmount > 0 ? ` · After: ${Math.max(0, pointBalance - parsedAmount).toLocaleString()} pts` : ''}
            </Text>
            <View style={styles.modalActions}>
              <Button title="Cancel" variant="ghost" onPress={() => setModalOpen(false)} />
              <Button title="Confirm donation" onPress={submitDonation} disabled={!canDonate} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  flex: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: space['3xl'], gap: space['3xl'] },
  empty: { paddingHorizontal: space['3xl'] },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: Colors.interactivePrimaryDefault as string,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  tagline: { color: Colors.textSecondary as string, marginBottom: space['2xl'] },
  body: { color: Colors.textPrimary as string },
  impact: {
    flexDirection: 'row',
    gap: space.md,
    marginTop: space['3xl'],
    padding: space['2xl'],
    borderRadius: radius.md,
    backgroundColor: Colors.statusInfoSurface as string,
  },
  impactText: { flex: 1, color: Colors.statusInfoStrong as string },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: space.md,
  },
  balanceLabel: { color: Colors.textTertiary as string },
  balanceVal: { color: Colors.textPrimary as string },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdropFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.surfaceOverlay as string,
  },
  modalCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderTopLeftRadius: radius.modal,
    borderTopRightRadius: radius.modal,
    paddingHorizontal: space['4xl'],
    paddingTop: space['4xl'],
    borderWidth: borderWidth.default,
    borderColor: Colors.borderSubtle as string,
    gap: space['2xl'],
  },
  modalHandleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  modalTitle: { flex: 1, color: Colors.textPrimary as string, paddingRight: space['2xl'] },
  modalLead: { color: Colors.textSecondary as string },
  modalHint: { color: Colors.textTertiary as string },
  modalActions: { gap: space.md, marginTop: space.md },
});
