import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState, useRef, useEffect } from 'react';
import { Animated, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

const PILLS = [
  { label: 'Accident', faded: true },
  { label: 'Critical Illness', faded: false },
  { label: 'Dental & Vision', faded: true },
];

const addOnOptions = [
  {
    id: 'life',
    title: 'Accident Insurance',
    desc: 'Covers unexpected injuries \u2014 hospital visits, broken bones, that kind of thing. Money goes straight to you.',
  },
  {
    id: 'add',
    title: 'Critical Illness & Cancer Coverage',
    desc: 'A lump sum if you\u2019re ever diagnosed with something serious. Helps cover what regular insurance doesn\u2019t touch.',
  },
  {
    id: 'dental',
    title: 'Dental and Vision',
    desc: 'Routine checkups, cleanings, eye exams, and glasses or contacts. Preventive care that keeps you feeling your best.',
  },
];

export default function InsuranceAddonsScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(textFade, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(textSlide, { toValue: 0, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
    ]).start();
  }, []);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (selected.length > 0) {
      router.push({ pathname: '/addon-confirm', params: { selected: selected.join(',') } });
    } else {
      router.push('/prevention-info');
    }
  };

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

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Image
          source={require('@/assets/images/glow-ellipse-lime.png')}
          resizeMode="contain"
          style={styles.limeGlow}
          pointerEvents="none"
        />

        <View style={styles.pillsContainer}>
          {PILLS.map((pill, i) => (
            <View
              key={i}
              style={[styles.pill, pill.faded && styles.pillFaded]}
            >
              <Text style={[styles.pillText, pill.faded && styles.pillTextFaded]}>
                {pill.label}
              </Text>
            </View>
          ))}
        </View>

        <Animated.View style={[styles.titleBlock, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
          <Text style={styles.title}>Not all rainy days are equal.</Text>
          <Text style={styles.subtitle}>
            Select coverage you might be interested in.
          </Text>
        </Animated.View>

        <View style={styles.cardList}>
          {addOnOptions.map((opt) => {
            const isSelected = selected.includes(opt.id);
            return (
              <Pressable
                key={opt.id}
                style={[styles.card, isSelected && styles.cardSelected]}
                onPress={() => toggle(opt.id)}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardTitle, isSelected && styles.cardTitleSelected]}>{opt.title}</Text>
                  <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                </View>
                <Text style={styles.cardDesc}>{opt.desc}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {selected.length > 0 ? 'Select Coverage' : 'Skip for now'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'], paddingBottom: 140 },
  limeGlow: {
    position: 'absolute',
    alignSelf: 'center',
    width: 600,
    height: 600,
    opacity: 0.6,
    top: '5%',
  },
  pillsContainer: {
    alignItems: 'center',
    gap: space.xl,
    marginBottom: space['4xl'],
  },
  pill: {
    backgroundColor: Colors.alpha.white12,
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: radius.alert,
    paddingHorizontal: radius.alert,
    paddingVertical: space.xl,
  },
  pillFaded: {
    opacity: 0.4,
  },
  pillText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  pillTextFaded: {
    color: Colors.neutral[300],
  },
  titleBlock: {
    marginTop: space['2xl'],
    gap: space.lg,
    marginBottom: space['4xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    lineHeight: 48,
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
  cardList: { gap: space['2xl'] },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    gap: space['2xl'],
  },
  cardSelected: {
    borderColor: Colors.green[500],
    backgroundColor: Colors.surfaceDarkAlt as string,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.lg,
  },
  cardTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    flex: 1,
  },
  cardTitleSelected: {
    color: Colors.green[400],
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.alpha.white30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: space['2xs'],
  },
  radioOuterSelected: { borderColor: Colors.green[500] },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.green[500] },
  cardDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  cardMeta: {
    borderTopWidth: 1,
    borderTopColor: Colors.alpha.white10,
    paddingTop: space['2xl'],
    gap: space.md,
  },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.neutral[400] },
  metaValue: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.textInverse as string },
  metaValueHighlight: { color: Colors.green[400] },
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
