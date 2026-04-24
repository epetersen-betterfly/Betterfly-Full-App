import FadeImage from '@/components/FadeImage';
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

const bgButterflies = require('@/assets/images/bg-welcome.jpg');
const glowButterfly = require('@/assets/images/butterfly-glow.png');
const heroButterfly = require('@/assets/images/butterfly-hero.png');
const rewardButterfly = require('@/assets/images/butterfly-reward.png');

const ACCENTS = [
  { img: glowButterfly, sz: 65, x: SW * 0.82, y: SH * 0.08, fromX: 0, fromY: 0, delay: 0, dur: 0, rot: 18 },
  { img: heroButterfly, sz: 45, x: SW * 0.12, y: SH * 0.22, fromX: 0, fromY: 0, delay: 0, dur: 0, rot: -12 },
  { img: rewardButterfly, sz: 30, x: SW * 0.88, y: SH * 0.32, fromX: 0, fromY: 0, delay: 0, dur: 0, rot: 22 },
  { img: glowButterfly, sz: 50, x: SW * 0.5, y: SH * 0.8, fromX: 0, fromY: 0, delay: 0, dur: 0, rot: -15 },
  { img: heroButterfly, sz: 40, x: SW * 0.85, y: SH * 0.68, fromX: 0, fromY: 0, delay: 0, dur: 0, rot: 10 },
  { img: rewardButterfly, sz: 28, x: SW * 0.5, y: SH * 0.88, fromX: 0, fromY: 0, delay: 0, dur: 0, rot: -25 },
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
      <FadeImage source={cfg.img} style={{ width: cfg.sz, height: cfg.sz }} resizeMode="contain" />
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
      <View style={styles.bgWrap}>
        <FadeImage source={bgButterflies} style={styles.bgImage} resizeMode="cover" />
      </View>

      {ACCENTS.map((cfg, i) => (
        <FloatingButterfly key={i} cfg={cfg} />
      ))}

      <Animated.View style={[styles.content, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{'Hi.'}</Text>
          <Text style={styles.subtitle}>{"You're probably here because your employer asked you to be — expecting to forget this app exists until something goes wrong."}{'\n\n'}<Text style={styles.subtitleEmphasis}>{"Betterfly works better."}</Text></Text>
        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/boring-stuff')}
          accessibilityRole="button"
          accessibilityLabel="Get started"
        >
          <Text style={styles.solidBtnText}>Continue</Text>
        </Pressable>
      </View>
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
    lineHeight: fontSize['5xl'] * 1.15,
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
  subtitleEmphasis: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['3xl'],
    lineHeight: fontSize['3xl'] * 1.1,
    color: Colors.textInverse as string,
  },
  footer: {
    paddingHorizontal: space['5xl'],
    paddingTop: space['3xl'],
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
