import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, shadow } from '@/constants/spacing';

const UPCOMING_DROPS = [
  { title: 'Amazon Gift Card', betterflies: 500, icon: 'gift' as const, available: true },
  { title: 'Spotify Premium — 1 Month', betterflies: 750, icon: 'music' as const, available: true },
  { title: 'Charity Donation — $10', betterflies: 300, icon: 'heart' as const, available: true },
  { title: 'Nike Voucher — $25', betterflies: 1200, icon: 'shopping-bag' as const, available: false },
  { title: 'Wellness Retreat Pass', betterflies: 2000, icon: 'sun' as const, available: false },
];

export default function BuddyDropTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  const userBalance = 1296;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['4xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Buddy Drop</Text>
        <Text style={styles.screenSubtitle}>
          Redeem your Betterflies for rewards, gift cards, and experiences.
        </Text>

        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <Image
              source={require('@/assets/images/butterfly-verified.png')}
              resizeMode="contain"
              style={styles.balanceIcon}
            />
            <Text style={styles.balanceValue}>{userBalance.toLocaleString()}</Text>
          </View>
          <Text style={styles.balanceLabel}>Betterflies available</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Rewards</Text>
          <View style={styles.dropList}>
            {UPCOMING_DROPS.map((drop, i) => {
              const canRedeem = drop.available && userBalance >= drop.betterflies;
              return (
                <View key={i} style={[styles.dropCard, !drop.available && styles.dropCardLocked]}>
                  <View style={[styles.dropIconBg, canRedeem && styles.dropIconBgActive]}>
                    <Feather
                      name={drop.icon}
                      size={20}
                      color={canRedeem ? Colors.green[700] : Colors.textTertiary as string}
                    />
                  </View>
                  <View style={styles.dropInfo}>
                    <Text style={[styles.dropTitle, !drop.available && styles.dropTitleLocked]}>
                      {drop.title}
                    </Text>
                    <View style={styles.dropCostRow}>
                      <Image
                        source={require('@/assets/images/butterfly-verified.png')}
                        resizeMode="contain"
                        style={styles.dropCostIcon}
                      />
                      <Text style={[styles.dropCost, canRedeem && styles.dropCostActive]}>
                        {drop.betterflies.toLocaleString()}
                      </Text>
                    </View>
                  </View>
                  {canRedeem ? (
                    <View style={styles.redeemBadge}>
                      <Text style={styles.redeemText}>Redeem</Text>
                    </View>
                  ) : (
                    <Feather name="lock" size={16} color={Colors.textDisabled as string} />
                  )}
                </View>
              );
            })}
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
  },
  screenSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
    marginTop: space.md,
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
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  balanceIcon: {
    width: 28,
    height: 28,
  },
  balanceValue: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    lineHeight: 48,
    color: Colors.textInverse as string,
  },
  balanceLabel: {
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
  dropList: {
    gap: space.lg,
  },
  dropCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space['3xl'],
    ...shadow.small,
  },
  dropCardLocked: {
    opacity: 0.6,
  },
  dropIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceDisabled as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropIconBgActive: {
    backgroundColor: Colors.green[50],
  },
  dropInfo: {
    flex: 1,
    gap: space.xs,
  },
  dropTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  dropTitleLocked: {
    color: Colors.textDisabled as string,
  },
  dropCostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  dropCostIcon: {
    width: 14,
    height: 14,
  },
  dropCost: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.textTertiary as string,
  },
  dropCostActive: {
    color: Colors.statusSuccessStrong as string,
  },
  redeemBadge: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
  },
  redeemText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
