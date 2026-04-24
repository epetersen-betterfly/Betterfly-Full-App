import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function HealthDataConsentScreen() {
  const [agreed, setAgreed] = useState(false);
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

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="health-data-consent" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.speechRow}>
          <View style={styles.buddyCircle}>
            <Image
              source={require('@/assets/images/buddy-nav.png')}
              resizeMode="cover"
              style={styles.buddyImg}
            />
          </View>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>Your data stays safe — we never share it with your employer</Text>
          </View>
        </View>

        <Text style={styles.title}>Your health data makes this all work.</Text>
        <Text style={styles.subtitle}>
          We use data to personalize your experience and reward you for healthy habits.
        </Text>

        <View style={styles.termsSection}>
          <Text style={styles.infoText}>
            We know "health data" sounds intense. But here's the truth:
          </Text>
          <Text style={styles.infoTextBold}>
            We never sell it. We never share it with your employer. HIPAA protected.
          </Text>
        </View>

        <Pressable style={[styles.checkRow, agreed && styles.checkRowActive]} onPress={() => setAgreed(!agreed)}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Feather name="check" size={16} color={Colors.textInverse as string} />}
          </View>
          <View style={styles.checkContent}>
            <Text style={styles.checkLabel}>Health Data Authorization</Text>
            <Text style={styles.checkDesc}>I authorize Betterfly to collect and use my health data</Text>
          </View>
        </Pressable>

        <Pressable style={styles.learnMoreRow}>
          <Text style={styles.learnMore}>Learn more about how we protect your data</Text>
        </Pressable>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable onPress={() => router.push('/wearables-sync')}>
          <Text style={styles.skipText}>No thanks</Text>
        </Pressable>
        <Pressable
          style={[styles.button, !agreed && styles.buttonDisabled]}
          onPress={() => agreed && router.push('/wearables-sync')}
        >
          <Text style={[styles.buttonText, !agreed && styles.buttonTextDisabled]}>I authorize Betterfly</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'], paddingBottom: 120 },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['4xl'],
  },
  buddyCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 52, height: 52 },
  speechBubble: {
    flex: 1,
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  termsSection: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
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
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  divider: { height: 1, backgroundColor: Colors.alpha.white10, marginVertical: space['3xl'] },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space['2xl'],
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
  },
  checkRowActive: {
    backgroundColor: 'rgba(25,134,74,0.25)',
    borderColor: 'rgba(25,134,74,0.4)',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.alpha.white30,
    backgroundColor: Colors.alpha.white5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.green[600],
    borderColor: Colors.green[600],
  },
  checkContent: {
    flex: 1,
    gap: space.sm,
  },
  checkLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  checkDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  learnMoreRow: {
    alignItems: 'center',
    marginTop: space['2xl'],
  },
  learnMore: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    textDecorationLine: 'underline',
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: {
    paddingTop: space['3xl'],
    paddingHorizontal: space['4xl'],
    alignItems: 'center',
    gap: space['2xl'],
    zIndex: 2 },
  button: {
    width: '100%',
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
  skipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
