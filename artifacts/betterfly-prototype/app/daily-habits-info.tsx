import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const habits = [
  { icon: 'trending-up' as const, title: 'Steps & Activity', desc: 'Track your daily steps and physical activity', reward: '10 BetterFlies/day' },
  { icon: 'moon' as const, title: 'Sleep Tracking', desc: 'Log your sleep hours for wellness insights', reward: '5 BetterFlies/day' },
  { icon: 'sun' as const, title: 'Meditation', desc: 'Complete guided meditation sessions', reward: '15 BetterFlies/session' },
  { icon: 'droplet' as const, title: 'Hydration', desc: 'Track your daily water intake', reward: '5 BetterFlies/day' },
];

export default function DailyHabitsInfoScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.70} height={4} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Engagement & Daily Habits</Text>
          <Text style={styles.subtitle}>
            Build healthy habits and earn BetterFlies every day. The more you engage, the more your coverage grows.
          </Text>
        </View>

        <View style={styles.habitsList}>
          {habits.map((h, i) => (
            <View key={i} style={styles.habitCard}>
              <View style={styles.habitTop}>
                <View style={styles.habitIcon}>
                  <Feather name={h.icon} size={20} color={Colors.green[600]} />
                </View>
                <View style={styles.habitText}>
                  <Text style={styles.habitTitle}>{h.title}</Text>
                  <Text style={styles.habitDesc}>{h.desc}</Text>
                </View>
              </View>
              <View style={styles.rewardBadge}>
                <Text style={styles.rewardText}>{h.reward}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Continue" onPress={() => router.push('/buddy-coach')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space.lg },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 120 },
  top: { gap: space['2xl'], marginBottom: space['4xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault as string },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string },
  habitsList: { gap: space['2xl'] },
  habitCard: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
  },
  habitTop: { flexDirection: 'row', gap: space['2xl'] },
  habitIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50] as string, alignItems: 'center', justifyContent: 'center' },
  habitText: { flex: 1, gap: space.xs },
  habitTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  habitDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary as string },
  rewardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.green[50],
    borderRadius: radius.lg,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.xs,
  },
  rewardText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.green[700] },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'] },
});
