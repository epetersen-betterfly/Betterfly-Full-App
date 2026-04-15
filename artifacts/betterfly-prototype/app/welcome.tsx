import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/colors';
import { textStyles, fontSize, fontFamily } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

const { width: SW, height: SH } = Dimensions.get('window');

const cyan1 = require('@/assets/images/butterflies/cyan-1.png');
const cyan2 = require('@/assets/images/butterflies/cyan-2.png');
const pink1 = require('@/assets/images/butterflies/pink-1.png');
const pink2 = require('@/assets/images/butterflies/pink-2.png');
const purple1 = require('@/assets/images/butterflies/purple-1.png');
const purple2 = require('@/assets/images/butterflies/purple-2.png');
const green1 = require('@/assets/images/butterflies/green-1.png');
const green2 = require('@/assets/images/butterflies/green-2.png');
const green3 = require('@/assets/images/butterflies/green-3.png');

const ACCENTS = [
  { img: green1, sz: 75, x: SW * 0.22, y: SH * 0.05, rot: 12 },
  { img: cyan1, sz: 50, x: SW * 0.80, y: SH * 0.04, rot: -15 },
  { img: pink1, sz: 30, x: SW * 0.55, y: SH * 0.11, rot: 20 },
  { img: purple1, sz: 40, x: SW * 0.08, y: SH * 0.15, rot: -10 },
  { img: cyan2, sz: 28, x: SW * 0.92, y: SH * 0.20, rot: 25 },
  { img: green2, sz: 55, x: SW * 0.06, y: SH * 0.82, rot: -12 },
  { img: purple2, sz: 60, x: SW * 0.30, y: SH * 0.86, rot: 15 },
  { img: pink2, sz: 35, x: SW * 0.65, y: SH * 0.80, rot: -22 },
  { img: cyan1, sz: 45, x: SW * 0.90, y: SH * 0.76, rot: 18 },
  { img: green3, sz: 25, x: SW * 0.50, y: SH * 0.93, rot: -8 },
];

function FloatingButterfly({ cfg }: { cfg: typeof ACCENTS[0] }) {
  return (
    <View
      style={{
        position: 'absolute',
        left: cfg.x - cfg.sz / 2,
        top: cfg.y - cfg.sz / 2,
        width: cfg.sz,
        height: cfg.sz,
        transform: [{ rotate: `${cfg.rot}deg` }],
      }}
    >
      <Image source={cfg.img} style={{ width: cfg.sz, height: cfg.sz }} resizeMode="contain" />
    </View>
  );
}

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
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
        colors={['#0a2e1a', '#0d4a28', '#0a3d20', '#0a2e1a']}
        locations={[0, 0.35, 0.7, 1]}
        style={StyleSheet.absoluteFillObject}
      />

      {ACCENTS.map((cfg, i) => (
        <FloatingButterfly key={i} cfg={cfg} />
      ))}

      <Animated.View style={[styles.content, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{'We\'re Betterfly'}</Text>
          <Text style={styles.subtitle}>You're probably here because your employer asked you to be. And you're probably expecting to forget this app exists until something goes wrong.</Text>
          <Text style={styles.tagline}>That's fair.{'\n'}Most insurance works that way.</Text>
          <Text style={styles.tagline}>Betterfly works better.</Text>
        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/value-prop')}
          accessibilityRole="button"
          accessibilityLabel="Get started"
        >
          <Text style={styles.solidBtnText}>Get started</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceInverse as string,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    marginTop: 60,
    zIndex: 10,
  },
  titleBlock: {
    alignItems: 'center',
    gap: space['2xl'],
    width: '100%',
    maxWidth: 345,
  },
  title: {
    ...textStyles.displayLg,
    fontSize: fontSize['5xl'],
    lineHeight: 54 * 0.9,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.alpha.white55,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    marginTop: space.md,
    color: Colors.alpha.white55,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: space['5xl'],
    paddingTop: 0,
    gap: space.lg,
    zIndex: 10,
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
