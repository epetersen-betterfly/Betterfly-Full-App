import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useEffect } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, Image, Animated, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

const BIOMARKERS = [
  { label: 'Cholesterol', value: '186 mg/dL' },
  { label: 'Vitamin D', value: '32 ng/mL' },
  { label: 'Thyroid (TSH)', value: '2.1 mIU/L' },
];

export default function BiomarkerIntroScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;
  const topPad = isWeb ? 67 : insets.top;

  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;
  const cardFade = useRef(new Animated.Value(0)).current;
  const cardSlide = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(200),
      Animated.parallel([
        Animated.timing(textFade, { toValue: 1, duration: 700, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(textSlide, { toValue: 0, duration: 700, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
    ]).start();

    Animated.sequence([
      Animated.delay(600),
      Animated.parallel([
        Animated.timing(cardFade, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(cardSlide, { toValue: 0, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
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
        <ProgressBar screenName="biomarker-intro" />
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-lime.png')}
        resizeMode="contain"
        style={styles.limeGlow}
        pointerEvents="none"
      />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.titleBlock, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
          <View style={styles.preventionBadge}>
            <Text style={styles.preventionBadgeText}>Prevention</Text>
          </View>
          <Text style={styles.title}>
            Most people pay hundreds for this. Yours is free.
          </Text>
        </Animated.View>

        <Animated.View style={[styles.card, { opacity: cardFade, transform: [{ translateY: cardSlide }] }]}>
          {BIOMARKERS.map((item, i) => (
            <View key={i} style={[styles.markerRow, i < BIOMARKERS.length - 1 && styles.markerBorder]}>
              <Text style={styles.markerName}>{item.label}</Text>
              <Text style={styles.markerValue}>{item.value}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.Text style={[styles.subtitle, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
          68+ biomarkers — cholesterol, blood sugar, hormones, inflammation and more. Most people are just guessing about their health. This test changes that. After setup, make sure to schedule your free comprehensive lab. We'll help you connect the dots.
        </Animated.Text>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/marketplace-intro')}>
          <Text style={styles.buttonText}>Great</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  limeGlow: {
    position: 'absolute',
    alignSelf: 'center',
    width: 600,
    height: 600,
    opacity: 0.5,
    top: '8%',
  },
  body: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['7xl'],
    paddingBottom: space['4xl'],
    gap: space['4xl'],
  },
  titleBlock: {
    alignItems: 'center',
    gap: space.lg,
  },
  preventionBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.alpha.white12,
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: space.sm,
  },
  preventionBadgeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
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
  },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
  },
  cardLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: space['2xl'],
  },
  markerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: space.xl,
  },
  markerBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.alpha.white10,
  },
  markerName: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  markerValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.green[400],
  },
  moreRow: {
    alignItems: 'center',
    marginTop: space['2xl'],
  },
  moreText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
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
  footer: { paddingHorizontal: space['4xl'], paddingTop: space.lg, gap: space.md, zIndex: 2, backgroundColor: '#14543a' },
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
