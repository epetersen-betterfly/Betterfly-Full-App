import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function HealthDataConsentScreen() {
  const [agreed, setAgreed] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '75%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Your health data makes this all work.</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            We know — "health data" sounds intense.
          </Text>
          <Text style={styles.infoText}>
            But here's the truth: we use it to make Betterfly work for you. To personalize your experience, power your insights, and reward you for your healthy habits.
          </Text>
          <Text style={styles.infoTextBold}>
            We never sell it. We never share it with your employer. HIPAA protected. Full stop.
          </Text>
        </View>

        <View style={styles.consentSection}>
          <Pressable style={styles.checkboxRow} onPress={() => setAgreed(!agreed)}>
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed && <Feather name="check" size={14} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>I authorize Betterfly to collect and use my health data</Text>
          </Pressable>
          <Pressable>
            <Text style={styles.learnMore}>Learn more about how we protect your data</Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable onPress={() => router.push('/health-connect')}>
          <Text style={styles.skipText}>No thanks</Text>
        </Pressable>
        <Pressable
          style={[styles.button, !agreed && styles.buttonDisabled]}
          onPress={() => agreed && router.push('/health-connect')}
        >
          <Text style={[styles.buttonText, !agreed && styles.buttonTextDisabled]}>Sounds good</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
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
  content: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 54,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['4xl'],
  },
  infoCard: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
    marginBottom: space['4xl'],
  },
  infoText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  infoTextBold: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  consentSection: {
    gap: space.lg,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.lime[400],
    borderColor: Colors.lime[400],
  },
  checkboxLabel: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  learnMore: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: space['4xl'],
    alignItems: 'center',
    gap: space['2xl'],
  },
  button: {
    width: '100%',
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
  skipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
});
