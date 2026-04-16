import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

type Option = { label: string; sub: string };
type Question = { prompt: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    prompt: 'How would you describe your usual physical activity?',
    options: [
      { label: 'Very active', sub: 'You exercise three or more times a week' },
      { label: 'Moderately active', sub: 'You exercise one to three times a week' },
      { label: 'Minimal activity', sub: 'Very infrequent activity' },
      { label: 'Not sure', sub: 'My level of activity varies' },
    ],
  },
  {
    prompt: 'Have you had a general medical check-up in the last 12 months?',
    options: [
      { label: 'Yes', sub: "You've had a general health check-up in the last year" },
      { label: 'No', sub: "You haven't had a general health check-up in the last year" },
      { label: 'Not Sure', sub: "You're not sure when your last health check-up was" },
    ],
  },
  {
    prompt: 'How would you rate your overall sleep quality?',
    options: [
      { label: 'Great', sub: 'You consistently get 7+ hours of quality sleep' },
      { label: 'Okay', sub: 'You sleep well most nights' },
      { label: 'Poor', sub: 'You often have trouble sleeping' },
    ],
  },
  {
    prompt: 'How would you describe your stress level lately?',
    options: [
      { label: 'Low', sub: 'You feel calm and balanced most days' },
      { label: 'Moderate', sub: 'You feel some stress but manage it well' },
      { label: 'High', sub: 'You feel stressed often' },
    ],
  },
  {
    prompt: 'Do you currently take any prescribed medications?',
    options: [
      { label: 'Yes', sub: 'You take one or more prescribed medications' },
      { label: 'No', sub: "You're not taking any prescribed medications" },
      { label: 'Prefer not to say', sub: "You'd rather not share this information" },
    ],
  },
];

export default function QuestionnaireScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const animateIn = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, delay: 100, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  };

  useEffect(() => {
    animateIn();
  }, [step]);

  const total = QUESTIONS.length;
  const q = QUESTIONS[step];
  const progress = 50 + ((step + 1) / total) * 45;

  const handleNext = () => {
    if (step < total - 1) {
      setStep(step + 1);
      setSelected(null);
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleSkip = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressRow}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Pressable onPress={handleSkip} hitSlop={10}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.questionWrap, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.bubble}>
            <Text style={styles.bubbleLabel}>Question {step + 1} of {total}</Text>
            <Text style={styles.bubblePrompt}>{q.prompt}</Text>
          </View>
          <View style={styles.buddyWrap}>
            <Image
              source={require('@/assets/images/buddy-waving.png')}
              resizeMode="contain"
              style={styles.buddyImg}
            />
          </View>
        </Animated.View>

        <View style={{ flex: 1 }} />

        <Animated.View style={[styles.options, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          {q.options.map((opt, i) => {
            const isActive = selected === i;
            return (
              <Pressable
                key={opt.label}
                onPress={() => setSelected(i)}
                style={[styles.option, isActive && styles.optionActive]}
              >
                <Text style={styles.optionLabel}>{opt.label}</Text>
                <Text style={styles.optionSub}>{opt.sub}</Text>
              </Pressable>
            );
          })}
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, selected === null && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={selected === null}
        >
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xl,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.lime[400],
  },
  skipText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: space['4xl'],
    paddingTop: space['4xl'],
    paddingBottom: space.lg,
  },
  questionWrap: {
    position: 'relative',
  },
  bubble: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.xl,
    paddingRight: 70,
  },
  bubbleLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
    marginBottom: space.sm,
  },
  bubblePrompt: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    lineHeight: 24,
    color: Colors.textInverse as string,
  },
  buddyWrap: {
    position: 'absolute',
    right: -10,
    top: '50%',
    marginTop: -32,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#0E2E1B',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#7FE26B',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },
  buddyImg: { width: 52, height: 52 },
  options: {
    gap: space.md,
    marginTop: space['3xl'],
  },
  option: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.xl,
  },
  optionActive: {
    backgroundColor: 'rgba(25,134,74,0.25)',
    borderColor: 'rgba(25,134,74,0.5)',
  },
  optionLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    marginBottom: 2,
  },
  optionSub: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  footer: { paddingHorizontal: space['4xl'] },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
