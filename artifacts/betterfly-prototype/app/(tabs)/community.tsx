import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, shadow } from '@/constants/spacing';

const LEADERBOARD = [
  { rank: 1, name: 'Maria G.', score: '2,450', trend: 'up' },
  { rank: 2, name: 'James T.', score: '2,280', trend: 'up' },
  { rank: 3, name: 'Sarah J.', score: '1,296', trend: 'same', isYou: true },
  { rank: 4, name: 'Alex K.', score: '1,180', trend: 'down' },
  { rank: 5, name: 'Priya S.', score: '980', trend: 'up' },
];

const TEAM_CHALLENGES = [
  { title: 'Steps Marathon', participants: 48, daysLeft: 3, progress: 0.72 },
  { title: 'Hydration Week', participants: 32, daysLeft: 5, progress: 0.45 },
];

export default function CommunityTabScreen() {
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
        <Text style={styles.screenTitle}>Community</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Challenges</Text>
          <View style={styles.challengeList}>
            {TEAM_CHALLENGES.map((challenge, i) => (
              <View key={i} style={styles.challengeCard}>
                <View style={styles.challengeHeader}>
                  <Text style={styles.challengeTitle}>{challenge.title}</Text>
                  <View style={styles.daysLeftBadge}>
                    <Text style={styles.daysLeftText}>{challenge.daysLeft}d left</Text>
                  </View>
                </View>
                <View style={styles.challengeMeta}>
                  <Feather name="users" size={14} color={Colors.textTertiary as string} />
                  <Text style={styles.challengeMetaText}>{challenge.participants} participants</Text>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${challenge.progress * 100}%` }]} />
                </View>
                <Text style={styles.progressLabel}>{Math.round(challenge.progress * 100)}% complete</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Leaderboard</Text>
          <View style={styles.leaderboardCard}>
            {LEADERBOARD.map((entry) => (
              <View
                key={entry.rank}
                style={[styles.leaderboardRow, entry.isYou && styles.leaderboardRowHighlight]}
              >
                <Text style={styles.rankText}>#{entry.rank}</Text>
                <View style={styles.leaderboardAvatar}>
                  <Feather name="user" size={14} color={Colors.neutral[400]} />
                </View>
                <View style={styles.leaderboardInfo}>
                  <Text style={[styles.leaderboardName, entry.isYou && styles.leaderboardNameYou]}>
                    {entry.name} {entry.isYou && '(You)'}
                  </Text>
                </View>
                <Text style={styles.leaderboardScore}>{entry.score}</Text>
                <Feather
                  name={entry.trend === 'up' ? 'trending-up' : entry.trend === 'down' ? 'trending-down' : 'minus'}
                  size={14}
                  color={entry.trend === 'up' ? Colors.statusSuccessStrong as string : entry.trend === 'down' ? Colors.statusErrorDefault as string : Colors.textTertiary as string}
                />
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
  section: {
    marginBottom: space['4xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
  },
  challengeList: {
    gap: space['2xl'],
  },
  challengeCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space['3xl'],
    gap: space.lg,
    ...shadow.small,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  challengeTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  daysLeftBadge: {
    backgroundColor: Colors.statusWarningSurface as string,
    paddingHorizontal: space.lg,
    paddingVertical: space.xs,
    borderRadius: radius.full,
  },
  daysLeftText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.statusWarningStrong as string,
  },
  challengeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  challengeMetaText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textTertiary as string,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceDisabled as string,
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.statusSuccessDefault as string,
  },
  progressLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.textTertiary as string,
  },
  leaderboardCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    overflow: 'hidden',
    ...shadow.small,
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle as string,
  },
  leaderboardRowHighlight: {
    backgroundColor: Colors.surfaceSelected as string,
  },
  rankText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
    width: 28,
  },
  leaderboardAvatar: {
    width: 32,
    height: 32,
    borderRadius: radius.base,
    backgroundColor: Colors.surfaceDisabled as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  leaderboardNameYou: {
    fontFamily: fontFamily.semibold,
    color: Colors.statusSuccessStrong as string,
  },
  leaderboardScore: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
});
