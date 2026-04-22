import FadeImage from '@/components/FadeImage';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const CIRCLES = [
  { label: 'Harbor & ...', letter: 'H', bg: Colors.surfaceInverse as string },
  { label: 'Besties', icon: 'groups' as const, bg: '#6B705C' },
  { label: 'Design Dpt', icon: 'groups' as const, bg: '#7B6F3E' },
  { label: 'Runners', icon: 'groups' as const, bg: '#5C6B5C' },
];

const FEED_ITEMS = [
  {
    name: 'Emily R',
    time: 'Today',
    achievement: 'Set a Personal Best: Walking',
    icon: 'star',
    action: 'kudos',
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
  {
    name: 'Alex M',
    time: 'Today',
    achievement: 'Joined the Fall Weekend Challenge',
    icon: 'mountain',
    action: 'join',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    name: 'Sophia L',
    time: '1d ago',
    achievement: 'Completed their first challenge',
    icon: 'flame-pink',
    action: 'kudos',
    avatar: 'https://i.pravatar.cc/80?img=9',
  },
  {
    name: 'Sam S',
    time: '1d ago',
    achievement: 'Personal Highest Streak: 8 days',
    icon: 'check',
    action: 'kudos',
    avatar: 'https://i.pravatar.cc/80?img=33',
  },
  {
    name: 'John S',
    time: '2d ago',
    achievement: 'Completed the Roll the Hills: 20K Challenge',
    icon: 'flame-pink',
    action: 'kudos',
    avatar: 'https://i.pravatar.cc/80?img=15',
  },
];

export default function CommunityTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const [activeTab, setActiveTab] = useState<'active' | 'join'>('active');

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['4xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>My Circles</Text>

        <View style={styles.circlesRow}>
          {CIRCLES.map((c) => (
            <View key={c.label} style={styles.circleItem}>
              <View style={[styles.circleAvatar, { backgroundColor: c.bg }]}>
                {c.icon ? (
                  <MaterialIcons name="groups" size={22} color="#FFFFFF" />
                ) : (
                  <Text style={styles.circleLetter}>{c.letter}</Text>
                )}
              </View>
              <Text style={styles.circleLabel} numberOfLines={1}>{c.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.tabRow}>
          <Pressable
            style={[styles.tab, activeTab === 'active' && styles.tabActive]}
            onPress={() => setActiveTab('active')}
          >
            <Text style={[styles.tabText, activeTab === 'active' && styles.tabTextActive]}>Active Challenges</Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === 'join' && styles.tabActive]}
            onPress={() => setActiveTab('join')}
          >
            <Text style={[styles.tabText, activeTab === 'join' && styles.tabTextActive]}>Join a Challenge</Text>
          </Pressable>
        </View>

        <View style={styles.challengeCard}>
          <View style={styles.challengeBanner}>
            <FadeImage source={require('@/assets/images/5k-banner.png')} style={styles.bannerImage} resizeMode="contain" />
          </View>
          <View style={styles.challengeBody}>
            <Text style={styles.challengeTitle}>Sweater Weather 5K Stroll</Text>
            <View style={styles.progressRow}>
              <View style={styles.progressAvatar}>
                <Feather name="user" size={14} color={Colors.neutral[400]} />
              </View>
              <View style={styles.progressTrack}>
                <LinearGradient
                  colors={['#F5D44B', '#F2C07D', '#E8967A', '#E07085']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressFill, { width: '65%' }]}
                />
              </View>
            </View>
            <View style={styles.challengeMeta}>
              <MaterialIcons name="directions-walk" size={16} color={Colors.neutral[400]} />
              <Text style={styles.challengeMetaText}>  {'\u2022'} 65% complete {'\u2022'} 12 days to go</Text>
            </View>
          </View>
        </View>

        <View style={styles.feedHeaderRow}>
          <Text style={styles.feedTitle}>Feed</Text>
          <View style={styles.circlesBadge}>
            <View style={styles.circlesBadgeAvatars}>
              <View style={[styles.circlesBadgeAvatar, { backgroundColor: '#6B705C', zIndex: 2 }]}>
                <MaterialIcons name="groups" size={12} color="#FFFFFF" />
              </View>
              <View style={[styles.circlesBadgeAvatar, { backgroundColor: '#7B6F3E', marginLeft: -10, zIndex: 1 }]}>
                <MaterialIcons name="groups" size={12} color="#FFFFFF" />
              </View>
            </View>
            <Text style={styles.circlesBadgeText}>2 circles</Text>
            <Feather name="chevron-down" size={14} color={Colors.textPrimary as string} />
          </View>
        </View>

        {FEED_ITEMS.map((item, i) => (
          <View key={i} style={styles.feedCard}>
            <View style={styles.feedCardHeader}>
              <FadeImage source={{ uri: item.avatar }} style={styles.feedAvatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.feedName}>{item.name}</Text>
                <Text style={styles.feedTime}>{item.time}</Text>
              </View>
              {item.icon === 'star' && (
                <FadeImage source={require('@/assets/images/star-icon.png')} style={styles.feedIcon} resizeMode="contain" />
              )}
              {item.icon === 'mountain' && (
                <FadeImage source={require('@/assets/images/mountain-icon.png')} style={styles.feedIcon} resizeMode="contain" />
              )}
              {item.icon === 'flame-pink' && (
                <FadeImage source={require('@/assets/images/flame-icon.png')} style={styles.feedIcon} resizeMode="contain" />
              )}
              {item.icon === 'check' && (
                <FadeImage source={require('@/assets/images/check-icon.png')} style={styles.feedIcon} resizeMode="contain" />
              )}
            </View>
            <Text style={styles.feedAchievement}>{item.achievement}</Text>
            <Pressable style={styles.kudosBtn}>
              <Feather name={item.action === 'join' ? 'flag' : 'thumbs-up'} size={14} color={Colors.textPrimary as string} />
              <Text style={styles.kudosText}>{item.action === 'join' ? 'Join challenge' : 'Give Kudos'}</Text>
            </Pressable>
          </View>
        ))}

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
    marginBottom: space['3xl'],
  },
  circlesRow: {
    flexDirection: 'row',
    gap: space['2xl'],
    marginBottom: space['3xl'],
  },
  circleItem: {
    alignItems: 'center',
    width: 64,
  },
  circleAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  circleLetter: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: '#FFFFFF',
  },
  circleLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.textPrimary as string,
    textAlign: 'center',
  },
  tabRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    marginBottom: space['3xl'],
  },
  tab: {
    paddingHorizontal: space['3xl'],
    paddingVertical: space.lg,
    borderRadius: radius.full,
  },
  tabActive: {
    backgroundColor: '#EEECE2',
  },
  tabText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
  },
  tabTextActive: {
    color: Colors.textPrimary as string,
  },
  challengeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    overflow: 'hidden',
    marginBottom: space['4xl'],
  },
  challengeBanner: {
    height: 160,
    backgroundColor: '#F0EDE3',
    justifyContent: 'center',
    paddingHorizontal: space['3xl'],
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },
  bannerImage: {
    width: 140,
    height: 120,
  },
  challengeBody: {
    padding: space['2xl'],
  },
  challengeTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
    lineHeight: fontSize['2xl'] * 1.3,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space.lg,
  },
  progressAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.neutral[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.neutral[200],
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    borderRadius: 5,
    
  },
  challengeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  challengeMetaText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  feedHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space['2xl'],
  },
  feedTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: '#929087',
  },
  circlesBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    borderRadius: radius.full,
    paddingRight: space['2xl'],
    paddingLeft: 6,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
  },
  circlesBadgeAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circlesBadgeAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  circlesBadgeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  feedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    padding: space['2xl'],
    marginBottom: space['2xl'],
  },
  feedCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['2xl'],
  },
  feedAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedName: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  feedTime: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
  },
  feedIcon: {
    width: 28,
    height: 28,
  },
  feedIconMountain: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedIconCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#7CB342',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedAchievement: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
  },
  kudosBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    backgroundColor: '#F5F0DC',
    borderRadius: radius.full,
    paddingVertical: space['2xl'],
  },
  kudosText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
});
