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
      <Image
        source={require('@/assets/images/butterfly-hero.png')}
        resizeMode="contain"
        style={heroStyles.butterflyIcon}
      />
      <Text style={heroStyles.value}>{value}</Text>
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
            source={require('@/assets/images/butterfly-reward.png')}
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
          colors={['#064E2B', '#0A7A3F', '#00E85C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[cardStyles.progressFill, { width: '45%' }]}
        />
      </View>

      <Pressable style={cardStyles.continueBtn}>
        <Text style={cardStyles.continueBtnText}>Continue</Text>
        <Feather name="chevron-right" size={14} color="#FFFFFF" />
      </Pressable>

      <Image
        source={require('@/assets/images/butterfly-glow.png')}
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

function MissionScoreCard({ score, title, subtitle, icon, color, completed }: { score: number; title: string; subtitle: string; icon: string; color: string; completed?: boolean }) {
  return (
    <View style={scoreStyles.card}>
      <View style={scoreStyles.topRow}>
        <View style={scoreStyles.leftCol}>
          <Image
            source={require('@/assets/images/butterfly-reward.png')}
            resizeMode="contain"
            style={scoreStyles.badgeIcon}
          />
          <Text style={scoreStyles.score}>{score}</Text>
        </View>
        {completed ? (
          <View style={scoreStyles.checkCircle}>
            <Feather name="check" size={20} color={Colors.lime[400]} />
          </View>
        ) : (
          <Image
            source={require('@/assets/images/mission-status.png')}
            resizeMode="contain"
            style={scoreStyles.progressRingImg}
          />
        )}
      </View>
      <View style={scoreStyles.bottomSection}>
        <Text style={scoreStyles.title}>{title}</Text>
        <Text style={scoreStyles.subtitle}>{subtitle}</Text>
      </View>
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
        <View style={{ height: topPad + 44 }} />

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
              <MissionScoreCard score={66} title="Move your body" subtitle="33 of 40 minutes" icon="activity" color={Colors.lime[300]} />
              <MissionScoreCard score={50} title="Hydration" subtitle="Completed" icon="droplet" color={Colors.lime[300]} completed />
            </View>
          </View>
        </View>

        <Pressable style={styles.restartBtn} onPress={() => {
          if (Platform.OS === 'web') {
            window.location.href = '/value-prop';
          } else {
            router.replace('/value-prop');
          }
        }}>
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
    color: '#6F7772',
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
    paddingTop: space['2xl'],
    paddingBottom: space['2xl'],
  },
  butterflyIcon: {
    width: 40,
    height: 40,
    marginBottom: -space['3xl'],
    alignSelf: 'center',
    marginLeft: 120,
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
    marginTop: -space.sm,
  },
});

const tabStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    padding: 3,
    marginBottom: space['4xl'],
    borderWidth: 1,
    borderColor: Colors.neutral[300] as string,
  },
  chip: {
    paddingHorizontal: space['3xl'],
    paddingVertical: space.md,
    borderRadius: 999,
  },
  chipActive: {
    backgroundColor: Colors.neutral[200] as string,
  },
  chipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[500] as string,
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
    borderRadius: 999,
  },
  rewardIcon: {
    width: 18,
    height: 18,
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
    alignSelf: 'flex-start',
    width: '65%',
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.alpha.white55,
    paddingHorizontal: space['3xl'],
    paddingVertical: space.lg,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginTop: space['3xl'],
  },
  continueBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },
  decorButterfly: {
    position: 'absolute',
    right: -10,
    bottom: 8,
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
    width: 32,
    height: 32,
    borderRadius: 16,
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
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    padding: space['2xl'],
    minHeight: 160,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftCol: {
    gap: space.xs,
  },
  badgeIcon: {
    width: 22,
    height: 22,
  },
  score: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
  },
  progressRingImg: {
    width: 67,
    height: 67,
  },
  checkCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceInverse as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    marginTop: 'auto',
    paddingTop: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.md,
    color: Colors.textPrimary as string,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500] as string,
    marginTop: space.xs,
  },
});
