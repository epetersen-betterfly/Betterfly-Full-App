import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeAppBar } from '@/components/ds/HomeAppBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const DAY_STATUS = ['missed', 'done', 'done', 'done', 'done', 'current', 'upcoming'] as const;

function HeroScore({ value }: { value: string }) {
  return (
    <View style={heroStyles.container}>
      <View style={heroStyles.valueRow}>
        <Text style={heroStyles.value}>{value}</Text>
        <Image
          source={require('@/assets/images/butterfly-verified.png')}
          resizeMode="contain"
          style={heroStyles.butterflyIcon}
        />
      </View>
      <Text style={heroStyles.label}>Betterflies</Text>
    </View>
  );
}

function TabToggle({ tabs, selected, onSelect }: { tabs: string[]; selected: number; onSelect: (i: number) => void }) {
  return (
    <View style={tabStyles.container}>
      {tabs.map((tab, i) => (
        <Pressable
          key={tab}
          onPress={() => onSelect(i)}
          style={[tabStyles.chip, selected === i && tabStyles.chipActive]}
        >
          <Text style={[tabStyles.chipText, selected === i && tabStyles.chipTextActive]}>{tab}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function ProfileCard() {
  return (
    <View style={cardStyles.card}>
      <View style={cardStyles.topRow}>
        <Text style={cardStyles.getStarted}>Get Started</Text>
        <View style={cardStyles.rewardBadge}>
          <Image
            source={require('@/assets/images/butterfly-verified.png')}
            resizeMode="contain"
            style={cardStyles.rewardIcon}
          />
          <Text style={cardStyles.rewardText}>+100</Text>
        </View>
      </View>

      <Text style={cardStyles.title}>Complete your profile</Text>
      <Text style={cardStyles.subtitle}>You're already 45% complete</Text>

      <View style={cardStyles.progressTrack}>
        <LinearGradient
          colors={[Colors.lime[400], Colors.amber[400]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[cardStyles.progressFill, { width: '45%' }]}
        />
      </View>

      <Pressable style={cardStyles.continueBtn}>
        <Text style={cardStyles.continueBtnText}>Continue</Text>
        <Feather name="chevron-right" size={14} color={Colors.textPrimary as string} />
      </Pressable>

      <Image
        source={require('@/assets/images/butterfly-verified.png')}
        resizeMode="contain"
        style={cardStyles.decorButterfly}
      />
    </View>
  );
}

function WeekTracker() {
  return (
    <View style={weekStyles.row}>
      {DAYS.map((day, i) => {
        const status = DAY_STATUS[i];
        return (
          <View key={day} style={weekStyles.dayCol}>
            <View style={[
              weekStyles.circle,
              status === 'done' && weekStyles.circleDone,
              status === 'current' && weekStyles.circleCurrent,
              status === 'missed' && weekStyles.circleMissed,
              status === 'upcoming' && weekStyles.circleUpcoming,
            ]}>
              {status === 'done' && <Feather name="check" size={14} color={Colors.textInverse as string} />}
              {status === 'missed' && <Feather name="x" size={14} color={Colors.neutral[400]} />}
              {status === 'current' && <View style={weekStyles.currentDot} />}
            </View>
            <Text style={[weekStyles.dayLabel, status === 'current' && weekStyles.dayLabelActive]}>{day}</Text>
          </View>
        );
      })}
    </View>
  );
}

function ProgressRing({ progress, size = 56 }: { progress: number; size?: number }) {
  const strokeWidth = 5;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const filled = circumference * progress;
  const remaining = circumference - filled;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: Colors.neutral[200],
        position: 'absolute',
      }} />
      <View style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: Colors.lime[400],
        borderTopColor: progress >= 0.75 ? Colors.lime[400] : Colors.neutral[200],
        borderRightColor: progress >= 0.5 ? Colors.lime[400] : Colors.neutral[200],
        borderBottomColor: progress >= 0.25 ? Colors.lime[400] : Colors.neutral[200],
        position: 'absolute',
        transform: [{ rotate: '-90deg' }],
      }} />
      <View style={{
        width: size - strokeWidth * 4,
        height: size - strokeWidth * 4,
        borderRadius: (size - strokeWidth * 4) / 2,
        backgroundColor: Colors.lime[100],
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Feather name="activity" size={20} color={Colors.textPrimary as string} />
      </View>
    </View>
  );
}

function MissionScoreCard({ score, title, subtitle, completed, progress }: {
  score: number;
  title: string;
  subtitle: string;
  completed?: boolean;
  progress?: number;
}) {
  return (
    <View style={scoreStyles.card}>
      <View style={scoreStyles.topRow}>
        <Image
          source={require('@/assets/images/butterfly-verified.png')}
          resizeMode="contain"
          style={scoreStyles.badgeIcon}
        />
        <Text style={scoreStyles.score}>{score}</Text>
      </View>
      <View style={scoreStyles.middleRow}>
        {completed ? (
          <View style={scoreStyles.checkCircle}>
            <Feather name="check" size={22} color={Colors.lime[400]} />
          </View>
        ) : (
          <ProgressRing progress={progress ?? 0} />
        )}
      </View>
      <Text style={scoreStyles.title}>{title}</Text>
      <Text style={scoreStyles.subtitle}>{subtitle}</Text>
    </View>
  );
}

export default function HomeTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const [statsTab, setStatsTab] = useState(0);
  const statValues = ['296', '12'];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: topPad + 60 }} />

        <HeroScore value={statValues[statsTab]} />

        <TabToggle
          tabs={['All Time', 'Today']}
          selected={statsTab}
          onSelect={setStatsTab}
        />

        <View style={styles.contentArea}>
          <ProfileCard />

          <View style={styles.missionsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's missions</Text>
              <Feather name="chevron-right" size={20} color={Colors.iconPrimary as string} />
            </View>

            <WeekTracker />

            <View style={styles.scoreRow}>
              <MissionScoreCard score={66} title="Move your body" subtitle="33 of 40 minutes" progress={0.82} />
              <MissionScoreCard score={50} title="Hydration" subtitle="Completed" completed />
            </View>
          </View>
        </View>

        <Pressable style={styles.restartBtn} onPress={() => router.replace('/')}>
          <Feather name="rotate-ccw" size={16} color={Colors.neutral[500]} />
          <Text style={styles.restartText}>Restart Onboarding</Text>
        </Pressable>

        <View style={{ height: 120 }} />
      </ScrollView>

      <HomeAppBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  contentArea: { paddingHorizontal: space['3xl'], gap: space['4xl'] },
  missionsSection: { gap: space['2xl'] },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: space['2xl'],
  },
  restartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    marginTop: space['4xl'],
    paddingVertical: space['2xl'],
  },
  restartText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
  },
});

const heroStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: space['4xl'],
    paddingBottom: space['2xl'],
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  butterflyIcon: {
    width: 28,
    height: 28,
    marginLeft: -4,
    marginTop: space.md,
  },
  value: {
    fontFamily: fontFamily.display,
    fontSize: 110,
    lineHeight: 110,
    color: Colors.textPrimary as string,
  },
  label: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.lg,
    color: Colors.textTertiary as string,
    marginTop: space.sm,
  },
});

const tabStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Colors.surfaceDisabled as string,
    borderRadius: radius.alert,
    padding: 3,
    marginBottom: space['4xl'],
    borderWidth: 1,
    borderColor: Colors.borderSubtle as string,
  },
  chip: {
    paddingHorizontal: space['3xl'],
    paddingVertical: space.lg,
    borderRadius: radius.xl,
  },
  chipActive: {
    backgroundColor: Colors.surfaceRaised as string,
    shadowColor: Colors.textPrimary as string,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  chipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textTertiary as string,
  },
  chipTextActive: {
    color: Colors.textPrimary as string,
    fontFamily: fontFamily.semibold,
  },
});

const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.lg,
    padding: space['3xl'],
    paddingBottom: space['4xl'],
    overflow: 'hidden',
    minHeight: 210,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space['3xl'],
  },
  getStarted: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.lime[400],
  },
  rewardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: Colors.alpha.white10,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    borderRadius: radius.base,
  },
  rewardIcon: {
    width: 16,
    height: 16,
  },
  rewardText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textInverse as string,
    marginBottom: space.xs,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.alpha.white12,
    marginTop: space.lg,
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: Colors.surfaceDefault as string,
    paddingHorizontal: space['3xl'],
    paddingVertical: space.lg,
    borderRadius: radius.lg,
    alignSelf: 'flex-start',
    marginTop: space['3xl'],
  },
  continueBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  decorButterfly: {
    position: 'absolute',
    right: -5,
    bottom: -5,
    width: 130,
    height: 130,
  },
});

const weekStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayCol: {
    alignItems: 'center',
    gap: space.sm,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceDisabled as string,
  },
  circleDone: {
    backgroundColor: Colors.surfaceInverse as string,
  },
  circleCurrent: {
    backgroundColor: Colors.cream[400] as string,
    borderWidth: 2,
    borderColor: Colors.surfaceInverse as string,
  },
  circleMissed: {
    backgroundColor: Colors.surfaceDisabled as string,
  },
  circleUpcoming: {
    backgroundColor: Colors.surfaceDisabled as string,
  },
  currentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceInverse as string,
  },
  dayLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.textTertiary as string,
  },
  dayLabelActive: {
    color: Colors.textPrimary as string,
    fontFamily: fontFamily.bold,
  },
});

const scoreStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space['2xl'],
    minHeight: 160,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  badgeIcon: {
    width: 20,
    height: 20,
  },
  score: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['3xl'],
    lineHeight: 40,
    color: Colors.textPrimary as string,
  },
  middleRow: {
    alignItems: 'flex-end',
    marginBottom: space['2xl'],
  },
  checkCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceInverse as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
    marginBottom: space.xs,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textTertiary as string,
  },
});
