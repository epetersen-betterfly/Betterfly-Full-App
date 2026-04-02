import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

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
        colors={['#032015', '#084a2e', '#0a5c3a', '#07493a', '#084a35', '#053622']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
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
          <View style={styles.verifiedBadge}>
            <Feather name="check-circle" size={24} color={Colors.green[400] as string} />
            <Text style={styles.verifiedText}>Identity verified</Text>
          </View>

          <Text style={styles.title}>Let's set up your benefits.</Text>
          <Text style={styles.subtitle}>
            At Betterfly, the healthier you get, the better your coverage.
          </Text>
        </Animated.View>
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
  container: { flex: 1, backgroundColor: '#032015' },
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
    width: 468,
    height: 468,
    marginBottom: -space.lg,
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
