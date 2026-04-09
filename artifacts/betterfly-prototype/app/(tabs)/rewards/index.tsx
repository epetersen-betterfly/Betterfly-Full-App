import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ds/Badge';
import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { REWARD_CATEGORY_LABELS, type RewardCategoryId } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, shadow, iconSize, borderWidth } from '@/constants/spacing';

const CATEGORY_ICONS: Record<RewardCategoryId, keyof typeof Feather.glyphMap> = {
  gift_cards: 'gift',
  wellness: 'heart',
  experiences: 'star',
  giving_back: 'globe',
};

const RECENT_EARNINGS = [
  { label: '10,000 Steps', amount: '+66', icon: 'trending-up' as const, time: 'Today' },
  { label: 'Hydration Goal', amount: '+50', icon: 'droplet' as const, time: 'Today' },
  { label: 'Meditation Session', amount: '+30', icon: 'sun' as const, time: 'Yesterday' },
  { label: 'Sleep Goal Met', amount: '+25', icon: 'moon' as const, time: 'Yesterday' },
];

export default function RewardsLandingScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { pointBalance, catalog } = useRewardsFlow();

  const countsByCategory = React.useMemo(() => {
    const m: Record<RewardCategoryId, number> = {
      gift_cards: 0,
      wellness: 0,
      experiences: 0,
      giving_back: 0,
    };
    for (const r of catalog) {
      m[r.category] += 1;
    }
    return m;
  }, [catalog]);

  const nextRewardDelta = Math.max(0, 2000 - (pointBalance % 2000));

  return (
    <View style={styles.root}>
      <Header title="Rewards" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.balanceCard}>
          <Text style={[textStyles.labelMd, styles.balanceLabel]}>Your balance</Text>
          <View style={styles.balanceRow}>
            <Text style={[textStyles.numberDisplaySm, styles.balanceValue]}>{pointBalance.toLocaleString()}</Text>
            <Image
              source={require('@/assets/images/butterfly-verified.png')}
              resizeMode="contain"
              style={styles.balanceIcon}
            />
          </View>
          <Text style={[textStyles.caption, styles.balanceSubtext]}>
            {nextRewardDelta.toLocaleString()} pts to the next milestone
          </Text>
        </View>

        <View style={styles.navRow}>
          <Button title="Browse rewards" onPress={() => router.push('/(tabs)/rewards/available')} />
          <Button
            title="Claimed rewards"
            variant="secondary"
            onPress={() => router.push('/(tabs)/rewards/claimed')}
          />
        </View>

        <View style={styles.linkRow}>
          <Pressable onPress={() => router.push('/(tabs)/rewards/history')} style={styles.textLinkRow}>
            <Text style={[textStyles.labelMdStrong, styles.linkText]}>Reward history by category</Text>
            <Feather name="chevron-right" size={iconSize.sm} color={Colors.textLink as string} />
          </Pressable>
          <Pressable onPress={() => router.push('/(tabs)/rewards/donations')} style={styles.textLinkRow}>
            <Text style={[textStyles.labelMdStrong, styles.linkText]}>Donate your points</Text>
            <Feather name="chevron-right" size={iconSize.sm} color={Colors.textLink as string} />
          </Pressable>
        </View>

        <Text style={[textStyles.h2, styles.sectionTitle]}>Redeem</Text>
        <View style={styles.categoryGrid}>
          {(Object.keys(REWARD_CATEGORY_LABELS) as RewardCategoryId[]).map((cat) => (
            <Card
              key={cat}
              padding="md"
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/rewards/available',
                  params: { category: cat },
                })
              }
            >
              <View style={styles.categoryIconBg}>
                <Feather name={CATEGORY_ICONS[cat]} size={iconSize.smMd} color={Colors.green[700] as string} />
              </View>
              <Text style={[textStyles.labelMdStrong, styles.categoryLabel]}>{REWARD_CATEGORY_LABELS[cat]}</Text>
              <Text style={[textStyles.caption, styles.categoryCount]}>{countsByCategory[cat]} available</Text>
            </Card>
          ))}
        </View>

        <Text style={[textStyles.h2, styles.sectionTitle]}>Recent earnings</Text>
        <View style={styles.activityList}>
          {RECENT_EARNINGS.map((item, i) => (
            <View
              key={item.label}
              style={[styles.activityRow, i === RECENT_EARNINGS.length - 1 && styles.activityRowLast]}
            >
              <View style={styles.activityIconBg}>
                <Feather name={item.icon} size={iconSize.sm} color={Colors.green[600] as string} />
              </View>
              <View style={styles.activityInfo}>
                <Text style={[textStyles.labelMd, styles.activityLabel]}>{item.label}</Text>
                <Text style={[textStyles.small, styles.activityTime]}>{item.time}</Text>
              </View>
              <Badge label={item.amount} variant="success" />
            </View>
          ))}
        </View>

        <View style={{ height: space['8xl'] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  balanceCard: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.lg,
    padding: space['4xl'],
    alignItems: 'center',
    gap: space.md,
    marginBottom: space['4xl'],
  },
  balanceLabel: { color: Colors.alpha.white55 as string },
  balanceRow: { flexDirection: 'row', alignItems: 'flex-start' },
  balanceValue: { color: Colors.textInverse as string },
  balanceIcon: { width: 24, height: 24, marginLeft: -2, marginTop: space.sm },
  balanceSubtext: { color: Colors.alpha.white55 as string, textAlign: 'center' },
  navRow: { gap: space['2xl'], marginBottom: space['3xl'] },
  linkRow: { gap: space.lg, marginBottom: space['4xl'] },
  textLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: space.md,
  },
  linkText: { color: Colors.textLink as string },
  sectionTitle: { color: Colors.textPrimary as string, marginBottom: space['2xl'] },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.lg, marginBottom: space['4xl'] },
  categoryIconBg: {
    width: 40,
    height: 40,
    borderRadius: radius.lg,
    backgroundColor: Colors.green[50] as string,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.md,
  },
  categoryLabel: { color: Colors.textPrimary as string },
  categoryCount: { color: Colors.textTertiary as string, marginTop: space.xs },
  activityList: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    overflow: 'hidden',
    ...shadow.small,
    marginBottom: space['4xl'],
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    padding: space['2xl'],
    borderBottomWidth: borderWidth.default,
    borderBottomColor: Colors.borderSubtle as string,
  },
  activityRowLast: { borderBottomWidth: 0 },
  activityIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.statusSuccessSurface as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityInfo: { flex: 1, gap: space['2xs'] },
  activityLabel: { color: Colors.textPrimary as string },
  activityTime: { color: Colors.textTertiary as string },
});
