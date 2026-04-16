import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function SanctuaryScreen() {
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
      <Image
        source={require('@/assets/images/confetti-butterflies-bg.png')}
        resizeMode="cover"
        style={styles.glowBg}
        pointerEvents="none"
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="sanctuary" />
      </View>

      <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.topSection}>
          <View style={styles.glowWrap}>
            <View style={styles.darkGlow}>
              <View style={styles.glowInner} />
              <View style={styles.glowOuter} />
            </View>
            <Image
              source={require('@/assets/images/betterfly-icon.png')}
              resizeMode="contain"
              style={styles.butterflyIcon}
            />
            <Text style={styles.bigNumber}>296</Text>
          </View>
          <Text style={styles.sinceText}>Since April 2026</Text>
        </View>

        <View style={styles.bottomSection}>
          <Text style={styles.title}>You've earned{'\n'}296 Betterflies</Text>
          <Text style={styles.subtitle}>
            Earn Betterflies as you complete healthy habits and take care of yourself. Here's one Betterfly to start.
          </Text>
        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/whats-next')}>
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  glowBg: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    top: 0,
    left: 0,
    zIndex: -1,
  },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
  },
  topSection: {
    alignItems: 'center',
    marginBottom: space['5xl'],
  },
  butterflyIcon: {
    width: 60,
    height: 60,
    marginBottom: -5,
    zIndex: 2,
  },
  glowWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkGlow: {
    position: 'absolute',
    width: 280,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowInner: {
    position: 'absolute',
    width: 160,
    height: 130,
    borderRadius: 80,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  glowOuter: {
    position: 'absolute',
    width: 280,
    height: 220,
    borderRadius: 140,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  bigNumber: {
    fontFamily: fontFamily.display,
    fontSize: 96,
    lineHeight: 100,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sinceText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
    marginTop: space.sm,
  },
  bottomSection: {
    alignItems: 'center',
    gap: space['2xl'],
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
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
