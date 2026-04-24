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

const BOOST_OPTIONS = [
  {
    id: 'life',
    title: 'Accident Insurance',
    price: 8,
    originalPrice: 12,
    iconBg: ['#F5E6C8', '#E8C896'] as const,
    iconImage: require('@/assets/images/life-insurance-icon.png'),
    description: 'Break a bone? Stitches? The cash goes straight to you — not the hospital.',
  },
  {
    id: 'cancer',
    title: 'Critical Illness & Cancer',
    price: 10,
    originalPrice: 14,
    iconBg: ['#F5C8C8', '#E89696'] as const,
    iconImage: require('@/assets/images/critical-illness-icon.png'),
    description: "A lump sum if you're ever diagnosed with something serious. For the expenses regular insurance won't touch.",
    priceSuffix: ', on you',
  },
  {
    id: 'critical',
    title: 'Hospital Indemnity',
    price: 10,
    originalPrice: 12,
    iconBg: ['#A8E6CF', '#56C6A0'] as const,
    iconImage: require('@/assets/images/hospital-indemnity-icon.png'),
    description: "Cash per day if you're admitted. Because a hospital stay costs more than just the medical bills.",
  },
  {
    id: 'dental',
    title: 'Dental Insurance',
    price: 8,
    originalPrice: 12,
    iconBg: ['#E8C8F5', '#C896E8'] as const,
    iconImage: require('@/assets/images/dental-insurance-icon.png'),
    description: "Because dental is healthcare — and it usually isn't covered like it is.",
  },
];

export default function InsuranceAddonsScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    router.push('/staying-healthy');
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
        <ProgressBar screenName="insurance-addons" />
      </View>

      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.expiresBadge}>
          <Text style={styles.expiresBadgeText}>Protection</Text>
        </View>

        <Text style={styles.title}>Life insurance doesn't cover everything.</Text>
        <Text style={styles.subtitle}>
          Here's a whole range of situations it doesn't touch. These plans are here for those rainy days. You pay for them, but at rates your employer negotiated for you. Win win.
        </Text>

        <View style={styles.cardList}>
          {BOOST_OPTIONS.map((opt) => {
            const isSelected = false;
            return (
              <Pressable
                key={opt.id}
                onPress={() => toggle(opt.id)}
              >
                {isSelected ? (
                  <LinearGradient
                    colors={['#7BC67E', '#C8E636']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.card}
                  >
                    <View style={styles.cardInner}>
                      <FadeImage source={opt.iconImage} style={styles.iconImage} resizeMode="contain" />
                      <View style={styles.cardContent}>
                        <Text style={styles.cardTitleSelected}>{opt.title}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.priceLabelSelected}>As low as </Text>
                          <Text style={styles.priceSelected}>${opt.price}/month</Text>
                          {opt.priceSuffix ? (
                            <Text style={styles.priceLabelSelected}>{opt.priceSuffix}</Text>
                          ) : (
                            <Text style={styles.originalPriceSelected}> ${opt.originalPrice}</Text>
                          )}
                        </View>
                        {opt.description && (
                          <Text style={styles.cardDescSelected}>{opt.description}</Text>
                        )}
                      </View>
                      <View style={styles.checkCircle}>
                        <Feather name="check" size={16} color="#1A3A1A" />
                      </View>
                    </View>
                  </LinearGradient>
                ) : (
                  <View style={styles.card}>
                    <View style={styles.cardInner}>
                      <FadeImage source={opt.iconImage} style={styles.iconImage} resizeMode="contain" />
                      <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{opt.title}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.priceLabel}>As low as </Text>
                          <Text style={styles.price}>${opt.price}/month</Text>
                          {opt.priceSuffix ? (
                            <Text style={styles.priceLabel}>{opt.priceSuffix}</Text>
                          ) : (
                            <Text style={styles.originalPrice}> ${opt.originalPrice}</Text>
                          )}
                        </View>
                        {opt.description && (
                          <Text style={styles.cardDesc}>{opt.description}</Text>
                        )}
                      </View>
                    </View>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.footerNote}>
          You have 30 days to decide. No commitment yet — but locking in now means this rate is yours.
        </Text>
      </ScrollView>
      </Animated.View>

      <View style={styles.glowEllipse} pointerEvents="none">
        <Image
          source={require('@/assets/images/glow-ellipse-teal.png')}
          resizeMode="cover"
          style={{ width: '100%', height: '100%' }}
        />
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 140 },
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
    lineHeight: fontSize['5xl'] * 0.9,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space.xl,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.alpha.white75,
    textAlign: 'center',
    marginBottom: space['4xl'],
  },
  cardDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: 16,
    color: Colors.alpha.white75,
    marginTop: space.sm,
  },
  cardDescSelected: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: 16,
    color: '#0E2E1B',
    marginTop: space.sm,
  },
  cardList: { gap: space['2xl'] },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    overflow: 'hidden',
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  iconImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  cardContent: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  cardTitleSelected: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: '#1A3A1A',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
  },
  priceLabelSelected: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(26,58,26,0.6)',
  },
  price: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  priceSelected: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: '#1A3A1A',
  },
  originalPrice: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[500],
    textDecorationLine: 'line-through',
  },
  originalPriceSelected: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(26,58,26,0.4)',
    textDecorationLine: 'line-through',
  },
  boostBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.alpha.white12,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 2,
  },
  boostBadgeSelected: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(26,58,26,0.15)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 2,
  },
  boostText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.neutral[300],
  },
  boostTextSelected: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(26,58,26,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerNote: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
    textAlign: 'center',
    marginTop: space['4xl'],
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
