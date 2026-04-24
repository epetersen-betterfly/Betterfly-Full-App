import FadeImage from '@/components/FadeImage';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

export default function ReviewInsuranceScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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
        <ProgressBar screenName="review-insurance" />
      </View>

      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.expiresBadge}>
          <Text style={styles.expiresBadgeText}>Protection</Text>
        </View>
        <Text style={styles.title}>Your employer already has your back.</Text>

        <View style={styles.lifeCard}>
          <View style={styles.lifeCardInner}>
            <FadeImage source={require('@/assets/images/policy-info-icon.png')} style={styles.lifeIcon} resizeMode="contain" />
            <View style={styles.lifeContent}>
              <Text style={styles.lifeTitle}>Group Life Insurance</Text>
              <View style={styles.lifePriceRow}>
                <Text style={styles.lifePriceBold}>$50,000</Text>
              </View>
              <Text style={styles.lifeFree}>Included at no cost to you.</Text>
            </View>
          </View>
        </View>

        <Text style={styles.descTitle}>What does $50k actually mean?</Text>
        <Text style={styles.descBody}>
          If something happened to you tomorrow, this money goes directly to whoever you choose — your partner, your kids, whoever you name.        </Text>

      </ScrollView>
      </Animated.View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/coverage-amount')}>
          <Text style={styles.buttonText}>Got it</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40, paddingTop: space['7xl'], paddingHorizontal: space['4xl'] },
  expiresBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.alpha.white12,
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: space['3xl'],
  },
  expiresBadgeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    marginBottom: space['4xl'],
    textAlign: 'center',
  },
  lifeCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    padding: space['2xl'],
    marginBottom: space['3xl'],
  },
  lifeCardInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space['2xl'],
  },
  lifeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  lifeContent: {
    flex: 1,
    gap: space.sm,
  },
  lifeTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  lifePriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  lifePriceBold: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textInverse as string,
  },
  lifePriceLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  lifeFree: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#A8E6CF',
  },
  descTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
    marginTop: space['3xl'],
    marginBottom: space.md,
    textAlign: 'center',
  },
  descBody: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.alpha.white75,
    textAlign: 'center',
  },
  lifeDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  lifeIncludedBadge: {
    position: 'absolute',
    top: space['2xl'],
    right: space['2xl'],
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    zIndex: 1,
  },
  lifeIncludedText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.9)',
  },
  lifeCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#A8E6CF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionPrompt: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['3xl'],
  },
  optionsStack: {
    gap: space.lg,
  },
  addonCard: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['2xl'],
  },
  addonCardSelected: {
    backgroundColor: '#C8E64C',
    borderColor: '#3B6DB5',
    borderWidth: 2,
  },
  addonCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  addonIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  addonContent: {
    flex: 1,
    gap: space.sm,
  },
  addonTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  addonTitleSelected: {
    color: '#1A3A1A',
  },
  addonDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: 18,
    color: Colors.neutral[400],
  },
  addonDescSelected: {
    color: '#2D5A2D',
  },
  addonCheck: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(26,58,26,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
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
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], zIndex: 2 },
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
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
