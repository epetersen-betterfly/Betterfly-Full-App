import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

const PILLS = [
  { label: 'Telemedicine', faded: true },
  { label: 'Biomarker Lab Testing', faded: false },
  { label: 'Preventive Care', faded: true },
];

export default function StayingHealthyScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="staying-healthy" />
      </View>

      <View style={styles.body}>
        <Image
          source={require('@/assets/images/glow-ellipse-lime.png')}
          resizeMode="contain"
          style={styles.limeGlow}
          pointerEvents="none"
        />
        <View style={styles.pillsContainer}>
          {PILLS.map((pill, i) => (
            <View
              key={i}
              style={[
                styles.pill,
                pill.faded && styles.pillFaded,
              ]}
            >
              <Text style={[styles.pillText, pill.faded && styles.pillTextFaded]}>
                {pill.label}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            Now, let's talk about staying healthy.
          </Text>
          <Text style={styles.subtitle}>
            Covering you for life's rainy days is just the start. Your employer also set you up with tools to help you never get there.
          </Text>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/wellness-marketplace')}>
          <Text style={styles.buttonText}>Great</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
  },
  limeGlow: {
    position: 'absolute',
    alignSelf: 'center',
    width: 600,
    height: 600,
    opacity: 0.6,
    top: '5%',
  },
  pillsContainer: {
    alignItems: 'center',
    gap: space.xl,
    marginBottom: space['4xl'],
  },
  pill: {
    backgroundColor: Colors.alpha.white12,
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: radius.alert,
    paddingHorizontal: radius.alert,
    paddingVertical: space.xl,
  },
  pillFaded: {
    opacity: 0.4,
  },
  pillText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  pillTextFaded: {
    color: Colors.neutral[300],
  },
  titleBlock: {
    marginTop: space['2xl'],
    gap: space.lg,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    lineHeight: 48,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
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
  footer: { paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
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
