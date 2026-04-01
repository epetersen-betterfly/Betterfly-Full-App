import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { knockoutQuestions } from '@/data/mock_data';

export default function EnrollmentQuestionsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const allAnswered = knockoutQuestions.every((q) => answers[q.id]);
  const isEligible = !knockoutQuestions.some((q) => answers[q.id] === q.disqualifyingAnswer);

  const handleSelect = (qId: string, answer: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAnswers({ ...answers, [qId]: answer });
  };

  const handleNext = () => {
    if (isEligible) {
      router.push('/insurance-submitted');
    } else {
      router.push('/non-eligible');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '64%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Eligibility questions</Text>
        <Text style={styles.subtitle}>Please answer honestly — these determine your eligibility for coverage</Text>

        <View style={styles.questionList}>
          {knockoutQuestions.map((q, index) => (
            <View key={q.id} style={styles.questionCard}>
              <Text style={styles.questionNumber}>Question {index + 1}</Text>
              <Text style={styles.questionText}>{q.question}</Text>
              <View style={styles.answerRow}>
                {['Yes', 'No'].map((ans) => {
                  const selected = answers[q.id] === ans;
                  const isDanger = selected && ans === q.disqualifyingAnswer;
                  const isSuccess = selected && ans !== q.disqualifyingAnswer;
                  return (
                    <Pressable
                      key={ans}
                      onPress={() => handleSelect(q.id, ans)}
                      style={[
                        styles.answerBtn,
                        isSuccess && styles.answerSuccess,
                        isDanger && styles.answerDanger,
                      ]}
                    >
                      <Text style={[
                        styles.answerText,
                        isSuccess && styles.answerTextSuccess,
                        isDanger && styles.answerTextDanger,
                      ]}>{ans}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, !allAnswered && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!allAnswered}
        >
          <Text style={[styles.buttonText, !allAnswered && styles.buttonTextDisabled]}>Submit</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 140 },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
    color: '#FFFFFF',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['5xl'],
  },
  questionList: { gap: space['3xl'] },
  questionCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
    gap: space['2xl'],
  },
  questionNumber: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.neutral[500],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: '#FFFFFF',
  },
  answerRow: { flexDirection: 'row', gap: space.lg },
  answerBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  answerSuccess: {
    backgroundColor: 'rgba(16,185,129,0.15)',
    borderColor: Colors.emerald[500],
  },
  answerDanger: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    borderColor: Colors.red[400],
  },
  answerText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  answerTextSuccess: {
    fontFamily: fontFamily.semibold,
    color: Colors.emerald[400],
  },
  answerTextDanger: {
    fontFamily: fontFamily.semibold,
    color: Colors.red[400],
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
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
});
