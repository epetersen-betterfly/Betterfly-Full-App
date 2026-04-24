import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <View style={stepStyles.wrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[stepStyles.segment, i < current ? stepStyles.segmentFilled : stepStyles.segmentEmpty]} />
      ))}
    </View>
  );
}

const SUMMARY_ROWS = [
  { label: 'Product', value: 'Accidental Insurance' },
  { label: 'Tier', value: 'Enhanced' },
  { label: 'Premium', value: '$7.80 / pay period' },
  { label: 'Death benefit', value: '$25,000' },
];

export default function EnrolledConfirmScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <LinearGradient
      colors={darkGradient.colors}
      locations={darkGradient.locations}
      style={styles.container}
    >
      <View style={{ height: topPad + space.lg }} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroSection}>
          <Image
            source={require('@/assets/images/buddy-meditating.png')}
            style={styles.buddyImage}
            resizeMode="contain"
          />
          <Text style={styles.heading}>You're enrolled!</Text>
          <Text style={styles.subheading}>
            Your Accidental Insurance (Enhanced) is being activated. Premiums start with your next pay period.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Summary</Text>
        <View style={styles.card}>
          {SUMMARY_ROWS.map((r, i) => (
            <View key={r.label} style={[styles.summaryRow, i < SUMMARY_ROWS.length - 1 && styles.summaryRowBorder]}>
              <Text style={styles.summaryLabel}>{r.label}</Text>
              <Text style={styles.summaryValue}>{r.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.nextStepsCard}>
          <Text style={styles.nextStepsTitle}>What happens next</Text>
          <Text style={styles.nextStepsText}>
            Your enrollment is being processed. You'll receive a confirmation email shortly. You can view or manage your benefits anytime from Benefits.
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable
          style={({ pressed }) => [styles.returnBtn, pressed && styles.btnPressed]}
          onPress={() => router.replace('/(tabs)/benefits')}
        >
          <Text style={styles.returnBtnText}>Return to benefits</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressHeader: {
    paddingHorizontal: space['3xl'],
    paddingBottom: space['2xl'],
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  heroSection: {
    alignItems: 'center',
    marginBottom: space['3xl'],
    paddingTop: 80,
  },
  buddyImage: {
    width: 200,
    height: 160,
    marginBottom: space.sm,
  },
  heading: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    lineHeight: 54,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space.lg,
  },
  subheading: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.alpha.white55,
    textAlign: 'center',
    paddingHorizontal: space.lg,
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textInverse as string,
    marginBottom: space['2xl'],
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: space['3xl'],
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
  },
  summaryRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  summaryLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  summaryValue: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  nextStepsCard: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.lg,
    marginBottom: space['3xl'],
  },
  nextStepsTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  nextStepsText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.alpha.white55,
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['3xl'] },
  returnBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  returnBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.surfaceInverse as string,
  },
  btnPressed: { opacity: 0.8 },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});

const stepStyles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 4, borderRadius: 2 },
  segmentFilled: { backgroundColor: Colors.green[400] },
  segmentEmpty: { backgroundColor: 'rgba(255,255,255,0.15)' },
});
