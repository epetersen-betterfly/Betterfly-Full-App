import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function SigningInScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const { email } = useLocalSearchParams<{ email?: string }>();

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slide, { toValue: 0, duration: 700, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();

    const t = setTimeout(() => {
      router.replace('/value-prop');
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: topPad, paddingBottom: bottomPad }]}>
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
        <ActivityIndicator size="large" color={Colors.textInverse as string} />
        <Text style={styles.title}>Signing you in…</Text>
        {!!email && <Text style={styles.subtitle}>{email}</Text>}
      </Animated.View>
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
    top: '20%',
    opacity: 0.6,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['3xl'],
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.alpha.white55,
    textAlign: 'center',
  },
});
