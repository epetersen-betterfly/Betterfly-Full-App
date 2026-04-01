import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile } from '@/data/mock_data';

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
      <LinearGradient
        colors={['#E8FB10', '#19F578']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={cardStyles.gradientBorder}
      >
        <View style={cardStyles.cardInner}>
          <View style={cardStyles.cardHeader}>
            <Text style={[cardStyles.cardTitle, cardStyles.cardTitleHighlight]}>{title}</Text>
            <Text style={[cardStyles.cardValue, cardStyles.cardValueHighlight]}>{value}</Text>
          </View>
          {description && <Text style={[cardStyles.cardDesc, cardStyles.cardDescHighlight]}>{description}</Text>}
        </View>
      </LinearGradient>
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
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
    gap: space['2xl'],
  },
  gradientBorder: {
    width: '100%',
    borderRadius: radius.lg,
    padding: 0.5,
  },
  cardInner: {
    backgroundColor: Colors.green[950],
    borderRadius: radius.lg - 1,
    padding: space['3xl'],
    gap: space['2xl'],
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
    color: '#FFFFFF',
    flex: 1,
  },
  cardTitleHighlight: {
    color: '#FFFFFF',
  },
  cardDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  cardDescHighlight: {
    color: 'rgba(255,255,255,0.55)',
  },
  cardValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },
  cardValueHighlight: {
    color: Colors.green[400],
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

  const insuranceCards: CoverageCard[] = [
    { title: 'Life Insurance', value: '$50k Payout', highlight: true, description: 'Already included (on us) Group Life Insurance\nIf something happens to you, your family receives $50,000. Already active, no action needed.' },
  ];

  const addonCards: CoverageCard[] = [
    { title: 'Supplemental Life', value: 'As low as $12/month', small: true },
    { title: 'Supplemental Accident', value: 'As low as $6/month', small: true },
    { title: 'Critical Illness', value: 'As low as $8/month', small: true },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '55%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.speechRow}>
          <View style={styles.buddyCircle}>
            <Image
              source={require('@/assets/images/buddy-nav.png')}
              resizeMode="cover"
              style={styles.buddyImg}
            />
          </View>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>Here's a summary of your coverage</Text>
          </View>
        </View>

        <Text style={styles.title}>Let's start with what's already yours</Text>
        <Text style={styles.subtitle}>
          Your employer already set you up with the basics.
        </Text>

        <View style={styles.sectionBlock}>
          <View style={styles.cardsStack}>
            {insuranceCards.map((c, i) => (
              <CoverageCardItem key={i} {...c} />
            ))}
          </View>
        </View>

      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/insurance-addons')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    gap: space.lg,
    marginTop: space['3xl'],
    marginBottom: space['4xl'],
  },
  buddyCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 36, height: 36 },
  speechBubble: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
    color: '#FFFFFF',
    paddingHorizontal: space['4xl'],
    marginBottom: space['2xl'],
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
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
    fontSize: 16,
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
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
