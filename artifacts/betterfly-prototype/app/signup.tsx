import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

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

  const handleContinue = () => {
    if (!email.includes('@')) {
      setError('Please enter a valid company email');
      return;
    }
    setError('');
    router.push('/verify');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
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

        <View style={styles.inputCard}>
          <Text style={styles.fieldLabel}>Company Email</Text>
          <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
            <Feather name="mail" size={18} color={error ? Colors.red[400] as string : Colors.neutral[400] as string} />
            <TextInput
              style={styles.input}
              placeholder="you@company.com"
              placeholderTextColor={Colors.neutral[500] as string}
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>

        <View style={styles.termsSection}>
          <Pressable style={styles.checkRow} onPress={() => setTermsAgreed(!termsAgreed)}>
            <View style={[styles.checkbox, termsAgreed && styles.checkboxChecked]}>
              {termsAgreed && <Feather name="check" size={14} color="#FFFFFF" />}
            </View>
            <View style={styles.checkContent}>
              <Text style={styles.checkTitle}>Terms of Service</Text>
              <Text style={styles.checkText}>
                I agree to Betterfly's Terms of Service, including the use of my wellness data to personalize benefits and rewards.
              </Text>
            </View>
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.checkRow} onPress={() => setPrivacyAgreed(!privacyAgreed)}>
            <View style={[styles.checkbox, privacyAgreed && styles.checkboxChecked]}>
              {privacyAgreed && <Feather name="check" size={14} color="#FFFFFF" />}
            </View>
            <View style={styles.checkContent}>
              <Text style={styles.checkTitle}>Privacy Policy</Text>
              <Text style={styles.checkText}>
                I acknowledge and accept Betterfly's Privacy Policy and consent to the collection and processing of my personal data.
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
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
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 120 },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  inputCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
    gap: space.md,
    zIndex: 2,
    marginBottom: space['3xl'],
  },
  fieldLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.12)',
    paddingBottom: space.lg,
  },
  inputRowError: {
    borderBottomColor: Colors.red[400],
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: '#FFFFFF',
    padding: 0,
  },
  errorText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.red[400],
    marginTop: space.sm,
  },
  termsSection: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
  },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.lg },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.green[500],
    borderColor: Colors.green[500],
  },
  checkContent: { flex: 1, gap: space.md },
  checkTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: '#FFFFFF' },
  checkText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.neutral[400] },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.10)', marginVertical: space['3xl'] },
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
});
