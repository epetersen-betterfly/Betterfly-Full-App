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
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const allReady = email.length > 0 && termsAgreed && privacyAgreed;

  const PERSONAL_DOMAINS = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com',
    'icloud.com', 'mail.com', 'protonmail.com', 'zoho.com', 'yandex.com',
    'live.com', 'msn.com', 'me.com', 'mac.com', 'comcast.net',
  ];

  const handleContinue = () => {
    if (!email.includes('@')) {
      setError('Please enter a valid company email');
      return;
    }
    const domain = email.split('@')[1]?.toLowerCase();
    if (!domain || PERSONAL_DOMAINS.includes(domain)) {
      setError('Please use your company email. Personal emails like Gmail or Yahoo are not accepted.');
      return;
    }
    setError('');
    router.push('/verify');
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
        <Text style={styles.title}>Let's get the boring stuff out of the way first.</Text>
        <Text style={styles.subtitle}>
          This gets your coverage set up and confirms you're actually you. Easy.
        </Text>

        <View style={styles.textField}>
          <Text style={styles.fieldLabel}>Company Email</Text>
          <TextInput
            style={[styles.input, error ? styles.inputError : null]}
            placeholder="Enter your company email address"
            placeholderTextColor={Colors.neutral[500] as string}
            value={email}
            onChangeText={(t) => { setEmail(t); setError(''); }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>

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
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 120 },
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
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
