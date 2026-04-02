import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';
import AuraSlider from '@/components/AuraSlider';

const INCREMENTS = [50000, 100000, 200000, 500000];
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

  const totalMonths = Math.round(amount / MONTHLY_EXPENSES);
  const timeLabel = totalMonths > 11
    ? `${Math.round(totalMonths / 12)} years`
    : `${totalMonths} months`;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#032015', '#084a2e', '#0a5c3a', '#07493a', '#084a35', '#053622']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-amount" />
      </View>

      <View style={styles.content}>
        <View style={styles.speechRow}>
          <View style={styles.buddyCircle}>
            <Image
              source={require('@/assets/images/buddy-nav.png')}
              resizeMode="cover"
              style={styles.buddyImg}
            />
          </View>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>Let's figure out the right amount of coverage for you</Text>
          </View>
        </View>

        <Text style={styles.title}>How much is enough?</Text>
        <Text style={styles.subtitle}>
          You already have $50,000 in life coverage. Let's make sure it's enough.
        </Text>

        <View style={styles.sliderSection}>
          <Text style={styles.sliderLabel}>I want to protect my loved ones with:</Text>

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
          </View>

          <View style={styles.dynamicCopyContainer}>
            <Text style={styles.dynamicCopySmall}>That's about</Text>
            <Text style={styles.dynamicCopyHighlight}>{timeLabel}</Text>
            <Text style={styles.dynamicCopySmall}>of living expenses covered.</Text>
          </View>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => {
            if (amount > 50000) {
              router.push(`/coverage-confirm?amount=${amount}`);
            } else {
              router.push('/insurance-addons');
            }
          }}
        >
          <Text style={styles.buttonText}>This works for me</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: { paddingHorizontal: space['4xl'] },
  content: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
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
    backgroundColor: 'rgba(4,41,20,0.8)',
    borderRadius: radius.lg,
    borderWidth: 0,
    padding: space['3xl'],
    gap: space.lg,
  },
  sliderValue: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    color: '#FFFFFF',
    textAlign: 'center',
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
    color: '#FFFFFF',
    textAlign: 'center',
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
