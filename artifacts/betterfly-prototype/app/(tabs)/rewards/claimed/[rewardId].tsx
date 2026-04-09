import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ds/Badge';
import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { REWARD_CATEGORY_LABELS } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize, borderWidth } from '@/constants/spacing';

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return iso;
  }
}

export default function ClaimedRewardDetailScreen() {
  const { rewardId } = useLocalSearchParams<{ rewardId: string }>();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { getClaimedById } = useRewardsFlow();
  const item = rewardId ? getClaimedById(rewardId) : undefined;

  const copyCode = async () => {
    if (!item?.redemptionCode) return;
    const code = item.redemptionCode;
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        Alert.alert('Copied', 'Redemption code copied to clipboard.');
        return;
      } catch {
        /* fall through */
      }
    }
    try {
      await Share.share({ message: code });
    } catch {
      Alert.alert('Redemption code', code);
    }
  };

  if (!item) {
    return (
      <View style={styles.root}>
        <Header title="Reward" showBack />
        <View style={[styles.empty, { paddingTop: topPad + space['7xl'] * 2 }]}>
          <Text style={[textStyles.h3, styles.emptyTitle]}>Not found</Text>
          <Button title="Back to claimed" onPress={() => router.replace('/(tabs)/rewards/claimed')} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Header title="Reward details" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Card padding="lg">
          <View style={styles.heroRow}>
            <View style={styles.heroIcon}>
              <Feather name="package" size={iconSize.md} color={Colors.interactivePrimaryOnDefault as string} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[textStyles.h2, styles.title]}>{item.title}</Text>
              <Text style={[textStyles.caption, styles.sub]}>{item.subtitle}</Text>
            </View>
          </View>
          <View style={styles.badgeRow}>
            <Badge label={REWARD_CATEGORY_LABELS[item.category]} variant="neutral" />
            <Badge label={`${item.points.toLocaleString()} pts`} variant="success" />
          </View>
          <Text style={[textStyles.small, styles.meta]}>Claimed {formatDate(item.claimedAt)}</Text>
        </Card>

        <Card padding="lg" variant="outlined">
          <Text style={[textStyles.labelMdStrong, styles.codeLabel]}>Redemption code</Text>
          <Pressable onPress={copyCode} style={styles.codeBox}>
            <Text style={[textStyles.paragraphRegularSemiBold, styles.codeText]}>{item.redemptionCode}</Text>
            <Feather name="copy" size={iconSize.sm} color={Colors.iconPrimary as string} />
          </Pressable>
          <Text style={[textStyles.caption, styles.hint]}>Tap to copy. Don’t share this code publicly.</Text>
        </Card>

        <View style={styles.instructions}>
          <Text style={[textStyles.labelMdStrong, styles.instTitle]}>How to use</Text>
          <Text style={[textStyles.paragraphSmall, styles.instBody]}>
            Open the partner site or app listed in your reward email (sent to your Betterfly address). Enter this code at
            checkout in the Gift card or Promo field. If you need help, contact support from your profile.
          </Text>
        </View>

        <Button title="Back to claimed list" variant="secondary" onPress={() => router.replace('/(tabs)/rewards/claimed')} />
        <View style={{ height: space['8xl'] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  content: { paddingHorizontal: space['3xl'], gap: space['3xl'] },
  empty: { paddingHorizontal: space['3xl'], gap: space['2xl'] },
  emptyTitle: { color: Colors.textPrimary as string },
  heroRow: { flexDirection: 'row', gap: space['2xl'], marginBottom: space['2xl'] },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: Colors.interactivePrimaryDefault as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: Colors.textPrimary as string },
  sub: { color: Colors.textSecondary as string, marginTop: space.sm },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  meta: { color: Colors.textTertiary as string, marginTop: space['2xl'] },
  codeLabel: { color: Colors.textPrimary as string, marginBottom: space.md },
  codeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: space['2xl'],
    borderRadius: radius.md,
    borderWidth: borderWidth.default,
    borderColor: Colors.borderDefault as string,
    backgroundColor: Colors.surfaceSunken as string,
  },
  codeText: { color: Colors.textPrimary as string, letterSpacing: 1 },
  hint: { color: Colors.textTertiary as string, marginTop: space.md },
  instructions: { gap: space.md },
  instTitle: { color: Colors.textPrimary as string },
  instBody: { color: Colors.textSecondary as string },
});
