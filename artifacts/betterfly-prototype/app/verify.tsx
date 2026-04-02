import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function VerifyScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/bg-verified.png')}
        resizeMode="cover"
        style={styles.bgImage}
      />
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="verify" />
      </View>

      <View style={styles.body}>
        <View style={styles.center}>
          <Image
            source={require('@/assets/images/buddy-signup.png')}
            resizeMode="contain"
            style={styles.buddyIllustration}
          />
          <View style={styles.verifiedBadge}>
            <Feather name="check-circle" size={24} color={Colors.green[400] as string} />
            <Text style={styles.verifiedText}>Identity verified</Text>
          </View>
          <Text style={styles.title}>Welcome to Betterfly!</Text>
          <Text style={styles.subtitle}>
            We've confirmed you're part of Acme Corp. Let's set up your benefits.
          </Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/confirm-details')}>
          <Text style={styles.buttonText}>Let's go</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  progressArea: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
  },
  center: {
    alignItems: 'center',
    gap: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 300,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: 'rgba(25, 245, 120, 0.12)',
    borderRadius: 50,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
  },
  verifiedText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.green[400],
  },
  buddyIllustration: {
    width: 300,
    height: 300,
    marginBottom: space.md,
  },
  footer: {
    paddingHorizontal: space['4xl'],
    gap: space.lg,
  },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
