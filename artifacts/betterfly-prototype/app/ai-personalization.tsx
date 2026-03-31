import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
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
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.86} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            {complete ? (
              <Feather name="check-circle" size={48} color={Colors.green[600]} />
            ) : (
              <ActivityIndicator size="large" color={Colors.green[600]} />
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
                  <Feather name="check-circle" size={18} color={Colors.green[600]} />
                ) : i === currentStep ? (
                  <ActivityIndicator size={18} color={Colors.green[600]} />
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

      {complete && (
        <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
          <Button title="Continue to Health Survey" onPress={() => router.push('/health-intro')} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space['3xl'] },
  body: { flex: 1, paddingHorizontal: space['4xl'] },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'] },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 320 },
  stepsList: { gap: space['2xl'], marginTop: space['3xl'], alignSelf: 'stretch' },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  pendingDot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: Colors.neutral[300] },
  stepText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.neutral[400] },
  stepTextActive: { color: Colors.textDefault as string, fontFamily: fontFamily.medium },
  footer: { paddingHorizontal: space['4xl'] },
});
