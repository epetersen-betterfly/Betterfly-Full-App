import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function AcceptTermsScreen() {
  const [agreed, setAgreed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const allAgreed = agreed && privacyAgreed;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '45%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Accept terms</Text>
        <Text style={styles.subtitle}>
          Please review and accept the following to continue setting up your account.
        </Text>

        <View style={styles.termsSection}>
          <Pressable style={styles.checkRow} onPress={() => setAgreed(!agreed)}>
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed && <Feather name="check" size={14} color="#FFFFFF" />}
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
          style={[styles.button, !allAgreed && styles.buttonDisabled]}
          onPress={() => allAgreed && router.push('/review-insurance')}
        >
          <Text style={[styles.buttonText, !allAgreed && styles.buttonTextDisabled]}>Accept and Continue</Text>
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
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 120 },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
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
