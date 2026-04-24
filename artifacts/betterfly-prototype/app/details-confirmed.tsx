import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

export default function DetailsConfirmedScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;
  const checkScale = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slide, { toValue: 0, duration: 700, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.spring(checkScale, { toValue: 1, friction: 5, tension: 80, delay: 250, useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <Image
        source={require('@/assets/images/glow-ellipse.png')}
        style={styles.glow}
        pointerEvents="none"
        resizeMode="contain"
      />

      <Animated.View style={[styles.center, { opacity: fade, transform: [{ translateY: slide }] }]}>
        <Animated.View style={[styles.heroWrap, { transform: [{ scale: checkScale }] }]}>
          <Image
            source={require('@/assets/images/confirmation-butterfly.png')}
            resizeMode="contain"
            style={styles.heroImg}
          />
        </Animated.View>
        <Text style={styles.title}>Details confirmed</Text>
        <Text style={styles.subtitle}>Your personal info has been updated and submitted to your plan administrator.</Text>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.replace('/welcome')}
          accessibilityRole="button"
          accessibilityLabel="Continue"
        >
          <Text style={styles.solidBtnText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  glow: {
    position: 'absolute',
    width: '180%',
    height: 600,
    alignSelf: 'center',
    top: '15%',
    opacity: 0.55,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  heroWrap: {
    width: 520,
    height: 520,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: -160,
  },
  heroImg: { width: '100%', height: '100%' },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.alpha.white55,
    textAlign: 'center',
    maxWidth: 320,
  },
  footer: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'] },
  solidBtn: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: { ...textStyles.labelLg, color: Colors.interactivePrimaryOnDefault as string },
  btnPressed: { opacity: 0.8 },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
