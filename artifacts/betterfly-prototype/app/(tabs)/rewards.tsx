import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, shadow } from '@/constants/spacing';

const REWARD_CATEGORIES = [
  { icon: 'gift' as const, label: 'Gift Cards', count: 24 },
  { icon: 'heart' as const, label: 'Wellness', count: 12 },
  { icon: 'star' as const, label: 'Experiences', count: 8 },
  { icon: 'globe' as const, label: 'Giving Back', count: 6 },
];

const RECENT_ACTIVITY = [
  { label: '10,000 Steps', amount: '+66', icon: 'trending-up' as const, time: 'Today' },
  { label: 'Hydration Goal', amount: '+50', icon: 'droplet' as const, time: 'Today' },
  { label: 'Meditation Session', amount: '+30', icon: 'sun' as const, time: 'Yesterday' },
  { label: 'Sleep Goal Met', amount: '+25', icon: 'moon' as const, time: 'Yesterday' },
];

export default function RewardsTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['4xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Rewards</Text>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Your Balance</Text>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceValue}>1,296</Text>
            <Image
              source={require('@/assets/images/butterfly-verified.png')}
              resizeMode="contain"
              style={styles.balanceIcon}
            />
          </View>
          <Text style={styles.balanceSubtext}>789 until next reward</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Redeem</Text>
          <View style={styles.categoryGrid}>
            {REWARD_CATEGORIES.map((cat) => (
              <View key={cat.label} style={styles.categoryCard}>
                <View style={styles.categoryIconBg}>
                  <Feather name={cat.icon} size={20} color={Colors.green[700]} />
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
                <Text style={styles.categoryCount}>{cat.count} options</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Earnings</Text>
          <View style={styles.activityList}>
            {RECENT_ACTIVITY.map((item, i) => (
              <View key={i} style={styles.activityRow}>
                <View style={styles.activityIconBg}>
                  <Feather name={item.icon} size={16} color={Colors.green[600]} />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityLabel}>{item.label}</Text>
                  <Text style={styles.activityTime}>{item.time}</Text>
                </View>
                <Text style={styles.activityAmount}>{item.amount}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  screenTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
    marginBottom: space['4xl'],
  },
  balanceCard: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.lg,
    padding: space['4xl'],
    alignItems: 'center',
    gap: space.md,
    marginBottom: space['4xl'],
  },
  balanceLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  balanceValue: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['6xl'],
    lineHeight: 68,
    color: Colors.textInverse as string,
  },
  balanceIcon: {
    width: 24,
    height: 24,
    marginLeft: -2,
    marginTop: space.sm,
  },
  balanceSubtext: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  section: {
    marginBottom: space['4xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.lg,
  },
  categoryCard: {
    width: '47%',
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space['3xl'],
    gap: space.md,
    ...shadow.small,
  },
  categoryIconBg: {
    width: 40,
    height: 40,
    borderRadius: radius.lg,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  categoryCount: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.textTertiary as string,
  },
  activityList: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    overflow: 'hidden',
    ...shadow.small,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    padding: space['2xl'],
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle as string,
  },
  activityIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.statusSuccessSurface as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityInfo: {
    flex: 1,
    gap: space['2xs'],
  },
  activityLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  activityTime: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.textTertiary as string,
  },
  activityAmount: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.statusSuccessStrong as string,
  },
});
