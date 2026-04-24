import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function PreventionInfoScreen() {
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
        <ProgressBar screenName="prevention-info" />
      </View>

      <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.title}>Oh, and one more thing.</Text>
        <View style={styles.bottomGroup}>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>
              Hi. I'm Buddy. I've kind of been here the whole time.{'\n\n'}I'm your guide to all things Betterfly — your coverage, your rewards, your health. I'll pop up with insights, tips, and nudges to help you get the most out of this. Think of me less as a FAQ and more as a coach who actually pays attention.
            </Text>
          </View>

          <Image
            source={require('@/assets/images/buddy-waving.png')}
            resizeMode="contain"
            style={styles.buddyImage}
          />
        </View>
      </Animated.View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/whats-next')}>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    paddingBottom: 0,
    paddingTop: 48,
  },
  bottomGroup: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  speechBubble: {
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
    marginBottom: -190,
    alignSelf: 'flex-start',
    zIndex: 2,
  },
  speechHeading: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['3xl'],
    lineHeight: 36,
    color: Colors.textInverse as string,
    marginBottom: space.sm,
  },
  speechText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[200],
  },
  buddyImage: {
    width: 715,
    height: 858,
    alignSelf: 'flex-end',
    marginRight: -140,
    marginBottom: -340,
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
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], zIndex: 2 },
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
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
