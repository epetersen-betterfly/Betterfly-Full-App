import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradientAlt } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function ProtectionInfoScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradientAlt.colors}
        locations={darkGradientAlt.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.illustrationContainer}>
            <Image
              source={require('@/assets/images/butterflies-overlay.png')}
              style={styles.butterfliesOverlay}
              resizeMode="contain"
            />
            <Image
              source={require('@/assets/images/protection-shield.png')}
              style={styles.shieldImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>Your Protection Plan</Text>
          <Text style={styles.subtitle}>
            Your employer provides insurance coverage as part of your benefits. Let's review what's included and explore options to increase your protection.
          </Text>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/review-insurance')}>
          <Text style={styles.buttonText}>Review My Coverage</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.alpha.white15,
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  body: { flex: 1, paddingHorizontal: space['4xl'] },
  top: { alignItems: 'center', gap: space.lg },
  illustrationContainer: { width: 333, height: 333, alignItems: 'center', justifyContent: 'center', marginBottom: -20 },
  butterfliesOverlay: { position: 'absolute', width: 333, height: 333 },
  shieldImage: { width: 333, height: 333 },
  title: { fontFamily: fontFamily.display, fontSize: fontSize['5xl'], lineHeight: 60, color: Colors.textInverse as string, textAlign: 'center', paddingHorizontal: space['4xl'] },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.neutral[300], textAlign: 'center', maxWidth: 320 },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], zIndex: 2 },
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
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
