import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

const ADDON_OPTIONS = [
  {
    id: 'accident',
    title: 'Accident Insurance',
    description: 'Covers unexpected injuries — hospital visits, broken bones, that kind of thing. Money goes straight to you.',
    iconImage: require('@/assets/images/life-insurance-icon.png'),
    iconBg: ['#F5E6C8', '#E8C896'] as const,
  },
  {
    id: 'critical',
    title: 'Critical Illness & Cancer Coverage',
    description: 'A lump sum if you\'re ever diagnosed with something serious. Helps cover what regular insurance doesn\'t touch.',
    iconImage: require('@/assets/images/critical-illness-circle.png'),
    iconBg: ['#A8E6CF', '#56C6A0'] as const,
  },
];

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

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Let's look at what's already yours</Text>

        <View style={styles.lifeCard}>
          <View style={styles.lifeIncludedBadge}>
            <Text style={styles.lifeIncludedText}>Included</Text>
          </View>
          <View style={styles.lifeCardInner}>
            <View style={styles.lifeContent}>
              <Text style={styles.lifeTitle}>Group Life Insurance</Text>
              <View style={styles.lifePriceRow}>
                <Text style={styles.lifePriceLabel}>$50,000 coverage </Text>
                <Text style={styles.lifeFree}>included</Text>
              </View>
              <Text style={styles.lifeDesc}>If something happens to you, your family receives $50,000. Already active, no action needed.</Text>
            </View>
            <Image source={require('@/assets/images/policy-info-icon.png')} style={styles.lifeIcon} resizeMode="contain" />
          </View>
        </View>

        <Text style={styles.sectionPrompt}>
          Not all rainy days are created equal. Select all you might be interested in.
        </Text>

        <View style={styles.optionsStack}>
          {ADDON_OPTIONS.map((opt) => {
            const isSelected = selected.includes(opt.id);
            return (
              <Pressable key={opt.id} onPress={() => toggle(opt.id)}>
                <View style={[styles.addonCard, isSelected && styles.addonCardSelected]}>
                  <View style={styles.addonCardInner}>
                    <Image source={opt.iconImage} style={styles.addonIcon} resizeMode="contain" />
                    <View style={styles.addonContent}>
                      <Text style={[styles.addonTitle, isSelected && styles.addonTitleSelected]}>{opt.title}</Text>
                      <Text style={[styles.addonDesc, isSelected && styles.addonDescSelected]}>{opt.description}</Text>
                    </View>
                    {isSelected && (
                      <View style={styles.addonCheck}>
                        <Feather name="check" size={16} color="#1A3A1A" />
                      </View>
                    )}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/coverage-amount')}>
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120, paddingTop: space['4xl'], paddingHorizontal: space['4xl'] },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    marginBottom: space['4xl'],
    textAlign: 'center',
  },
  lifeCard: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    paddingTop: space['4xl'],
    marginBottom: space['5xl'],
    overflow: 'hidden',
  },
  lifeCardInner: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: space['2xl'],
  },
  lifeIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: -space['3xl'],
    marginRight: -space.lg,
  },
  lifeContent: {
    flex: 1,
    gap: space.sm,
  },
  lifeTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  lifePriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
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
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
    zIndex: 1,
  },
  lifeIncludedText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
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
    backgroundColor: 'rgba(25,134,74,0.25)',
    borderColor: 'rgba(25,134,74,0.4)',
  },
  addonCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  addonIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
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
    color: Colors.textInverse as string,
  },
  addonDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: 18,
    color: Colors.neutral[400],
  },
  addonDescSelected: {
    color: Colors.neutral[300],
  },
  addonCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#A8E6CF',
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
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
