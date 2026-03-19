import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ds/Badge';
import { Card } from '@/components/ds/Card';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile, missions } from '@/data/mock_data';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.green[950], Colors.forest[900]]}
        style={[styles.heroSection, { paddingTop: topPad + space['4xl'] }]}
      >
        <View style={styles.heroHeader}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.heroName}>{userProfile.firstName}</Text>
          </View>
          <Pressable style={styles.profileBtn}>
            <Text style={styles.profileInitials}>{userProfile.firstName[0]}{userProfile.lastName[0]}</Text>
          </Pressable>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1,250</Text>
            <Text style={styles.statLabel}>BetterFlies</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Active Benefits</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Missions</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad + space['4xl'] }]}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Missions</Text>
          <Pressable onPress={() => router.push('/missions')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        {missions.slice(0, 2).map((mission) => (
          <Card key={mission.id} variant="outlined" onPress={() => router.push('/missions')}>
            <View style={styles.missionRow}>
              <View style={[styles.missionIcon, mission.status === 'in_progress' && { backgroundColor: Colors.lime[100] }]}>
                <Feather name={mission.icon as any} size={20} color={mission.status === 'in_progress' ? Colors.lime[700] : Colors.green[600]} />
              </View>
              <View style={styles.missionInfo}>
                <Text style={styles.missionTitle}>{mission.title}</Text>
                <Text style={styles.missionReward}>{mission.reward}</Text>
                {mission.status === 'in_progress' && 'progress' in mission && 'total' in mission && (
                  <View style={styles.missionProgress}>
                    <ProgressBar progress={(mission.progress ?? 0) / (mission.total ?? 1)} height={6} variant="accent" />
                    <Text style={styles.missionProgressText}>{mission.progress}/{mission.total} days</Text>
                  </View>
                )}
              </View>
              {mission.status === 'available' && <Badge label="New" variant="info" />}
            </View>
          </Card>
        ))}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>

        <View style={styles.quickActions}>
          {[
            { icon: 'heart' as const, label: 'Benefits', route: '/benefits-hub' },
            { icon: 'shopping-bag' as const, label: 'Marketplace', route: '/marketplace' },
            { icon: 'activity' as const, label: 'Activation', route: '/activation' },
            { icon: 'target' as const, label: 'Missions', route: '/missions' },
          ].map((action) => (
            <Pressable
              key={action.label}
              style={styles.quickAction}
              onPress={() => router.push(action.route as any)}
            >
              <View style={styles.quickActionIcon}>
                <Feather name={action.icon} size={22} color={Colors.green[700]} />
              </View>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  heroSection: { paddingHorizontal: space['4xl'], paddingBottom: space['4xl'], borderBottomLeftRadius: radius.xxl, borderBottomRightRadius: radius.xxl },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space['4xl'] },
  greeting: { fontFamily: fontFamily.regular, fontSize: fontSize.base, color: Colors.alpha.white60 },
  heroName: { fontFamily: fontFamily.bold, fontSize: 28, color: Colors.textInverse as string },
  profileBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.alpha.white20, alignItems: 'center', justifyContent: 'center' },
  profileInitials: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textInverse as string },
  statsRow: { flexDirection: 'row', backgroundColor: Colors.alpha.white10, borderRadius: radius.base, padding: space['3xl'] },
  statCard: { flex: 1, alignItems: 'center', gap: 4 },
  statDivider: { width: 1, backgroundColor: Colors.alpha.white20, marginHorizontal: space.md },
  statValue: { fontFamily: fontFamily.bold, fontSize: 22, color: Colors.textInverse as string },
  statLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: Colors.alpha.white60 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], gap: space['2xl'] },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, color: Colors.textDefault },
  seeAll: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.green[700] },
  missionRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space['2xl'] },
  missionIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  missionInfo: { flex: 1, gap: 4 },
  missionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault },
  missionReward: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.lime[700] },
  missionProgress: { gap: space.xs, marginTop: space.md },
  missionProgressText: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: Colors.textSecondary },
  quickActions: { flexDirection: 'row', justifyContent: 'space-between' },
  quickAction: { alignItems: 'center', gap: space.md },
  quickActionIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  quickActionLabel: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textDefault },
});
