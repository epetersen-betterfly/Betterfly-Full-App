import FadeImage from '@/components/FadeImage';
import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

const buddyMascot = require('@/assets/images/buddy-mascot.png');
const butterflyInline = require('@/assets/images/butterfly-inline.png');
const glowTop = require('@/assets/images/glow-top.png');
const glowBottom = require('@/assets/images/glow-bottom.png');

type StatCardProps = {
  label: string;
  value: string;
  dashed?: boolean;
  sublabel?: string;
};

function StatCard({ label, value, dashed, sublabel }: StatCardProps) {
  return (
    <View style={[styles.statCard, dashed ? styles.statCardDashed : styles.statCardFilled]}>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.statBottom}>
        <Text style={styles.statValue}>{value}</Text>
        {sublabel && <Text style={styles.statSublabel}>{sublabel}</Text>}
      </View>
    </View>
  );
}

const coverageData = {
  sections: [
    {
      title: 'Employer-Provided',
      cards: [
        { label: 'Life Insurance', value: '$75k', sublabel: 'Payout' },
        { label: 'AD&D', value: '$75k', sublabel: 'Payout' },
      ],
    },
    {
      title: 'Voluntary Benefits',
      cards: [
        { label: 'Critical Illness', value: 'Available', dashed: true },
        { label: 'Supplemental Life', value: 'Available', dashed: true },
        { label: 'Pet Insurance', value: 'Available', dashed: true },
      ],
    },
  ],
};

export default function CoverageSummaryScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <FadeImage source={glowTop} style={styles.glowTop} resizeMode="contain" />
      <FadeImage source={glowBottom} style={styles.glowBottom} resizeMode="contain" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + 20, paddingBottom: bottomPad + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pillRow}>
          <FadeImage source={buddyMascot} style={styles.buddyIcon} resizeMode="contain" />
          <View style={styles.pill}>
            <Text style={styles.pillText}>Here's a summary of your coverage</Text>
          </View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Your Coverage</Text>
          <View style={styles.subtitleRow}>
            <Text style={styles.subtitle}>
              Here's a summary of your current insurance. You'll be able to earn additional coverage by earning{' '}
            </Text>
            <FadeImage source={butterflyInline} style={styles.butterflyInline} resizeMode="contain" />
            <Text style={styles.subtitle}> Betterflies or purchasing add-ons.</Text>
          </View>
        </View>

        {coverageData.sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {section.cards.map((card) => (
                <StatCard key={card.label} {...card} />
              ))}
            </ScrollView>
          </View>
        ))}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Voluntary benefits</Text>
          <Text style={styles.infoText}>
            You can explore and enroll in voluntary benefits anytime from your Benefits hub after onboarding is complete.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.nextBtn, pressed && { opacity: 0.8 }]}
          onPress={() => router.push('/activation')}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const CARD_W = 157;
const CARD_H = 118;
const CARD_R = 20;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.green[950],
    overflow: 'hidden',
  },
  glowTop: {
    position: 'absolute',
    width: 180,
    height: 180,
    top: 0,
    left: '20%' as any,
    opacity: 0.8,
  },
  glowBottom: {
    position: 'absolute',
    width: 280,
    height: 280,
    bottom: -40,
    right: -60,
    opacity: 0.5,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 23,
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    marginBottom: space['6xl'],
  },
  buddyIcon: {
    width: 49,
    height: 47,
  },
  pill: {
    backgroundColor: Colors.alpha.white10,
    borderRadius: 24,
    paddingHorizontal: space.lg,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  pillText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.4,
    letterSpacing: -0.14,
    color: Colors.textInverse as string,
  },
  titleBlock: {
    gap: 18,
    marginBottom: space['5xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: fontSize['5xl'] * 0.9,
    color: Colors.textInverse as string,
  },
  subtitleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  subtitle: {
    ...textStyles.paragraphRegular,
    color: Colors.alpha.white65,
  },
  butterflyInline: {
    width: 16,
    height: 16,
    marginHorizontal: 2,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.3,
    letterSpacing: -0.16,
    color: Colors.alpha.white65,
    marginBottom: 13,
  },
  cardsRow: {
    gap: space.xl,
  },
  statCard: {
    width: CARD_W,
    height: CARD_H,
    borderRadius: CARD_R,
    paddingHorizontal: space.xl,
    paddingTop: space.xl,
    paddingBottom: 18,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  statCardFilled: {
    backgroundColor: 'rgba(6,57,33,0.64)',
    borderWidth: 0.6,
    borderColor: 'rgba(232,251,16,0.1)',
  },
  statCardDashed: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    borderStyle: 'dashed' as any,
  },
  statLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: 11.4,
    lineHeight: 11.4 * 1.2,
    letterSpacing: -0.13,
    color: Colors.alpha.white65,
  },
  statBottom: {
    gap: space['2xs'],
  },
  statValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.3,
    letterSpacing: -0.16,
    color: Colors.neutral[100],
  },
  statSublabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: fontSize.xs,
    letterSpacing: -0.24,
    color: 'rgba(255,255,255,0.5)',
  },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.base,
    padding: space['3xl'],
    gap: space.md,
    marginTop: space.xs,
  },
  infoTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.3,
    color: Colors.alpha.white65,
  },
  infoText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.4,
    letterSpacing: -0.14,
    color: 'rgba(255,255,255,0.5)',
  },
  footer: {
    paddingTop: space['3xl'],
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: space['2xl'],
  },
  nextBtn: {
    height: componentHeight.md,
    borderRadius: radius.xxl,
    backgroundColor: Colors.green[950],
    borderWidth: 1,
    borderColor: Colors.alpha.white15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    ...textStyles.labelLg,
    color: Colors.neutral[100],
  },
});
