import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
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
      <Image
        source={require('@/assets/images/confetti-butterflies-bg.png')}
        resizeMode="cover"
        style={styles.glowBg}
        pointerEvents="none"
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="sanctuary" />
      </View>

      <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Meet Betterflies.</Text>
          <Image
            source={require('@/assets/images/betterfly-icon.png')}
            resizeMode="contain"
            style={styles.titleButterfly}
          />
        </View>
        <Text style={styles.subtitle}>Every healthy habit earns you Betterflies.</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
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

          <View style={styles.cardBody}>
            <View style={styles.cardCopy}>
              <Text style={styles.cardTitle}>Sync your device</Text>
              <Text style={styles.cardMeta}>Takes 2 minutes</Text>
              <Text style={styles.cardDescription}>
                Your health data gives you a personalized experience and access to rewards.
              </Text>
            </View>
            <Image
              source={require('@/assets/images/betterfly-icon.png')}
              resizeMode="contain"
              style={styles.cardIllustration}
            />
          </View>
        </View>

        <View style={styles.trustPills}>
          <View style={styles.trustPill}><Text style={styles.trustPillText}>HIPAA</Text></View>
          <View style={styles.trustPill}><Text style={styles.trustPillText}>SOC 2</Text></View>
          <View style={styles.trustPill}><Text style={styles.trustPillText}>ISO 27001</Text></View>
        </View>

        <Text style={styles.privacyText}>
          We will never sell your data, share it with your employer, or use it against you.
        </Text>

        <Pressable onPress={() => {}}>
          <Text style={styles.privacyLink}>Tap to learn more about how we protect your data</Text>
        </Pressable>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable onPress={() => router.push('/wearables-sync')}>
          <Text style={styles.skipText}>Skip, I'll do this later</Text>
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
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
  },
  titleButterfly: {
    width: 40,
    height: 40,
    marginLeft: space.sm,
    marginTop: -4,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 22,
    color: Colors.neutral[300],
    marginTop: space.lg,
    marginBottom: space['3xl'],
  },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['2xl'],
    marginBottom: space['3xl'],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  earnLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.lime?.[300] ?? '#C6F77E',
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
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardCopy: { flex: 1 },
  cardTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
    marginBottom: 2,
  },
  cardMeta: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    marginBottom: space.md,
  },
  cardDescription: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
  },
  cardIllustration: {
    width: 80,
    height: 80,
    marginLeft: space.md,
  },
  trustPills: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: space.md,
    marginBottom: space.xl,
  },
  trustPill: {
    backgroundColor: Colors.alpha.white12,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  trustPillText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.textInverse as string,
  },
  privacyText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space.md,
  },
  privacyLink: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  footer: { paddingHorizontal: space['4xl'], gap: space.lg, zIndex: 2 },
  skipText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    textAlign: 'center',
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
