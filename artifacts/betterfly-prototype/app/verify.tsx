import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
import { userProfile } from '@/data/mock_data';

export default function VerifyScreen() {
  const fadeIn = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="verify" />
      </View>

      <View style={styles.body}>
        <Animated.View style={[styles.center, { opacity: fadeIn }]}>
          <Image
            source={require('@/assets/images/buddy-signup.png')}
            resizeMode="contain"
            style={styles.buddyIllustration}
          />
          <Text style={styles.title}>You're in, {userProfile.firstName}</Text>
          <Text style={styles.subtitle}>No login needed, you're all set.</Text>

          <View style={styles.signedInCard}>
            <Text style={styles.signedInLabel}>SIGNED IN AS</Text>
            <Text style={styles.signedInName}>{userProfile.firstName} {userProfile.lastName} · {userProfile.company}</Text>
          </View>
        </Animated.View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/welcome')}>
          <Text style={styles.buttonText}>Let's go</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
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
    maxWidth: 300,
  },
  signedInCard: {
    width: '100%',
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
    gap: space.sm,
    marginTop: space['2xl'],
  },
  signedInLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    letterSpacing: 1,
  },
  signedInName: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  buddyIllustration: {
    width: 468,
    height: 468,
    marginBottom: -space.lg,
  },
  footer: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['4xl'],
    gap: space.lg,
  },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
