import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight, iconSize } from '@/constants/spacing';

const PERSONAL_DOMAINS = new Set([
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com',
  'icloud.com', 'mail.com', 'protonmail.com', 'zoho.com', 'yandex.com',
  'live.com', 'msn.com', 'me.com', 'mac.com', 'comcast.net',
]);

export default function SignupEmailScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slide, { toValue: 0, duration: 700, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  const validate = (value: string) => {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed) return 'Enter your work email to continue.';
    const match = /^[^\s@]+@([^\s@]+\.[^\s@]+)$/.exec(trimmed);
    if (!match) return "That doesn't look like a valid email.";
    if (PERSONAL_DOMAINS.has(match[1])) return 'Please use your company email address.';
    return '';
  };

  const handleContinue = () => {
    const err = validate(email);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    router.push({ pathname: '/signing-in', params: { email: email.trim() } });
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Back">
          <Feather name="chevron-left" size={iconSize.lg} color={Colors.textInverse as string} />
        </Pressable>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <Animated.View style={[styles.content, { opacity: fade, transform: [{ translateY: slide }] }]}>
          <Text style={styles.title}>What's your{'\n'}work email?</Text>
          <Text style={styles.subtitle}>
            We use it to find your employer's plan and connect your benefits.
          </Text>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Work email</Text>
            <TextInput
              value={email}
              onChangeText={(v) => { setEmail(v); if (error) setError(''); }}
              placeholder="you@company.com"
              placeholderTextColor={Colors.alpha.white30}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.input, !!error && styles.inputError]}
            />
            {!!error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        </Animated.View>

        <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
          <Pressable
            style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
            onPress={handleContinue}
            accessibilityRole="button"
            accessibilityLabel="Continue"
          >
            <Text style={styles.solidBtnText}>Continue</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  flex: { flex: 1 },
  topBar: { paddingHorizontal: space['4xl'] },
  content: { flex: 1, paddingHorizontal: space['4xl'], paddingTop: space['4xl'] },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: fontSize['5xl'] * 1.05,
    color: Colors.textInverse as string,
    marginBottom: space.lg,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.alpha.white55,
    marginBottom: space['5xl'],
  },
  field: { gap: space.md },
  fieldLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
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
  inputError: { borderColor: Colors.borderError as string },
  errorText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.borderError as string,
    marginTop: space.xs,
  },
  footer: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'] },
  solidBtn: {
    height: componentHeight.lg,
    borderRadius: radius.full,
    backgroundColor: Colors.interactivePrimaryDefault as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: { ...textStyles.labelLg, color: Colors.interactivePrimaryOnDefault as string },
  btnPressed: { opacity: 0.8 },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
