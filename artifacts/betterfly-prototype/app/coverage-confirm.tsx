import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

const MONTHLY_EXPENSES = 4500;

function formatCurrency(val: number) {
  return `$${(val / 1000).toLocaleString()}k`;
}

export default function CoverageConfirmScreen() {
  const { amount } = useLocalSearchParams<{ amount: string }>();
  const coverageAmount = Number(amount) || 100000;
  const additionalAmount = coverageAmount - 50000;
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const totalMonths = Math.round(coverageAmount / MONTHLY_EXPENSES);
  const timeLabel = totalMonths > 11
    ? `${Math.round(totalMonths / 12)} years`
    : `${totalMonths} months`;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-confirm" />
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
            <Text style={styles.speechText}>Nice — you're taking a big step to protect your loved ones</Text>
          </View>
        </View>

        <Text style={styles.title}>Great choice!</Text>
        <Text style={styles.subtitle}>
          You're interested in additional coverage.
        </Text>

        <View style={styles.selectionsList}>
          <View style={styles.selectionCard}>
            <Text style={styles.selectionTitle}>Additional Life Coverage</Text>
            <Text style={styles.selectionDesc}>
              +{formatCurrency(additionalAmount)} on top of your included $50k base coverage, for a total of {formatCurrency(coverageAmount)}.
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total coverage</Text>
              <Text style={styles.summaryValue}>{formatCurrency(coverageAmount)}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>That covers about</Text>
              <Text style={styles.summaryValue}>{timeLabel}</Text>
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
        <Pressable style={styles.button} onPress={() => router.push(`/coverage-beneficiaries?amount=${coverageAmount}`)}>
          <Text style={styles.buttonText}>Confirm</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
    paddingBottom: 140,
    alignItems: 'center',
    gap: space['2xl'],
  },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    alignSelf: 'stretch',
    marginBottom: space.md,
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
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 300,
  },
  selectionsList: {
    width: '100%',
    gap: space.lg,
    marginTop: space.lg,
  },
  selectionCard: {
    backgroundColor: 'rgba(4,41,20,0.8)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
    gap: space.lg,
  },
  selectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
  },
  checkBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.green[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectionTitle: {
    flex: 1,
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[400],
  },
  selectionDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  summaryCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  summaryValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: '#FFFFFF',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.10)',
    marginVertical: space['2xl'],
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
  footer: {
    paddingHorizontal: space['4xl'],
    zIndex: 2,
  },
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
