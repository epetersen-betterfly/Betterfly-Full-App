import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeAppBar } from '@/components/ds/HomeAppBar';
import { MissionsHomeSection } from '@/components/missions/MissionsHomeSection';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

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

          <MissionsHomeSection onPressSeeAll={() => router.push('/missions')} />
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
