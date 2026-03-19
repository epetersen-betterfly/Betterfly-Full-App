import { router } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

const butterflyLg1 = require('@/assets/images/butterfly-lg-1.png');
const butterflyLg2 = require('@/assets/images/butterfly-lg-2.png');
const butterflyMd1 = require('@/assets/images/butterfly-md-1.png');
const butterflyMd2 = require('@/assets/images/butterfly-md-2.png');
const butterflyMd3 = require('@/assets/images/butterfly-md-3.png');
const butterflySm1 = require('@/assets/images/butterfly-sm-1.png');
const butterflyXs1 = require('@/assets/images/butterfly-xs-1.png');
const butterflyXs2 = require('@/assets/images/butterfly-xs-2.png');
const glowEllipse = require('@/assets/images/glow-ellipse.png');
const glowDot = require('@/assets/images/glow-dot.png');

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const DESIGN_W = 393;
const DESIGN_H = 852;
const scaleX = (v: number) => (v / DESIGN_W) * SCREEN_W;
const scaleY = (v: number) => (v / DESIGN_H) * SCREEN_H;
const scaleS = (v: number) => (v / DESIGN_W) * SCREEN_W;

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <Image
        source={glowEllipse}
        style={[styles.glowBottom, {
          width: scaleS(368),
          height: scaleS(205),
          left: scaleX(380) - scaleS(368) / 2,
          top: scaleY(937) - scaleS(205) / 2,
        }]}
        resizeMode="contain"
      />

      <Image source={butterflyLg1} style={[styles.butterfly, { width: scaleS(106), height: scaleS(106), left: scaleX(73), top: scaleY(116) }]} />
      <Image source={butterflyMd1} style={[styles.butterfly, { width: scaleS(78), height: scaleS(78), left: scaleX(323), top: scaleY(-8) }]} />
      <Image source={butterflySm1} style={[styles.butterfly, { width: scaleS(45), height: scaleS(45), left: scaleX(58), top: scaleY(39) }]} />
      <Image source={butterflyXs1} style={[styles.butterfly, { width: scaleS(23), height: scaleS(23), left: scaleX(202), top: scaleY(39) }]} />
      <Image source={butterflyXs2} style={[styles.butterfly, { width: scaleS(24), height: scaleS(24), left: scaleX(350), top: scaleY(198) }]} />
      <Image source={butterflyMd2} style={[styles.butterfly, { width: scaleS(72), height: scaleS(72), left: scaleX(-32), top: scaleY(622) }]} />
      <Image source={butterflyMd3} style={[styles.butterfly, { width: scaleS(72), height: scaleS(72), left: scaleX(344), top: scaleY(534) }]} />
      <Image source={butterflyLg2} style={[styles.butterfly, { width: scaleS(87), height: scaleS(87), left: scaleX(49), top: scaleY(500) }]} />

      <Image source={glowDot} style={[styles.dot, { left: scaleX(272), top: scaleY(139) }]} />
      <Image source={glowDot} style={[styles.dot, { left: scaleX(312), top: scaleY(682) }]} />
      <Image source={glowDot} style={[styles.dot, { left: scaleX(49), top: scaleY(622) }]} />
      <Image source={glowDot} style={[styles.dot, { left: scaleX(17), top: scaleY(378) }]} />

      <View style={styles.content}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            {'Welcome to\nBetterfly'}
          </Text>
          <Text style={styles.subtitle}>
            Turn your healthy habits into rewards & get incentivized to use and upgrade your benefits and insurances.
          </Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.outlineBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/signup')}
          accessibilityRole="button"
          accessibilityLabel="I already have an account"
        >
          <Text style={styles.outlineBtnText}>I already have an account</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/signup')}
          accessibilityRole="button"
          accessibilityLabel="Get Started"
        >
          <Text style={styles.solidBtnText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.green[950],
    overflow: 'hidden',
  },
  glowBottom: {
    position: 'absolute',
    opacity: 0.3,
  },
  butterfly: {
    position: 'absolute',
    resizeMode: 'contain',
  },
  dot: {
    position: 'absolute',
    width: scaleS(7),
    height: scaleS(7),
    resizeMode: 'contain',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
  },
  titleBlock: {
    alignItems: 'center',
    gap: 16,
    width: '100%',
    maxWidth: 345,
  },
  title: {
    ...textStyles.displayLg,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    ...textStyles.paragraphRegular,
    color: 'rgba(255,255,255,0.65)',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 30,
    gap: 12,
  },
  outlineBtn: {
    height: componentHeight.md,
    borderRadius: radius.xxl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.19)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    ...textStyles.labelLg,
    color: '#FFFFFF',
  },
  solidBtn: {
    height: componentHeight.md,
    borderRadius: radius.xxl,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: {
    ...textStyles.labelLg,
    color: Colors.green[950],
  },
  btnPressed: {
    opacity: 0.8,
  },
});
