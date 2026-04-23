import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function SanctuaryScreen() {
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
        <ProgressBar screenName="sanctuary" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.heroWrap}>
            <View style={styles.heroGlow} pointerEvents="none" />
            <Image
              source={require('@/assets/images/butterfly-body-green.png')}
              resizeMode="contain"
              style={styles.heroButterfly}
            />
          </View>
          <Text style={styles.title}>Meet Betterflies.</Text>
          <Text style={styles.subtitle}>
            Every healthy habit you build earns you Betterflies. Points that turn into things that actually matter.
          </Text>

          <View style={styles.earnCard}>
            <View style={styles.earnHeader}>
              <Text style={styles.earnLabel}>Earn Betterflies</Text>
              <View style={styles.pointsBadge}>
                <Image
                  source={require('@/assets/images/betterfly-icon.png')}
                  resizeMode="contain"
                  style={styles.pointsIcon}
                />
                <Text style={styles.pointsText}>+100</Text>
              </View>
            </View>
            <View style={styles.earnBody}>
              <View style={styles.earnCopy}>
                <Text style={styles.earnTitle}>Sync your device</Text>
                <Text style={styles.earnMeta}>Takes 2 minutes</Text>
                <Text style={styles.earnDescription}>
                  Your health data gives you a personalized experience and access to rewards.
                </Text>
              </View>
              <Image
                source={require('@/assets/images/betterfly-icon.png')}
                resizeMode="contain"
                style={styles.earnIllustration}
              />
            </View>
          </View>

          <Text style={styles.bottomText}>
            Connect your wearable or health app and Betterfly tracks everything automatically. No logging, no manual check-ins.
          </Text>
          <Text style={styles.bonusText}>Sync today and earn +100 Betterflies right now.</Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.skipButton} onPress={() => router.push('/notifications-permission')}>
          <Text style={styles.skipButtonText}>Skip for now</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => router.push('/wearables-sync')}>
          <Text style={styles.buttonText}>Connect my device</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  glowBg: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    top: 0,
    left: 0,
    zIndex: -1,
  },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center' },
  body: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
    paddingBottom: space['3xl'],
  },
  heroWrap: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.xl,
  },
  heroGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.green[400] as string,
    opacity: 0.25,
    shadowColor: Colors.green[400] as string,
    shadowOpacity: 0.8,
    shadowRadius: 60,
    shadowOffset: { width: 0, height: 0 },
  },
  heroButterfly: {
    width: 90,
    height: 90,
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
    lineHeight: 22,
    color: Colors.neutral[300],
    marginTop: space.lg,
    marginBottom: space['3xl'],
    textAlign: 'center',
  },
  earnCard: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['2xl'],
    marginBottom: space['3xl'],
  },
  earnHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  earnLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#C6F77E',
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.alpha.white12,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
  },
  pointsIcon: { width: 16, height: 16 },
  pointsText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  earnBody: { flexDirection: 'row', alignItems: 'center' },
  earnCopy: { flex: 1 },
  earnTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
    marginBottom: 2,
  },
  earnMeta: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    marginBottom: space.md,
  },
  earnDescription: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
  },
  earnIllustration: {
    width: 80,
    height: 80,
    marginLeft: space.md,
  },
  bottomText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space.lg,
  },
  bonusText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[400] as string,
    textAlign: 'center',
  },
  footer: { paddingHorizontal: space['4xl'], zIndex: 2, gap: space.xs },
  skipButton: {
    paddingVertical: space.md,
    alignItems: 'center',
  },
  skipButtonText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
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
