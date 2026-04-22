import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function HealthDataExplainScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const mascotFade = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.timing(mascotFade, { toValue: 0.85, duration: 1000, delay: 300, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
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
        <ProgressBar screenName="health-data-explain" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.title}>Your health data makes this all work.</Text>
          <Text style={styles.subtitle}>
            {"We use it to personalize your experience, power your insights, and reward your healthy habits.\n\nWhat we'll never do: sell it, share it with your employer, or use it against you."}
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

          <Pressable style={styles.trustSection} onPress={() => {}}>
            <View style={styles.trustPillRow}>
              <View style={styles.trustPill}>
                <Text style={styles.trustPillText}>HIPAA</Text>
              </View>
              <View style={styles.trustPill}>
                <Text style={styles.trustPillText}>SOC 2</Text>
              </View>
              <View style={styles.trustPill}>
                <Text style={styles.trustPillText}>ISO 27001</Text>
              </View>
            </View>
            <Text style={styles.trustLink}>Tap to learn more about how we protect your data</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => router.push('/sanctuary')}
        >
          <Text style={styles.buttonText}>Sounds Good</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 40, flexGrow: 1, justifyContent: 'flex-end' },
  mascotBg: {
    position: 'absolute',
    width: Dimensions.get('window').width * 1.4,
    height: Dimensions.get('window').width * 1.4,
    alignSelf: 'center',
    top: -Dimensions.get('window').width * 0.25,
    left: (Dimensions.get('window').width - Dimensions.get('window').width * 1.4) / 2,
    zIndex: 0,
  },
  missionStatus: {
    width: 110,
    height: 110,
    alignSelf: 'center',
    marginBottom: space.xl,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    marginBottom: space['3xl'],
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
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
  trustSection: {
    alignItems: 'center',
    gap: space.lg,
  },
  trustPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: space.sm,
  },
  trustPill: {
    backgroundColor: Colors.alpha.white8,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    borderRadius: radius.full,
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
  },
  trustPillText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
    letterSpacing: 0.5,
  },
  trustLink: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
    textAlign: 'center',
    textDecorationLine: 'underline',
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
});
