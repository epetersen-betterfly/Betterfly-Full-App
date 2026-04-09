import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ds/Badge';
import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { REWARD_CATEGORY_LABELS } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize } from '@/constants/spacing';

export default function ClaimRewardScreen() {
  const { rewardId } = useLocalSearchParams<{ rewardId: string }>();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { catalog, pointBalance, claimReward } = useRewardsFlow();

  const reward = useMemo(() => catalog.find((r) => r.id === rewardId), [catalog, rewardId]);
  const canAfford = reward ? pointBalance >= reward.points : false;

  if (!reward) {
    return (
      <View style={styles.root}>
        <Header title="Claim" showBack />
        <View style={[styles.empty, { paddingTop: topPad + space['7xl'] * 2 }]}>
          <Text style={[textStyles.h3, styles.emptyTitle]}>Reward unavailable</Text>
          <Text style={[textStyles.paragraphSmall, styles.emptyBody]}>
            This reward may have already been claimed. Browse available rewards to pick another.
          </Text>
          <Button title="Back to catalog" onPress={() => router.replace('/(tabs)/rewards/available')} />
        </View>
      </View>
    );
  }

  const onConfirm = () => {
    if (!canAfford) return;
    claimReward(reward);
    router.replace('/(tabs)/rewards/claimed');
  };

  return (
    <View style={styles.root}>
      <Header title="Claim reward" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Card padding="lg">
          <View style={styles.heroIcon}>
            <Feather name="gift" size={iconSize.lg} color={Colors.interactivePrimaryOnDefault as string} />
          </View>
          <Text style={[textStyles.h2, styles.rewardTitle]}>{reward.title}</Text>
          <Text style={[textStyles.paragraphSmall, styles.rewardSub]}>{reward.subtitle}</Text>
          <View style={styles.badgeRow}>
            <Badge label={REWARD_CATEGORY_LABELS[reward.category]} variant="neutral" />
          </View>
          <View style={styles.divider} />
          <View style={styles.costRow}>
            <Text style={[textStyles.labelMd, styles.costLabel]}>Cost</Text>
            <Text style={[textStyles.labelLgStrong, styles.costValue]}>{reward.points.toLocaleString()} pts</Text>
          </View>
          <View style={styles.costRow}>
            <Text style={[textStyles.labelMd, styles.costLabel]}>Your balance</Text>
            <Text style={[textStyles.labelLgStrong, styles.balanceValue]}>{pointBalance.toLocaleString()} pts</Text>
          </View>
          {!canAfford && (
            <View style={styles.warn}>
              <Feather name="alert-circle" size={iconSize.sm} color={Colors.statusWarningStrong as string} />
              <Text style={[textStyles.caption, styles.warnText]}>
                You need {(reward.points - pointBalance).toLocaleString()} more points to claim this reward.
              </Text>
            </View>
          )}
        </Card>

        <View style={styles.steps}>
          <Text style={[textStyles.labelMdStrong, styles.stepsTitle]}>What happens next</Text>
          <Text style={[textStyles.paragraphSmall, styles.stepLine]}>1. We’ll confirm your balance and lock points.</Text>
          <Text style={[textStyles.paragraphSmall, styles.stepLine]}>2. Your code appears in Claimed rewards right away.</Text>
          <Text style={[textStyles.paragraphSmall, styles.stepLine]}>3. Follow the partner instructions on the detail page.</Text>
        </View>

        <Button title="Confirm & claim" onPress={onConfirm} disabled={!canAfford} />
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
  emptyBody: { color: Colors.textSecondary as string },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: Colors.interactivePrimaryDefault as string,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  rewardTitle: { color: Colors.textPrimary as string },
  rewardSub: { color: Colors.textSecondary as string, marginTop: space.md },
  badgeRow: { marginTop: space['2xl'] },
  divider: {
    height: 1,
    backgroundColor: Colors.borderSubtle as string,
    marginVertical: space['2xl'],
  },
  costRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: space.md },
  costLabel: { color: Colors.textSecondary as string },
  costValue: { color: Colors.interactivePrimaryDefault as string },
  balanceValue: { color: Colors.textPrimary as string },
  warn: {
    flexDirection: 'row',
    gap: space.md,
    alignItems: 'flex-start',
    marginTop: space['2xl'],
    padding: space['2xl'],
    borderRadius: radius.md,
    backgroundColor: Colors.statusWarningSurface as string,
  },
  warnText: { flex: 1, color: Colors.statusWarningStrong as string },
  steps: { gap: space.md },
  stepsTitle: { color: Colors.textPrimary as string },
  stepLine: { color: Colors.textSecondary as string },
});
