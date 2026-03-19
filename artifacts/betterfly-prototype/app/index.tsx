import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <LinearGradient
      colors={[Colors.green[50], Colors.surfaceDefault as string, Colors.teal[50]]}
      locations={[0, 0.5, 1]}
      style={[styles.container, { paddingTop: topPad + space['6xl'], paddingBottom: bottomPad + space['4xl'] }]}
    >
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={[Colors.green[500], Colors.teal[600]]}
            style={styles.logoCircle}
          >
            <Feather name="heart" size={40} color={Colors.iconInverse as string} />
          </LinearGradient>
        </View>

        <Text style={styles.brand}>betterfly</Text>
        <Text style={styles.title}>Welcome to your{'\n'}benefits journey</Text>
        <Text style={styles.subtitle}>
          Set up your account, explore your benefits, and start earning rewards for healthy habits.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={() => router.push('/signup')}
          iconRight="arrow-right"
        />
        <Text style={styles.footerText}>
          Your employer has partnered with Betterfly to bring you exclusive benefits.
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: space['4xl'],
  },
  content: {
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: space['5xl'],
  },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.green[700],
    letterSpacing: 1,
    marginBottom: space['2xl'],
    textTransform: 'lowercase',
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 36,
    lineHeight: 44,
    color: Colors.textDefault,
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 320,
  },
  footer: {
    gap: space['2xl'],
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[600],
    textAlign: 'center',
    maxWidth: 280,
  },
});
