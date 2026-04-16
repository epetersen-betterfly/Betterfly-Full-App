import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function SanctuaryScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <Image
        source={require('@/assets/images/butterflies-glow-bg.png')}
        resizeMode="cover"
        style={styles.glowBg}
        pointerEvents="none"
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="sanctuary" />
      </View>

      <View style={styles.body}>
        <View style={styles.topSection}>
          <View style={styles.numberWrap}>
            <Image
              source={require('@/assets/images/butterfly-hero.png')}
              style={styles.butterflyImage}
              resizeMode="contain"
            />
            <Text style={styles.bigNumber}>296</Text>
          </View>
          <Text style={styles.sinceText}>Since April 2026</Text>
        </View>

        <View style={styles.bottomSection}>
          <Text style={styles.title}>You've earned{'\n'}296 Betterflies</Text>
          <Text style={styles.subtitle}>
            Earn Betterflies as you complete healthy habits and take care of yourself. Here's one Betterfly to start.
          </Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/whats-next')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  glowBg: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width * 1.3,
    alignSelf: 'center',
    top: Dimensions.get('window').height * 0.1,
  },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
  },
  topSection: {
    alignItems: 'center',
    marginBottom: space['5xl'],
  },
  bigNumber: {
    fontFamily: fontFamily.display,
    fontSize: 96,
    lineHeight: 100,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sinceText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
    marginTop: space.sm,
  },
  numberWrap: {
    position: 'relative',
    alignItems: 'flex-end',
  },
  butterflyImage: {
    width: 80,
    height: 80,
    position: 'absolute',
    top: -60,
    right: -10,
  },
  bottomSection: {
    alignItems: 'center',
    gap: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
