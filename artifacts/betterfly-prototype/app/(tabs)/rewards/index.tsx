import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Header } from '@/components/ds/Header';
import { useAppState } from '@/context/AppStateContext';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const LOCKED_REWARDS = [
  { id: 'starbucks', title: 'Starbucks Gift Card', subtitle: 'Partner reward', tag: 'Gift', remaining: 200 },
  { id: 'cleaners', title: 'Clean Energy Credit', subtitle: 'Community impact', tag: 'Green', remaining: 350 },
];

const AVAILABLE_REWARDS = [
  { id: 'plant-tree', title: 'Plant a Tree', subtitle: 'Reforestation initiative', tag: 'Donation' },
  { id: 'yoga', title: 'Yoga Class', subtitle: 'Wellness session', tag: 'Wellness' },
];

const CLAIMED_GROUPS = [
  {
    category: 'Gift',
    count: 2,
    recent: { title: 'Movie Tickets', time: 'Claimed 2 days ago' },
  },
  {
    category: 'Donation',
    count: 3,
    recent: { title: 'Plant a Tree', time: 'Claimed 1 week ago' },
  },
];

export default function RewardsLandingScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { rewardReady } = useAppState();

  return (
    <View style={s.root}>
      <Header title="Rewards" showBack />
      <ScrollView
        style={s.scroll}
        contentContainerStyle={[s.scrollContent, { paddingTop: space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.sectionHeader}>
          <Text style={s.sectionTitle}>Available Rewards</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.carouselContent}
          style={s.carousel}
        >
          {rewardReady ? (
            AVAILABLE_REWARDS.map((reward) => (
              <View key={reward.id} style={s.rewardCard}>
                <View style={s.rewardImgPlaceholder}>
                  <View style={s.rewardTag}>
                    <Text style={s.rewardTagText}>{reward.tag}</Text>
                  </View>
                </View>
                <Text style={s.rewardTitle}>{reward.title}</Text>
                <Text style={s.rewardSubtitle}>{reward.subtitle}</Text>
                <Pressable style={s.claimBtn}>
                  <Text style={s.claimBtnText}>Claim</Text>
                </Pressable>
              </View>
            ))
          ) : (
            LOCKED_REWARDS.map((reward) => (
              <View key={reward.id} style={s.rewardCard}>
                <View style={s.rewardImgPlaceholder}>
                  <View style={s.rewardTag}>
                    <Text style={s.rewardTagText}>{reward.tag}</Text>
                  </View>
                </View>
                <Text style={s.rewardTitle}>{reward.title}</Text>
                <Text style={s.rewardSubtitle}>{reward.subtitle}</Text>
                <View style={s.progressTrack}>
                  <LinearGradient
                    colors={['#C8E636', '#5CB85C']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[s.progressFill, { width: '60%' }]}
                  />
                </View>
                <View style={s.unlockRow}>
                  <Image
                    source={require('@/assets/images/butterfly-reward.png')}
                    resizeMode="contain"
                    style={s.unlockIcon}
                  />
                  <Text style={s.unlockText}>{reward.remaining} until unlock</Text>
                </View>
              </View>
            ))
          )}
        </ScrollView>

        {rewardReady && (
          <>
            <Text style={s.claimedTitle}>Claimed Rewards</Text>

            {CLAIMED_GROUPS.map((group) => (
              <View key={group.category} style={s.claimedCard}>
                <View style={s.claimedCardHeader}>
                  <View>
                    <Text style={s.claimedCategory}>{group.category}</Text>
                    <Text style={s.claimedSubLabel}>Recent unlock</Text>
                  </View>
                  <View style={s.claimedBadge}>
                    <Text style={s.claimedBadgeText}>{group.count} claimed</Text>
                  </View>
                </View>
                <View style={s.claimedItem}>
                  <View style={s.claimedItemImg} />
                  <View style={s.claimedItemInfo}>
                    <Text style={s.claimedItemTitle}>{group.recent.title}</Text>
                    <Text style={s.claimedItemTime}>{group.recent.time}</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        <View style={{ height: space['8xl'] }} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: space['2xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
  },

  carousel: { marginHorizontal: -space['3xl'], marginBottom: space['4xl'] },
  carouselContent: { paddingHorizontal: space['3xl'], gap: space['2xl'] },

  rewardCard: {
    width: 300,
  },
  rewardImgPlaceholder: {
    width: '100%',
    height: 180,
    borderRadius: radius.lg,
    backgroundColor: '#3A3F35',
    marginBottom: space.lg,
    overflow: 'hidden',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    padding: space.lg,
  },
  rewardTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  rewardTagText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#FFFFFF',
  },
  rewardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
    marginBottom: 2,
  },
  rewardSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
    marginBottom: space['2xl'],
  },

  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral[200],
    overflow: 'hidden',
    marginBottom: space.lg,
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  unlockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  unlockIcon: {
    width: 18,
    height: 18,
  },
  unlockText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
  },

  claimBtn: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  claimBtnText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: '#FFFFFF',
  },

  claimedTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
  },

  claimedCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.lg,
    padding: space['3xl'],
    marginBottom: space['2xl'],
  },
  claimedCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: space['2xl'],
  },
  claimedCategory: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  claimedSubLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
    marginTop: 2,
  },
  claimedBadge: {
    backgroundColor: '#E8F0E8',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  claimedBadgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.green[700] as string,
  },
  claimedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceDefault as string,
    borderRadius: radius.base,
    padding: space['2xl'],
    gap: space['2xl'],
  },
  claimedItemImg: {
    width: 48,
    height: 48,
    borderRadius: radius.base,
    backgroundColor: '#D5CEB5',
  },
  claimedItemInfo: { flex: 1 },
  claimedItemTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  claimedItemTime: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[500],
    marginTop: 2,
  },
});
