import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/ds/Badge';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { missions } from '@/data/mock_data';

export default function MissionsScreen() {
  return (
    <View style={styles.container}>
      <Header title="Missions" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <LinearGradient
          colors={[Colors.lime[100], Colors.green[100]]}
          style={styles.rewardCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.rewardIcon}>
            <Feather name="award" size={28} color={Colors.lime[700]} />
          </View>
          <View style={styles.rewardInfo}>
            <Text style={styles.rewardValue}>1,250 BetterFlies</Text>
            <Text style={styles.rewardLabel}>Complete missions to earn more rewards</Text>
          </View>
        </LinearGradient>

        <Text style={styles.sectionTitle}>Available Missions</Text>

        {missions.map((mission) => (
          <Card key={mission.id} variant="outlined">
            <View style={styles.missionRow}>
              <View style={[
                styles.missionIcon,
                mission.status === 'in_progress' && { backgroundColor: Colors.lime[100] },
              ]}>
                <Feather
                  name={mission.icon as any}
                  size={22}
                  color={mission.status === 'in_progress' ? Colors.lime[700] : Colors.green[600]}
                />
              </View>
              <View style={styles.missionInfo}>
                <View style={styles.missionHeader}>
                  <Text style={styles.missionTitle}>{mission.title}</Text>
                  {mission.status === 'available' && <Badge label="New" variant="info" />}
                  {mission.status === 'in_progress' && <Badge label="In Progress" variant="warning" />}
                </View>
                <Text style={styles.missionDesc}>{mission.description}</Text>
                <View style={styles.missionFooter}>
                  <View style={styles.rewardBadge}>
                    <Feather name="star" size={14} color={Colors.lime[700]} />
                    <Text style={styles.rewardBadgeText}>{mission.reward}</Text>
                  </View>
                  <Badge label={mission.category} variant="neutral" />
                </View>
                {mission.status === 'in_progress' && 'progress' in mission && 'total' in mission && (
                  <View style={styles.progressSection}>
                    <ProgressBar progress={(mission.progress ?? 0) / (mission.total ?? 1)} height={6} variant="accent" />
                    <Text style={styles.progressText}>{mission.progress} of {mission.total} days completed</Text>
                  </View>
                )}
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['2xl'], gap: space['2xl'], paddingBottom: space['5xl'] },
  rewardCard: { flexDirection: 'row', alignItems: 'center', gap: space['3xl'], padding: space['3xl'], borderRadius: radius.base },
  rewardIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.alpha.white60, alignItems: 'center', justifyContent: 'center' },
  rewardInfo: { flex: 1, gap: space.xs },
  rewardValue: { fontFamily: fontFamily.bold, fontSize: fontSize.lg, color: Colors.green[900] },
  rewardLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.green[800] },
  sectionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, color: Colors.textDefault, marginTop: space.md },
  missionRow: { flexDirection: 'row', gap: space['2xl'] },
  missionIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  missionInfo: { flex: 1, gap: space.md },
  missionHeader: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  missionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault, flex: 1 },
  missionDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary },
  missionFooter: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  rewardBadge: { flexDirection: 'row', alignItems: 'center', gap: space.xs, backgroundColor: Colors.lime[50], paddingHorizontal: space.lg, paddingVertical: space.xs, borderRadius: radius.full },
  rewardBadgeText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.lime[700] },
  progressSection: { gap: space.xs, marginTop: space.md },
  progressText: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: Colors.textSecondary },
});
