import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState, useRef, useEffect } from 'react';
import { Animated, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function BoringStuffScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [termsAgreed, setTermsAgreed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [hipaaAgreed, setHipaaAgreed] = useState(false);
  const allReady = termsAgreed && privacyAgreed && hipaaAgreed;

  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(textFade, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(textSlide, { toValue: 0, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={require('@/assets/images/bg-boring-stuff.png')}
        resizeMode="cover"
        style={[StyleSheet.absoluteFill, { transform: [{ scale: 1.15 }] }]}
        pointerEvents="none"
      />
      <View style={{ paddingTop: (isWeb ? 67 : insets.top) + space.md }} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={[styles.titleBlock, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
          <Image
            source={require('@/assets/images/butterfly-large.png')}
            resizeMode="contain"
            style={styles.butterflyAbove}
          />
          <Text style={styles.title}>
            Let's get the boring stuff out of the way.
          </Text>
          <Text style={styles.subtitle}>
            Just a few quick details so we can set everything up for you.
          </Text>
        </Animated.View>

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

        <View style={styles.linkCardsSection}>
          <Pressable style={styles.linkCard} onPress={() => {}}>
            <Text style={styles.linkCardText}>Terms of Service</Text>
            <Feather name="chevron-right" size={18} color={Colors.neutral[300] as string} />
          </Pressable>
          <Pressable style={styles.linkCard} onPress={() => {}}>
            <Text style={styles.linkCardText}>Privacy Policy</Text>
            <Feather name="chevron-right" size={18} color={Colors.neutral[300] as string} />
          </Pressable>
        </View>

        <Text style={[styles.sectionLabel, styles.sectionLabelSpaced]}>Notice of Privacy Practices</Text>
        <View style={styles.termsSection}>
          <Pressable style={[styles.checkCard, hipaaAgreed && styles.checkRowActive]} onPress={() => setHipaaAgreed(!hipaaAgreed)}>
            <View style={[styles.checkbox, hipaaAgreed && styles.checkboxChecked]}>
              {hipaaAgreed && <Feather name="check" size={14} color={Colors.textInverse as string} />}
            </View>
            <Text style={styles.checkLabel}>I authorize Betterfly to use and disclose my health information as described in this HIPAA authorization for personalized health coaching.</Text>
          </Pressable>
        </View>

        <View style={styles.linksSection}>
          <Pressable onPress={() => {}}>
            <Text style={styles.linkText}>Notice of Privacy Practices</Text>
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
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable
          style={[styles.button, !allReady && styles.buttonDisabled]}
          onPress={() => router.push('/value-prop')}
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
  scrollContent: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
    paddingBottom: 40,
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  titleBlock: {
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['6xl'] || 64,
    position: 'relative',
  },
  butterflyAbove: {
    width: 70,
    height: 70,
    position: 'absolute',
    top: -55,
    right: 60,
    zIndex: 2,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  sectionLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    marginBottom: space.md,
  },
  sectionLabelSpaced: {
    marginTop: space['3xl'],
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
  checkCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space['2xl'],
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['3xl'],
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
  linkCardsSection: {
    gap: space.lg,
    marginTop: space.lg,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
  },
  linkCardText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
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
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
