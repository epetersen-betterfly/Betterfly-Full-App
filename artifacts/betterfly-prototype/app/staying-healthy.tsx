import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useEffect } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image, Animated, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';


const PILLS = [
  { label: 'Telemedicine', faded: true, tag: null },
  { label: 'Biomarker Lab Testing', faded: false, tag: 'Free' },
  { label: 'Preventive Care', faded: true, tag: null },
];

export default function StayingHealthyScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(textFade, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(textSlide, { toValue: 0, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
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
            <View key={i} style={styles.pillWrapper}>
              {pill.tag && (
                <View style={styles.freeTag}>
                  <Text style={styles.freeTagText}>{pill.tag}</Text>
                </View>
              )}
              <View
                style={[
                  styles.pill,
                  pill.faded && styles.pillFaded,
                ]}
              >
                <Text style={[styles.pillText, pill.faded && styles.pillTextFaded]}>
                  {pill.label}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <Animated.View style={[styles.titleBlock, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
          <Text style={styles.title}>
            Now, let's talk about staying healthy.
          </Text>
          <Text style={styles.subtitle}>
            Covering you for life's rainy days is just the start. We offer a free health check that tests 90+ biomarkers to give you a personalized plan that actually works.
          </Text>
        </Animated.View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/biomarker-intro')}>
          <Text style={styles.buttonText}>Next</Text>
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
    paddingTop: 100,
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
  pillWrapper: {
    alignItems: 'center',
  },
  freeTag: {
    backgroundColor: Colors.green[500],
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginTop: -6,
    marginBottom: -8,
    zIndex: 1,
  },
  freeTagText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
    textTransform: 'uppercase',
    letterSpacing: 1,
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
    fontSize: fontSize['5xl'],
    lineHeight: 50,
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
