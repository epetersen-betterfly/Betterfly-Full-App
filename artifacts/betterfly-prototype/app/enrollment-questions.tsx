import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ds/Button';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { knockoutQuestions } from '@/data/mock_data';

export default function EnrollmentQuestionsScreen() {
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
      <Header title="Enrollment" />
      <View style={styles.progressArea}>
        <ProgressBar progress={0.8} variant="accent" />
        <Text style={styles.stepText}>Step 4 of 5 · Underwriting Questions</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.content}>
          <Text style={styles.title}>Eligibility questions</Text>
          <Text style={styles.subtitle}>Please answer honestly — these determine your eligibility for coverage</Text>
          {knockoutQuestions.map((q) => (
            <View key={q.id} style={styles.questionBlock}>
              <Text style={styles.questionText}>{q.question}</Text>
              <View style={styles.answerRow}>
                {['Yes', 'No'].map((ans) => {
                  const selected = answers[q.id] === ans;
                  return (
                    <Pressable
                      key={ans}
                      onPress={() => handleSelect(q.id, ans)}
                      style={[styles.answerBtn, selected && (ans === q.disqualifyingAnswer ? styles.answerDanger : styles.answerSuccess)]}
                    >
                      <Text style={[styles.answerText, selected && styles.answerTextSelected]}>{ans}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
        <Button title="Submit" onPress={handleNext} disabled={!allAnswered} iconRight="arrow-right" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md, gap: space.md },
  stepText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
  content: { paddingTop: space['4xl'], gap: space['4xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 22, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary, marginBottom: space.md },
  questionBlock: { gap: space.lg },
  questionText: { fontFamily: fontFamily.medium, fontSize: fontSize.base, lineHeight: 24, color: Colors.textDefault },
  answerRow: { flexDirection: 'row', gap: space.lg },
  answerBtn: { flex: 1, height: 44, borderRadius: radius.full, borderWidth: 1, borderColor: Colors.neutral[300], alignItems: 'center', justifyContent: 'center' },
  answerSuccess: { backgroundColor: Colors.emerald[50], borderColor: Colors.emerald[500] },
  answerDanger: { backgroundColor: Colors.red[50], borderColor: Colors.red[400] },
  answerText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.textDefault },
  answerTextSelected: { fontFamily: fontFamily.semibold },
});
