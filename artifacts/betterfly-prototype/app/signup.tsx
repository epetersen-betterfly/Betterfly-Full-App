import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [healthDataAgreed, setHealthDataAgreed] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const allReady = termsAgreed && privacyAgreed;

  const PERSONAL_DOMAINS = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com',
    'icloud.com', 'mail.com', 'protonmail.com', 'zoho.com', 'yandex.com',
    'live.com', 'msn.com', 'me.com', 'mac.com', 'comcast.net',
  ];

  const handleContinue = () => {
    router.push('/review-insurance');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="signup" />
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
            <Text style={styles.speechText}>Your data stays safe and we never share it with your employer</Text>
          </View>
        </View>

        <Text style={styles.title}>Let's get the boring stuff out of the way first.</Text>

        <Text style={styles.sectionLabel}>Terms and Conditions</Text>
        <View style={styles.termsSection}>
          <Pressable style={[styles.checkRow, termsAgreed && styles.checkRowActive]} onPress={() => setTermsAgreed(!termsAgreed)}>
            <View style={[styles.checkbox, termsAgreed && styles.checkboxChecked]}>
              {termsAgreed && <Feather name="check" size={14} color={Colors.textInverse as string} />}
            </View>
            <Text style={styles.checkLabel}>I accept the Terms of Service</Text>
          </Pressable>

          <Pressable style={[styles.checkRow, privacyAgreed && styles.checkRowActive]} onPress={() => setPrivacyAgreed(!privacyAgreed)}>
            <View style={[styles.checkbox, privacyAgreed && styles.checkboxChecked]}>
              {privacyAgreed && <Feather name="check" size={14} color={Colors.textInverse as string} />}
            </View>
            <Text style={styles.checkLabel}>I accept the Privacy Policy</Text>
          </Pressable>
        </View>

        <View style={styles.linksSection}>
          <Pressable onPress={() => {}}>
            <Text style={styles.linkText}>Terms of Service</Text>
          </Pressable>
          <Text style={styles.linkDot}>·</Text>
          <Pressable onPress={() => {}}>
            <Text style={styles.linkText}>Privacy Policy</Text>
          </Pressable>
        </View>

        <Text style={[styles.sectionLabel, { marginTop: space['5xl'] }]}>Health Data Authorization</Text>
        <View style={styles.termsSection}>
          <Pressable style={[styles.checkRow, healthDataAgreed && styles.checkRowActive]} onPress={() => setHealthDataAgreed(!healthDataAgreed)}>
            <View style={[styles.checkbox, healthDataAgreed && styles.checkboxChecked]}>
              {healthDataAgreed && <Feather name="check" size={14} color={Colors.textInverse as string} />}
            </View>
            <Text style={styles.checkLabel}>I authorize Betterfly to access my health data</Text>
          </Pressable>
        </View>

        <View style={styles.linksSection}>
          <Pressable onPress={() => {}}>
            <Text style={styles.linkText}>Health Data Policy</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, !allReady && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!allReady}
        >
          <Text style={[styles.buttonText, !allReady && styles.buttonTextDisabled]}>Accept and Continue</Text>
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
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    paddingVertical: space.lg,
    paddingHorizontal: space.xl,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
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
  textField: {
    width: '100%',
    marginBottom: space['5xl'],
    zIndex: 2,
  },
  fieldLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    marginBottom: space.md,
  },
  fieldLabelActive: {
    color: Colors.green[400],
  },
  input: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white15,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
  },
  inputError: {
    borderColor: Colors.red[400],
  },
  errorText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.red[400],
    marginTop: space.md,
  },
  sectionLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    marginBottom: space.md,
  },
  termsSection: {
    gap: space.lg,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.full,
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
  checkLabel: {
    flex: 1,
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  linksSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space.lg,
    marginTop: space['3xl'],
  },
  linkText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    textDecorationLine: 'underline',
  },
  linkDot: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2, gap: space['4xl'] },
  button: {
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
});
