import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

const steps = [
  'Analyzing your profile...',
  'Processing health preferences...',
  'Building personalized recommendations...',
  'Configuring wellness insights...',
  'Personalization complete!',
];

export default function AIPersonalizationScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [complete, setComplete] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setComplete(true);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '86%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            {complete ? (
              <Feather name="check-circle" size={48} color={Colors.lime[400]} />
            ) : (
              <ActivityIndicator size="large" color={Colors.lime[400]} />
            )}
          </View>

          <Text style={styles.title}>AI Personalization Engine</Text>
          <Text style={styles.subtitle}>
            We're setting up your personalized experience using AI to tailor your health insights and recommendations.
          </Text>

          <View style={styles.stepsList}>
            {steps.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                {i < currentStep ? (
                  <Feather name="check-circle" size={18} color={Colors.lime[400]} />
                ) : i === currentStep ? (
                  <ActivityIndicator size={18} color={Colors.lime[400]} />
                ) : (
                  <View style={styles.pendingDot} />
                )}
                <Text style={[styles.stepText, i <= currentStep && styles.stepTextActive]}>
                  {step}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      {complete && (
        <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
          <Pressable style={styles.button} onPress={() => router.push('/health-intro')}>
            <Text style={styles.buttonText}>Continue to Health Survey</Text>
          </Pressable>
        </View>
      )}
    </View>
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
  body: { flex: 1, paddingHorizontal: space['4xl'] },
  center: {
    flex: 1,
    justifyContent: 'center',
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
  title: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    lineHeight: 52,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 320,
  },
  stepsList: {
    gap: space['2xl'],
    marginTop: space['3xl'],
    alignSelf: 'stretch',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
  },
  pendingDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  stepText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.4)',
  },
  stepTextActive: {
    color: '#FFFFFF',
    fontFamily: fontFamily.medium,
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
    zIndex: 2,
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
