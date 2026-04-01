import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const INCREMENTS = [50000, 100000, 200000, 300000, 400000, 500000];
const MONTHLY_EXPENSES = 4500;

function formatK(val: number) {
  return val >= 1000 ? `$${val / 1000}k` : `$${val}`;
}

export default function CoverageAmountScreen() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const amount = INCREMENTS[sliderIndex];
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const months = Math.round(amount / MONTHLY_EXPENSES);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '65%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>How much is enough?</Text>
        <Text style={styles.subtitle}>
          You already have $50,000 in life coverage. Let's make sure it's enough.
        </Text>

        <View style={styles.sliderSection}>
          <Text style={styles.sliderLabel}>I want to protect my loved ones with:</Text>

          <View style={styles.sliderContainer}>
            <Text style={styles.sliderValue}>{formatK(amount)}</Text>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={INCREMENTS.length - 1}
              step={1}
              value={sliderIndex}
              onValueChange={(val) => setSliderIndex(Math.round(val))}
              minimumTrackTintColor={Colors.lime[400]}
              maximumTrackTintColor="rgba(255,255,255,0.2)"
              thumbTintColor={Colors.lime[400]}
            />
            <View style={styles.sliderRange}>
              {INCREMENTS.map((inc) => (
                <Text key={inc} style={styles.rangeText}>{formatK(inc)}</Text>
              ))}
            </View>
          </View>

          <Text style={styles.dynamicCopy}>
            That's about {months} months of living expenses covered.
          </Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/prevention-info')}>
          <Text style={styles.buttonText}>This works for me</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  content: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 54,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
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
    color: '#FFFFFF',
    textAlign: 'center',
  },
  sliderContainer: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: space['3xl'],
    gap: space.lg,
  },
  sliderValue: {
    fontFamily: fontFamily.display,
    fontSize: 36,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
  },
  dynamicCopy: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    fontStyle: 'italic',
    lineHeight: 20,
    color: Colors.lime[400],
    textAlign: 'center',
    marginTop: space.md,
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
