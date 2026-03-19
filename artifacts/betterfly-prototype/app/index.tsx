import { router } from 'expo-router';
import React from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const onboardingBg = require('@/assets/images/onboarding-bg.png');

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <ImageBackground
      source={onboardingBg}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={[styles.overlay, { paddingBottom: bottomPad }]}>
        <View style={styles.footer}>
          <Pressable
            style={({ pressed }) => [styles.touchTarget, pressed && styles.touchTargetPressed]}
            onPress={() => router.push('/signup')}
            accessibilityRole="button"
            accessibilityLabel="I already have an account"
          />
          <Pressable
            style={({ pressed }) => [styles.touchTarget, pressed && styles.touchTargetPressed]}
            onPress={() => router.push('/signup')}
            accessibilityRole="button"
            accessibilityLabel="Get Started"
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.green[950],
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: space['2xl'],
  },
  footer: {
    gap: space.md,
  },
  touchTarget: {
    height: 52,
    borderRadius: radius.full,
  },
  touchTargetPressed: {
    backgroundColor: Colors.alpha.white10,
  },
});
