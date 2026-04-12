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
import { textStyles, fontSize, fontFamily } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

const butterflyScatter = require('@/assets/images/bg-butterflies-colorful.png');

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
        source={butterflyScatter}
        style={styles.scatterOverlay}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            {'We\'re Betterfly.'}
          </Text>
          <Text style={styles.subtitle}>We give you access to better health.</Text>
          <Text style={styles.tagline}>Most insurance waits for something to go wrong. We actually want you to stay healthy.</Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/value-prop')}
          accessibilityRole="button"
          accessibilityLabel="Let's go"
        >
          <Text style={styles.solidBtnText}>Let's go</Text>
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
  scatterOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    marginTop: -40,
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
    fontFamily: fontFamily.display,
    fontSize: fontSize['3xl'],
    lineHeight: fontSize['3xl'] * 1.1,
    color: Colors.textInverse as string,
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
