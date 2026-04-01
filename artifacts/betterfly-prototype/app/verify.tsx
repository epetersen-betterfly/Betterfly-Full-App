import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function VerifyScreen() {
  const [verifying, setVerifying] = useState(true);
  const [verified, setVerified] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  useEffect(() => {
    const timer = setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (verified) {
    return (
      <LinearGradient
        colors={['#042914', '#073318', '#0a3d1c', '#0d3d1f', '#073318', '#042914']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        style={styles.container}
      >
        <View style={styles.centerFull}>
          <View style={styles.butterflyWrapper}>
            <Image
              source={require('@/assets/images/glow-ellipse-lime.png')}
              resizeMode="contain"
              style={styles.limeGlow}
            />
            <Image
              source={require('@/assets/images/butterfly-verified.png')}
              resizeMode="contain"
              style={styles.butterflyIcon}
            />
          </View>
        </View>

        <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
          <Pressable style={styles.button} onPress={() => router.push('/confirm-details')}>
            <Text style={styles.buttonText}>Next</Text>
          </Pressable>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#021a0d', '#03220f', '#042914', '#073318', '#0a3d1c', '#0d3d1f', '#0a2e1a']}
      locations={[0, 0.15, 0.3, 0.5, 0.7, 0.85, 1]}
      style={styles.container}
    >
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '9%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            <ActivityIndicator size="large" color={Colors.lime[400]} />
          </View>
          <Text style={styles.title}>Verifying your identity</Text>
          <Text style={styles.subtitle}>
            We're confirming your email with your employer's records. This usually takes a few seconds.
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressArea: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
  },
  center: {
    alignItems: 'center',
    gap: space['2xl'],
  },
  centerFull: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  butterflyWrapper: {
    width: 300,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  limeGlow: {
    position: 'absolute',
    width: 400,
    height: 400,
    opacity: 0.45,
  },
  butterflyIcon: {
    width: 130,
    height: 130,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 300,
  },
  footer: {
    paddingHorizontal: space['4xl'],
  },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
