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
import { healthQuestions } from '@/data/mock_data';

export default function HealthQuestionsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = healthQuestions[currentIndex];
  const progress = (currentIndex + 1) / healthQuestions.length;
  const selectedAnswer = answers[question.id];

  const handleSelect = (option: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAnswers({ ...answers, [question.id]: option });
  };

  const handleNext = () => {
    if (currentIndex < healthQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.push('/hipaa-consent');
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Health Survey" />
      <View style={styles.progressArea}>
        <ProgressBar progress={progress} />
        <Text style={styles.counter}>
          Question {currentIndex + 1} of {healthQuestions.length}
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.questionArea}>
          <Text style={styles.question}>{question.question}</Text>
          <View style={styles.options}>
            {question.options.map((option) => {
              const selected = selectedAnswer === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => handleSelect(option)}
                  style={[styles.optionBtn, selected && styles.optionSelected]}
                >
                  <View style={[styles.radio, selected && styles.radioSelected]}>
                    {selected && <View style={styles.radioDot} />}
                  </View>
                  <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Button
          title={currentIndex < healthQuestions.length - 1 ? 'Next' : 'Complete'}
          onPress={handleNext}
          disabled={!selectedAnswer}
          iconRight="arrow-right"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md, gap: space.md },
  counter: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary, textAlign: 'right' },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
  questionArea: { paddingTop: space['5xl'], gap: space['4xl'] },
  question: { fontFamily: fontFamily.semibold, fontSize: 22, lineHeight: 30, color: Colors.textDefault },
  options: { gap: space.lg },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    padding: space['2xl'],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: Colors.neutral[300],
    backgroundColor: Colors.surfaceDefault as string,
  },
  optionSelected: {
    borderColor: Colors.green[600],
    backgroundColor: Colors.green[50],
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.neutral[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: Colors.green[600] },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.green[600] },
  optionText: { fontFamily: fontFamily.medium, fontSize: fontSize.base, color: Colors.textDefault },
  optionTextSelected: { color: Colors.green[800] },
});
