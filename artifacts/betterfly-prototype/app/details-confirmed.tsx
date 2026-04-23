import { Feather } from '@expo/vector-icons';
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
        <Animated.View style={[styles.checkCircle, { transform: [{ scale: checkScale }] }]}>
          <Feather name="check" size={42} color={Colors.green[950] as string} />
        </Animated.View>
        <Text style={styles.title}>Details confirmed</Text>
        <Text style={styles.subtitle}>Your personal info has been updated. Let's keep going.</Text>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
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
  checkCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E8FBF1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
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
  footer: { paddingHorizontal: space['4xl'], paddingTop: space.lg },
  solidBtn: {
    height: componentHeight.lg,
    borderRadius: radius.full,
    backgroundColor: '#E8FBF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: { ...textStyles.labelLg, color: Colors.green[950] as string },
  btnPressed: { opacity: 0.8 },
});
