import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight, iconSize } from '@/constants/spacing';

const RING_SIZE = 220;
const RING_STROKE = 8;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function HeroRing({ value, daysLeft }: { value: string; daysLeft: number }) {
  const progress = 0.72;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <View style={heroStyles.container}>
      <View style={heroStyles.multiplierBadge}>
        <LinearGradient
          colors={[Colors.lime[400], Colors.lime[500]]}
          style={heroStyles.multiplierCircle}
        >
          <Text style={heroStyles.multiplierText}>1x</Text>
        </LinearGradient>
        <View style={heroStyles.multiplierStem} />
      </View>

      <Svg width={RING_SIZE} height={RING_SIZE} style={heroStyles.ring}>
        <Defs>
          <SvgLinearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={Colors.lime[400]} />
            <Stop offset="1" stopColor={Colors.neutral[300]} />
          </SvgLinearGradient>
        </Defs>
        <Circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          stroke={Colors.neutral[200]}
          strokeWidth={RING_STROKE}
          fill="none"
        />
        <Circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          stroke="url(#ringGrad)"
          strokeWidth={RING_STROKE}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
        />
      </Svg>

      <View style={heroStyles.centerContent}>
        <Text style={heroStyles.label}>Betterflies</Text>
        <View style={heroStyles.valueRow}>
          <Text style={heroStyles.value}>{value}</Text>
          <Text style={heroStyles.butterfly}>🦋</Text>
        </View>
        <Text style={heroStyles.daysLeft}>{daysLeft} days left</Text>
      </View>
    </View>
  );
}

function TabChip({ tabs, selected, onSelect }: { tabs: string[]; selected: number; onSelect: (i: number) => void }) {
  return (
    <View style={tabStyles.container}>
      <View style={tabStyles.dot} />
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

function AppBar({ topPad }: { topPad: number }) {
  return (
    <View style={[appBarStyles.container, { paddingTop: topPad + space.md }]}>
      <Pressable style={appBarStyles.iconBtn} accessibilityRole="button" accessibilityLabel="Betterfly home">
        <Text style={appBarStyles.bfIcon}>🦋</Text>
      </Pressable>

      <View style={appBarStyles.rewardPill}>
        <Text style={appBarStyles.rewardText}>Next reward</Text>
        <Text style={appBarStyles.rewardIcon}>🦋</Text>
        <Text style={appBarStyles.rewardCount}>789</Text>
      </View>

      <Pressable style={appBarStyles.iconBtn} accessibilityRole="button" accessibilityLabel="Profile">
        <Feather name="user" size={iconSize.md} color={Colors.textDefault as string} />
      </Pressable>
    </View>
  );
}

function CalloutCard() {
  return (
    <View style={calloutStyles.card}>
      <View style={calloutStyles.leftContent}>
        <Text style={calloutStyles.label}>Get Started</Text>
        <Text style={calloutStyles.title}>Complete your profile</Text>
        <Text style={calloutStyles.subtitle}>You're already 45% complete</Text>
        <View style={calloutStyles.progressContainer}>
          <ProgressBar progress={0.45} height={6} variant="accent" />
        </View>
        <Pressable style={calloutStyles.continueBtn} onPress={() => router.push('/signup')}>
          <Text style={calloutStyles.continueBtnText}>Continue</Text>
          <Feather name="arrow-right" size={14} color={Colors.textDefault as string} />
        </Pressable>
      </View>

      <View style={calloutStyles.rewardBadge}>
        <Text style={calloutStyles.rewardIcon}>🦋</Text>
        <Text style={calloutStyles.rewardText}>+100</Text>
      </View>

      <View style={calloutStyles.decorativeContainer}>
        <LinearGradient
          colors={[Colors.lime[500], Colors.green[600]]}
          style={calloutStyles.decorativeShape}
        >
          <Text style={calloutStyles.decorativeEmoji}>💚</Text>
        </LinearGradient>
      </View>
    </View>
  );
}

function MissionCard({ title, subtitle, icon, reward, progress, isCompleted }: {
  title: string; subtitle: string; icon: string; reward: number;
  progress?: number; isCompleted?: boolean;
}) {
  return (
    <View style={missionStyles.card}>
      <View style={missionStyles.cardHeader}>
        <View style={[missionStyles.iconContainer, isCompleted && missionStyles.iconCompleted]}>
          <Feather
            name={icon as any}
            size={iconSize.smMd}
            color={isCompleted ? Colors.statusSuccessStrong as string : Colors.green[700]}
          />
        </View>
        <View style={missionStyles.rewardBadge}>
          <Text style={missionStyles.rewardIcon}>🦋</Text>
          <Text style={missionStyles.rewardText}>{reward}</Text>
        </View>
      </View>
      <Text style={missionStyles.cardTitle} numberOfLines={2}>{title}</Text>
      <Text style={missionStyles.cardSubtitle} numberOfLines={1}>{subtitle}</Text>
      {progress !== undefined && !isCompleted && (
        <View style={missionStyles.progressRow}>
          <View style={missionStyles.progressBar}>
            <ProgressBar progress={progress} height={4} />
          </View>
        </View>
      )}
      {isCompleted && (
        <View style={missionStyles.completedBadge}>
          <Feather name="check" size={12} color={Colors.statusSuccessStrong as string} />
          <Text style={missionStyles.completedText}>Done</Text>
        </View>
      )}
    </View>
  );
}

function NavAvatar() {
  return (
    <View style={navStyles.avatarCircle}>
      <Feather name="user" size={16} color={Colors.neutral[300]} />
    </View>
  );
}

function BottomNavBar({ selectedIndex, onSelect }: { selectedIndex: number; onSelect: (i: number) => void }) {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 20 : Math.max(insets.bottom, 8);

  const items = [
    { icon: 'home' as const, label: 'Home', type: 'icon' as const },
    { icon: 'user' as const, label: 'You', type: 'avatar' as const },
    { icon: 'users' as const, label: 'Community', type: 'icon' as const },
    { icon: 'heart' as const, label: 'Marketplace', type: 'icon' as const },
  ];

  return (
    <View style={[navStyles.container, { paddingBottom: bottomPad }]}>
      <View style={navStyles.bar}>
        {items.map((item, i) => {
          const isActive = selectedIndex === i;
          return (
            <Pressable key={item.label} style={[navStyles.item, isActive && navStyles.itemActive]} onPress={() => onSelect(i)}>
              {isActive && <View style={navStyles.glassOverlay} />}
              {item.type === 'avatar' ? (
                <View style={{ zIndex: 1 }}>
                  <NavAvatar />
                </View>
              ) : (
                <Feather
                  name={item.icon}
                  size={isActive ? 22 : iconSize.md}
                  color={isActive ? (Colors.textInverse as string) : Colors.neutral[500]}
                  style={{ zIndex: 1 }}
                />
              )}
              <Text style={[navStyles.label, isActive && navStyles.labelActive, { zIndex: 1 }]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
        <Pressable style={navStyles.buddyBtn}>
          <View style={navStyles.buddyOuter}>
            <View style={navStyles.buddyGradient}>
              <Image source={require('@/assets/images/buddy-nav.png')} resizeMode="cover" style={navStyles.buddyImage} />
            </View>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const [statsTab, setStatsTab] = useState(0);
  const [navIndex, setNavIndex] = useState(0);

  const statValues = ['296', '12'];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: topPad + componentHeight.lg }} />

        <HeroRing value={statValues[statsTab]} daysLeft={6} />

        <TabChip
          tabs={['All Time', 'Today']}
          selected={statsTab}
          onSelect={setStatsTab}
        />

        <View style={styles.contentArea}>
          <CalloutCard />

          <View style={styles.missionsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's missions</Text>
              <Pressable onPress={() => router.push('/missions')}>
                <Feather name="chevron-right" size={iconSize.smMd} color={Colors.textSecondary as string} />
              </Pressable>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.missionScroll}>
              <MissionCard
                title="Walk 7,000 steps"
                subtitle="Fitness"
                icon="activity"
                reward={25}
                progress={0.6}
              />
              <MissionCard
                title="Drink 8 glasses of water"
                subtitle="Wellness"
                icon="droplet"
                reward={15}
                progress={0.75}
              />
              <MissionCard
                title="Sleep 8 hours"
                subtitle="Rest"
                icon="moon"
                reward={50}
                isCompleted
              />
            </ScrollView>
          </View>

          <View style={styles.offersSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Limited Insurance Offers</Text>
              <Pressable onPress={() => router.push('/marketplace')}>
                <Feather name="chevron-right" size={iconSize.smMd} color={Colors.textSecondary as string} />
              </Pressable>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.offerScroll}>
              <Pressable style={styles.offerCard} onPress={() => router.push('/benefit-detail')}>
                <LinearGradient colors={[Colors.teal[100], Colors.teal[50]]} style={styles.offerGradient}>
                  <Text style={styles.offerBadge}>🔥 Ends in 3 days</Text>
                  <Text style={styles.offerTitle}>Life Insurance</Text>
                  <Text style={styles.offerSubtitle}>Starting at $12/mo</Text>
                </LinearGradient>
              </Pressable>
              <Pressable style={styles.offerCard} onPress={() => router.push('/benefit-detail')}>
                <LinearGradient colors={[Colors.lime[100], Colors.lime[50]]} style={styles.offerGradient}>
                  <Text style={styles.offerBadge}>⭐ Popular</Text>
                  <Text style={styles.offerTitle}>Health Insurance</Text>
                  <Text style={styles.offerSubtitle}>Starting at $45/mo</Text>
                </LinearGradient>
              </Pressable>
            </ScrollView>
          </View>
        </View>

        <Pressable
          style={styles.restartBtn}
          onPress={() => router.replace('/')}
        >
          <Feather name="rotate-ccw" size={16} color={Colors.textSecondary as string} />
          <Text style={styles.restartText}>Restart Onboarding</Text>
        </Pressable>

        <View style={{ height: 120 }} />
      </ScrollView>

      <AppBar topPad={topPad} />
      <BottomNavBar selectedIndex={navIndex} onSelect={setNavIndex} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceDefault as string,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentArea: {
    paddingHorizontal: space['2xl'],
    gap: space['4xl'],
  },
  missionsSection: {
    gap: space['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...textStyles.h2,
    color: Colors.textDefault as string,
  },
  missionScroll: {
    gap: space['2xl'],
  },
  offersSection: {
    gap: space['2xl'],
  },
  offerScroll: {
    gap: space['2xl'],
  },
  offerCard: {
    width: 200,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  offerGradient: {
    padding: space['3xl'],
    height: 140,
    justifyContent: 'flex-end',
  },
  offerBadge: {
    ...textStyles.labelSm,
    color: Colors.textSecondary as string,
    marginBottom: space.md,
  },
  offerTitle: {
    ...textStyles.h3,
    color: Colors.textDefault as string,
    marginBottom: space.xs,
  },
  offerSubtitle: {
    ...textStyles.paragraphSmall,
    color: Colors.textSecondary as string,
  },
});

const heroStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    height: RING_SIZE + 40,
    marginTop: space['2xl'],
  },
  ring: {
    position: 'absolute',
  },
  centerContent: {
    alignItems: 'center',
  },
  label: {
    ...textStyles.labelMd,
    color: Colors.textSecondary as string,
    marginBottom: space.xs,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  value: {
    ...textStyles.numberDisplay,
    color: Colors.textDefault as string,
  },
  butterfly: {
    fontSize: 20,
    marginLeft: 2,
    marginTop: 8,
  },
  daysLeft: {
    ...textStyles.labelMd,
    color: Colors.textSecondary as string,
    marginTop: space.xs,
  },
  multiplierBadge: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  multiplierCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.surfaceDefault as string,
  },
  multiplierText: {
    ...textStyles.labelMdStrong,
    color: Colors.textDefault as string,
  },
  multiplierStem: {
    width: 3,
    height: 12,
    backgroundColor: Colors.lime[400],
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
});

const tabStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    marginTop: space['2xl'],
    marginBottom: space['4xl'],
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.neutral[300],
  },
  chip: {
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: Colors.borderDefault as string,
  },
  chipActive: {
    backgroundColor: Colors.surfaceInverse as string,
    borderColor: Colors.surfaceInverse as string,
  },
  chipText: {
    ...textStyles.labelMdStrong,
    color: Colors.textSecondary as string,
  },
  chipTextActive: {
    color: Colors.textInverse as string,
  },
});

const appBarStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space['2xl'],
    paddingBottom: space.md,
    zIndex: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bfIcon: {
    fontSize: 22,
  },
  rewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: Colors.surfaceRaised as string,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: Colors.borderSubtle as string,
  },
  rewardText: {
    ...textStyles.labelMdStrong,
    color: Colors.textDefault as string,
  },
  rewardIcon: {
    fontSize: 14,
  },
  rewardCount: {
    ...textStyles.labelMdStrong,
    color: Colors.textDefault as string,
  },
});

const calloutStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.lg,
    padding: space['4xl'],
    height: 200,
    overflow: 'hidden',
  },
  leftContent: {
    flex: 1,
    maxWidth: 220,
  },
  label: {
    ...textStyles.labelSmLight,
    color: Colors.statusInfoDefault as string,
    marginBottom: space['2xl'],
  },
  title: {
    ...textStyles.labelLgStrong,
    color: Colors.textInverse as string,
    marginBottom: space.xs,
  },
  subtitle: {
    ...textStyles.paragraphSmall,
    color: Colors.alpha.white60,
  },
  progressContainer: {
    width: 182,
    marginTop: space.lg,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: Colors.surfaceRaised as string,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
    marginTop: space['2xl'],
  },
  continueBtnText: {
    ...textStyles.labelButtonSm,
    color: Colors.textDefault as string,
  },
  rewardBadge: {
    position: 'absolute',
    top: space['2xl'],
    right: space['2xl'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: Colors.alpha.white10,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    borderRadius: radius.full,
  },
  rewardIcon: {
    fontSize: 14,
  },
  rewardText: {
    ...textStyles.labelMdStrong,
    color: Colors.textInverse as string,
  },
  decorativeContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 140,
    height: 140,
  },
  decorativeShape: {
    width: 140,
    height: 140,
    borderTopLeftRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  decorativeEmoji: {
    fontSize: 48,
  },
});

const missionStyles = StyleSheet.create({
  card: {
    width: 155,
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.lg,
    padding: space['2xl'],
    gap: space.md,
    height: 192,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCompleted: {
    backgroundColor: Colors.statusSuccessSurface as string,
  },
  rewardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  rewardIcon: {
    fontSize: 12,
  },
  rewardText: {
    ...textStyles.labelSm,
    color: Colors.textSecondary as string,
  },
  cardTitle: {
    ...textStyles.labelMdStrong,
    color: Colors.textDefault as string,
    flex: 1,
  },
  cardSubtitle: {
    ...textStyles.labelSmLight,
    color: Colors.textSecondary as string,
  },
  progressRow: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  progressBar: {
    width: '100%',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    flex: 1,
    alignSelf: 'flex-start',
  },
  completedText: {
    ...textStyles.labelSm,
    color: Colors.statusSuccessStrong as string,
  },
});

const navStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: space.lg,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: space.md,
    paddingLeft: space.md,
    paddingRight: space.md,
    height: 68,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 20,
  },
  itemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    overflow: 'hidden',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  glassOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: 'linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.05) 100%)',
      },
    }),
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
    color: Colors.neutral[500],
  },
  labelActive: {
    color: Colors.textInverse as string,
    fontFamily: fontFamily.semibold,
  },
  avatarCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.green[800],
    borderWidth: 1.5,
    borderColor: Colors.green[600],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  buddyBtn: {
    marginLeft: 4,
  },
  buddyOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.green[900],
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: -6,
  },
  buddyGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
  },
  buddyImage: {
    width: 60,
    height: 60,
  },
  restartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    paddingVertical: space['3xl'],
    marginTop: space['2xl'],
  },
  restartText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
  },
});
