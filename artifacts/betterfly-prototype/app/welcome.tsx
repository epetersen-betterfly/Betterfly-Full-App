import { router } from 'expo-router';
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

const bgButterflies = require('@/assets/images/bg-butterflies-colorful.png');
const glowButterfly = require('@/assets/images/butterfly-glow.png');
const heroButterfly = require('@/assets/images/butterfly-hero.png');
const rewardButterfly = require('@/assets/images/butterfly-reward.png');

const ACCENTS = [
  { img: glowButterfly, sz: 70, x: SW * 0.1, y: SH * 0.12, fromX: -100, fromY: -60, delay: 1200, dur: 1400, rot: -20 },
  { img: heroButterfly, sz: 50, x: SW * 0.78, y: SH * 0.18, fromX: 80, fromY: -70, delay: 1500, dur: 1600, rot: 15 },
  { img: rewardButterfly, sz: 35, x: SW * 0.15, y: SH * 0.65, fromX: -80, fromY: 40, delay: 1800, dur: 1300, rot: -10 },
  { img: glowButterfly, sz: 45, x: SW * 0.75, y: SH * 0.7, fromX: 90, fromY: 30, delay: 2000, dur: 1500, rot: 25 },
  { img: rewardButterfly, sz: 28, x: SW * 0.4, y: SH * 0.08, fromX: 0, fromY: -80, delay: 1400, dur: 1200, rot: -30 },
  { img: heroButterfly, sz: 38, x: SW * 0.55, y: SH * 0.8, fromX: 40, fromY: 80, delay: 2200, dur: 1400, rot: 12 },
];

function FloatingButterfly({ cfg }: { cfg: typeof ACCENTS[0] }) {
  const flyIn = useRef(new Animated.Value(0)).current;
  const bob = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const t1 = setTimeout(() => {
      Animated.timing(flyIn, {
        toValue: 1,
        duration: cfg.dur,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
    }, cfg.delay);

    const bobLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 2200 + Math.random() * 1000, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
        Animated.timing(bob, { toValue: -1, duration: 2200 + Math.random() * 1000, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
      ])
    );

    const t2 = setTimeout(() => bobLoop.start(), cfg.delay + cfg.dur);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: cfg.x - cfg.sz / 2,
        top: cfg.y - cfg.sz / 2,
        width: cfg.sz,
        height: cfg.sz,
        opacity: flyIn.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 0.5, 1] }),
        transform: [
          { translateX: flyIn.interpolate({ inputRange: [0, 1], outputRange: [cfg.fromX, 0] }) },
          { translateY: Animated.add(
            flyIn.interpolate({ inputRange: [0, 1], outputRange: [cfg.fromY, 0] }),
            bob.interpolate({ inputRange: [-1, 1], outputRange: [-10, 10] })
          ) as any },
          { scale: flyIn.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }) },
          { rotate: flyIn.interpolate({ inputRange: [0, 1], outputRange: [`${cfg.rot * 2}deg`, `${cfg.rot}deg`] }) },
        ],
      }}
    >
      <Image source={cfg.img} style={{ width: cfg.sz, height: cfg.sz }} resizeMode="contain" />
    </Animated.View>
  );
}

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const bgScale = useRef(new Animated.Value(1.15)).current;
  const bgOpacity = useRef(new Animated.Value(0)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;
  const btnFade = useRef(new Animated.Value(0)).current;
  const btnSlide = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(bgOpacity, { toValue: 1, duration: 1800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(bgScale, { toValue: 1, duration: 2500, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();

    Animated.sequence([
      Animated.delay(600),
      Animated.parallel([
        Animated.timing(textFade, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(textSlide, { toValue: 0, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
      Animated.delay(200),
      Animated.parallel([
        Animated.timing(btnFade, { toValue: 1, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(btnSlide, { toValue: 0, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bgWrap, { opacity: bgOpacity, transform: [{ scale: bgScale }] }]}>
        <Image source={bgButterflies} style={styles.bgImage} resizeMode="cover" />
      </Animated.View>

      {ACCENTS.map((cfg, i) => (
        <FloatingButterfly key={i} cfg={cfg} />
      ))}

      <Animated.View style={[styles.content, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{'We\'re Betterfly'}</Text>
          <Text style={styles.subtitle}>We give you access to better health.</Text>
          <Text style={styles.tagline}>Most insurance waits for something to go wrong. We actually want you to stay healthy.</Text>
        </View>
      </Animated.View>

      <Animated.View style={[styles.footer, { paddingBottom: bottomPad + space.lg, opacity: btnFade, transform: [{ translateY: btnSlide }] }]}>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/value-prop')}
          accessibilityRole="button"
          accessibilityLabel="Get started"
        >
          <Text style={styles.solidBtnText}>Get started</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceInverse as string,
    overflow: 'hidden',
  },
  bgWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    marginTop: -40,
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
