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
            {'Hi.\nWe\'re Betterfly'}
          </Text>
          <Text style={styles.subtitle}>
            {"You're probably here because your employer asked you to be. And you're probably expecting to forget this app exists until something goes wrong. That's fair. Most insurance works that way."}
          </Text>
          <Text style={styles.tagline}>Betterfly works better.</Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/value-prop')}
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    paddingBottom: space['4xl'] * 4.536,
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
  tagline: {
    ...textStyles.displayLg,
    fontSize: 36,
    lineHeight: 36 * 0.9,
    marginTop: space['2xl'] * 2.66,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 30,
    paddingTop: space.xl * 3.024,
    gap: 12,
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
