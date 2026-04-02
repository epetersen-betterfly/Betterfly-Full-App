import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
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
        <ProgressBar screenName="coverage-amount" />
      </View>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Feather name="shield" size={40} color={Colors.green[400] as string} />
        </View>

        <Text style={styles.title}>Great choice!</Text>
        <Text style={styles.subtitle}>
          You're interested in additional coverage. We'll follow up in a few days to help you finalize enrollment.
        </Text>

        <View style={styles.selectionsList}>
          <View style={styles.selectionCard}>
            <View style={styles.selectionHeader}>
              <View style={styles.checkBadge}>
                <Feather name="check" size={14} color="#FFFFFF" />
              </View>
              <Text style={styles.selectionTitle}>Additional Life Coverage</Text>
            </View>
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

        <View style={styles.infoCard}>
          <Feather name="info" size={18} color={Colors.neutral[400] as string} />
          <Text style={styles.infoText}>
            No commitment yet. We will follow up in a few days to review and finalize your additional coverage.
          </Text>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push(`/coverage-beneficiaries?amount=${coverageAmount}`)}>
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  content: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
    gap: space['2xl'],
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(25, 245, 120, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(25, 245, 120, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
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
    borderWidth: 1.5,
    borderColor: Colors.green[500],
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
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: space['3xl'],
    marginTop: space.md,
  },
  infoText: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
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
