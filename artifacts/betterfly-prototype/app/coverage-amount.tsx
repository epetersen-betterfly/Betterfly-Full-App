import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';
import AuraSlider from '@/components/AuraSlider';

const INCREMENTS = [50000, 100000, 200000, 500000];
const MONTHLY_COSTS = [0, 8.50, 18.75, 42.00];
const MONTHLY_EXPENSES = 4500;

function formatK(val: number) {
  return val >= 1000 ? `$${val / 1000}k` : `$${val}`;
}

export default function CoverageAmountScreen() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const amount = INCREMENTS[sliderIndex];
  const monthlyCost = MONTHLY_COSTS[sliderIndex];
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-amount" />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>

        <Text style={styles.title}>So how much is enough?</Text>
        <Text style={styles.subtitle}>
          Remember, your employer covered the first $50,000. If you want more peace of mind, you can increase it yourself — straight from your paycheck, no medical exam needed. You have 30 days to decide.
        </Text>

        <View style={styles.sliderSection}>

          <View style={styles.sliderContainer}>
            <Text style={styles.sliderValue}>{formatK(amount)}</Text>
            <AuraSlider
              value={sliderIndex}
              min={0}
              max={INCREMENTS.length - 1}
              step={1}
              onValueChange={(val) => setSliderIndex(Math.round(val))}
              onDark
            />
            <View style={styles.sliderRange}>
              {INCREMENTS.map((inc) => (
                <Text key={inc} style={styles.rangeText}>{formatK(inc)}</Text>
              ))}
            </View>
            <Text style={styles.sliderHelper}>
              That's roughly{' '}
              <Text style={styles.sliderHelperBold}>{Math.round(amount / MONTHLY_EXPENSES)} months</Text>
              {' '}of your family's expenses covered.
            </Text>
          </View>

          <View style={styles.costCard}>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>{monthlyCost > 0 ? 'Additional coverage' : 'Employer-paid coverage'}</Text>
              <Text style={styles.costValue}>{monthlyCost > 0 ? formatK(amount - 50000) : formatK(amount)}</Text>
            </View>
            <View style={styles.costDivider} />
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Monthly cost</Text>
              <Text style={styles.costHighlight}>{monthlyCost > 0 ? `$${monthlyCost.toFixed(2)}/mo` : '$0'}</Text>
            </View>
          </View>

          <Text style={styles.footerNote}>No commitment yet — but locking this in now means this rate is yours.</Text>

        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => router.push('/insurance-addons')}
        >
          <Text style={styles.buttonText}>{amount > 50000 ? 'Set my coverage' : '$50k is fine for now'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  content: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    paddingTop: space['6xl'],
  },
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
    gap: space.lg,
    marginBottom: space['3xl'],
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
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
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
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  sliderSection: {
    gap: space['2xl'],
  },
  sliderLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sliderContainer: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: space['3xl'],
    gap: space.lg,
  },
  sliderValue: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sliderRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderHelper: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginTop: space.lg,
  },
  sliderHelperBold: {
    fontFamily: fontFamily.semibold,
    color: Colors.textInverse as string,
  },
  rangeText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
  },
  costCard: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: space['3xl'],
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  costDivider: {
    height: 1,
    backgroundColor: Colors.alpha.white10,
    marginVertical: space.xl,
  },
  costLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  costValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  costHighlight: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.green[400],
  },
  dynamicCopyContainer: {
    alignItems: 'center',
    marginTop: space['2xl'],
  },
  dynamicCopySmall: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[400],
    textAlign: 'center',
  },
  dynamicCopyHighlight: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    lineHeight: 36,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: space['4xl'],
    zIndex: 2,
  },
  footerNote: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
    textAlign: 'center',
    marginBottom: space.lg,
  },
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
