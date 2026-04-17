import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function HealthConnectScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="health-connect" />
      </View>

      <Animated.View style={[styles.heroArea, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.iconsRow}>
          <Image
            source={require('@/assets/images/apple-health-icon.png')}
            style={styles.appIcon}
            resizeMode="cover"
          />
          <Image
            source={require('@/assets/images/btf-icon.png')}
            style={styles.appIconBetterfly}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.title}>Remember those rewards we mentioned?</Text>
        <Text style={styles.subtitle}>
          Every healthy habit you build earns you Betterflies. Points that turn into things that actually matter.{'\n\n'}Connect your wearable or health app and Betterfly tracks everything automatically. No logging, no manual check-ins.
        </Text>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable onPress={() => router.push('/notifications-permission')}>
          <Text style={styles.skipText}>Not right now</Text>
        </Pressable>
        <Button title="Connect my device" onPress={() => router.push('/wearables-sync')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: {
    paddingHorizontal: space['4xl'],
  },
  heroArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  iconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginBottom: space.lg,
  },
  appIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.base,
  },
  appIconBetterfly: {
    width: 64,
    height: 64,
    borderRadius: radius.base,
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
    color: Colors.neutral[400],
    textAlign: 'center',
    paddingHorizontal: space.lg,
  },
  footer: {
    paddingHorizontal: space['4xl'],
    gap: space.lg,
    alignItems: 'center',
  },
  skipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
    textAlign: 'center',
    paddingVertical: space.md,
  },
});
