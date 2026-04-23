import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';
import FadeImage from '@/components/FadeImage';

export default function YoureInScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const heroFade = useRef(new Animated.Value(0)).current;
  const heroSlide = useRef(new Animated.Value(30)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroFade, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(heroSlide, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(textFade, { toValue: 1, duration: 800, delay: 500, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(textSlide, { toValue: 0, duration: 800, delay: 500, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.heroWrap}>
        <Animated.Image
          source={require('@/assets/images/youre-in-buddy.png')}
          resizeMode="contain"
          style={[styles.hero, { opacity: heroFade, transform: [{ translateY: heroSlide }] }]}
        />
      </View>

      <Animated.View style={[styles.bottom, { opacity: textFade, transform: [{ translateY: textSlide }], paddingBottom: bottomPad + space.lg + 60 }]}>
        <Text style={styles.title}>You're in, Sarah</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>SIGNED IN AS</Text>
          <Text style={styles.cardValue}>Sarah Johnson · Acme Corp</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/welcome')}
          accessibilityRole="button"
          accessibilityLabel="Let's go"
        >
          <Text style={styles.solidBtnText}>Let's go</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  bg: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    top: 0,
    left: 0,
  },
  heroWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: -90,
  },
  hero: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width * 1.46,
  },
  bottom: {
    paddingHorizontal: space['4xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingVertical: space.xl,
    paddingHorizontal: space['2xl'],
    marginBottom: space['2xl'],
  },
  cardLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    letterSpacing: 1,
    color: Colors.neutral[400],
    marginBottom: space.xs,
  },
  cardValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  solidBtn: {
    height: componentHeight.md,
    borderRadius: radius.alert,
    backgroundColor: Colors.interactivePrimaryDefault as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: {
    ...textStyles.labelLg,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  btnPressed: {
    opacity: 0.8,
  },
});
