import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile } from '@/data/mock_data';

import ProgressBar from '@/components/ProgressBar';
type CoverageCard = {
  title: string;
  value: string;
  highlight?: boolean;
  small?: boolean;
  description?: string;
};

function CoverageCardItem({ title, value, highlight, small, description }: CoverageCard) {
  if (highlight) {
    return (
      <View style={[cardStyles.card, cardStyles.cardHighlight]}>
        <Text style={[cardStyles.cardTitle, cardStyles.cardTitleHighlight]}>{title}</Text>
        <Text style={cardStyles.cardValueLarge}>{value}</Text>
        {description && <Text style={[cardStyles.cardDesc, cardStyles.cardDescHighlight]}>{description}</Text>}
      </View>
    );
  }

  return (
    <View style={cardStyles.card}>
      <View style={cardStyles.cardHeader}>
        <Text style={cardStyles.cardTitle}>{title}</Text>
        <Text style={[cardStyles.cardValue, small && cardStyles.cardValueSmall]}>{value}</Text>
      </View>
      {description && <Text style={cardStyles.cardDesc}>{description}</Text>}
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    gap: space['2xl'],
  },
  cardHighlight: {
    backgroundColor: Colors.alpha.white8,
    borderColor: Colors.alpha.white10,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.lg,
  },
  cardTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    flex: 1,
  },
  cardTitleHighlight: {
    color: Colors.textInverse as string,
  },
  cardDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  cardDescHighlight: {
    color: Colors.alpha.white80,
  },
  cardValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  cardValueLarge: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize['2xl'],
    color: Colors.textInverse as string,
  },
  cardValueSmall: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
  },
});

export default function ReviewInsuranceScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const healthcareCards: CoverageCard[] = [
    { title: 'Primary Care Visits', value: '$25 copay' },
    { title: 'Prescription Drugs', value: '$10-15 per fill' },
    { title: 'Preventive Care', value: '$0 copay' },
  ];

  const insuranceCards: CoverageCard[] = [];

  const addonCards: CoverageCard[] = [
    { title: 'Supplemental Life', value: 'As low as $12/month', small: true },
    { title: 'Supplemental Accident', value: 'As low as $6/month', small: true },
    { title: 'Critical Illness', value: 'As low as $8/month', small: true },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="review-insurance" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.tagBadge}>
          <Text style={styles.tagBadgeText}>Net new screen / Design in progress</Text>
        </View>

        <Text style={styles.title}>Let's look at what's already yours</Text>
        <Text style={styles.subtitle}>
          Your employer already set you up with the basics.
        </Text>

        <View style={styles.sectionBlock}>
          <View style={styles.lifeCard}>
            <LinearGradient
              colors={['#A8E6CF', '#7DD3B0', '#56C6A0']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.lifeCardImage}
            >
              <View style={styles.includedBadge}>
                <Text style={styles.includedBadgeText}>Included</Text>
              </View>
              <Image
                source={require('@/assets/images/life-insurance-icon.png')}
                style={styles.lifeCardIcon}
                resizeMode="contain"
              />
            </LinearGradient>
            <View style={styles.lifeCardInfo}>
              <Text style={styles.lifeCardTitle}>Life Insurance</Text>
              <View style={styles.lifeCardPriceRow}>
                <Text style={styles.lifeCardPayout}>$50k payout </Text>
                <Text style={styles.lifeCardIncluded}>included (on us)</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/coverage-amount')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120, paddingTop: space['4xl'] },
  tagBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.amber[400],
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: space['2xl'],
  },
  tagBadgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A1A00',
  },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    gap: space.lg,
    marginTop: space['3xl'],
    marginBottom: space['4xl'],
  },
  buddyCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 52, height: 52 },
  speechBubble: {
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    paddingHorizontal: space['4xl'],
    marginBottom: space['2xl'],
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    paddingHorizontal: space['4xl'],
    marginBottom: space['5xl'],
    textAlign: 'center',
  },
  sectionBlock: {
    marginBottom: space['4xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.neutral[200],
    paddingHorizontal: space['4xl'],
    marginBottom: space['2xl'],
  },
  cardsRow: {
    paddingHorizontal: space['4xl'],
    gap: space.lg,
  },
  cardsStack: {
    paddingHorizontal: space['4xl'],
    gap: space.lg,
  },
  lifeCard: {
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  lifeCardImage: {
    borderRadius: radius.lg,
    height: 160,
    padding: space['3xl'],
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  includedBadge: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  includedBadgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
  },
  lifeCardIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  lifeCardInfo: {
    gap: 4,
  },
  lifeCardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  lifeCardPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  lifeCardPayout: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  lifeCardIncluded: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
