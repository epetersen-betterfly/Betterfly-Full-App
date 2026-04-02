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
            {'Hi.\nWe\'re Betterfly.'}
          </Text>
          <Text style={styles.subtitle}>
            {"You're probably here because your employer asked you to be. And you're probably expecting to forget this app exists until something goes wrong.\n\nThat's fair.\nMost insurance works that way."}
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
  scatterOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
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
    gap: 16,
    width: '100%',
    maxWidth: 345,
  },
  title: {
    ...textStyles.displayLg,
    fontSize: 56,
    lineHeight: 54 * 0.9,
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
    marginTop: space.md,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 30,
    paddingTop: 0,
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
