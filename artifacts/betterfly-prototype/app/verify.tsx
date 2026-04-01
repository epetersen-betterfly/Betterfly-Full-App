import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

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

  return (
    <LinearGradient colors={['#021a0d', '#03220f', '#042914', '#073318', '#0a3d1c', '#0d3d1f', '#0a2e1a']} locations={[0, 0.15, 0.3, 0.5, 0.7, 0.85, 1]} style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '9%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.center}>
          {verifying ? (
            <>
              <View style={styles.iconCircle}>
                <ActivityIndicator size="large" color={Colors.lime[400]} />
              </View>
              <Text style={styles.title}>Verifying your identity</Text>
              <Text style={styles.subtitle}>
                We're confirming your email with your employer's records. This usually takes a few seconds.
              </Text>
            </>
          ) : verified ? (
            <>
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
              <Text style={styles.title}>Identity verified!</Text>
              <Text style={styles.subtitle}>
                We've confirmed you're part of Acme Corp. Let's set up your account.
              </Text>
            </>
          ) : (
            <>
              <View style={[styles.iconCircle, styles.iconCircleError]}>
                <Feather name="x-circle" size={48} color={Colors.red[400]} />
              </View>
              <Text style={styles.title}>Verification failed</Text>
              <Text style={styles.subtitle}>
                We couldn't verify your identity. Please check your email and try again.
              </Text>
            </>
          )}
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      {!verifying && (
        <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
          <Pressable style={styles.button} onPress={() => verified ? router.push('/confirm-details') : router.back()}>
            <Text style={styles.buttonText}>{verified ? 'Continue' : 'Try Again'}</Text>
          </Pressable>
        </View>
      )}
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
  iconCircleSuccess: {
    backgroundColor: 'rgba(163,230,53,0.12)',
    borderColor: 'rgba(163,230,53,0.25)',
  },
  butterflyWrapper: {
    width: 260,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
    overflow: 'visible',
  },
  limeGlow: {
    position: 'absolute',
    width: 260,
    height: 260,
    opacity: 0.5,
  },
  butterflyIcon: {
    width: 120,
    height: 120,
  },
  iconCircleError: {
    backgroundColor: 'rgba(248,113,113,0.12)',
    borderColor: 'rgba(248,113,113,0.25)',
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
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    width: '100%',
  },
  footer: {
    paddingHorizontal: space['4xl'],
    gap: space.lg,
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
