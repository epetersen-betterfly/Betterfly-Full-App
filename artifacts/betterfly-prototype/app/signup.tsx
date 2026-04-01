import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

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
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '25%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.content}>
          <Text style={styles.title}>Let's get the boring stuff out of the way first.</Text>
          <Text style={styles.subtitle}>
            Enter your company email. We'll use this to verify your identity and connect you with your employer's benefits.
          </Text>

          <View style={styles.inputCardWrapper}>
            <Image
              source={require('@/assets/images/buddy-signup.png')}
              resizeMode="contain"
              style={styles.buddyIllustration}
            />
          </View>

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
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, !email && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!email}
        >
          <Text style={[styles.buttonText, !email && styles.buttonTextDisabled]}>Continue</Text>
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
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
  },
  content: {
    paddingTop: space['3xl'],
    gap: space.md,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  inputCard: {
    backgroundColor: 'rgba(4,41,20,0.74)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    padding: space['3xl'],
    gap: space.md,
    zIndex: 2,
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
  inputCardWrapper: {
    height: 0,
    overflow: 'visible',
    alignItems: 'center',
    zIndex: 0,
    marginTop: 10,
  },
  buddyIllustration: {
    width: 460,
    height: 506,
    position: 'absolute',
    top: 80,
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
