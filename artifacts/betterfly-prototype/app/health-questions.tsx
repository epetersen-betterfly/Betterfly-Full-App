import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { healthQuestions } from '@/data/mock_data';

export default function HealthQuestionsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [singleAnswers, setSingleAnswers] = useState<Record<string, string>>({});
  const [multiAnswers, setMultiAnswers] = useState<Record<string, string[]>>({});
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const question = healthQuestions[currentIndex];
  const baseProgress = 0.90;
  const questionProgress = ((currentIndex + 1) / healthQuestions.length) * 0.06;
  const progress = baseProgress + questionProgress;
  const isMulti = question.multiSelect === true;

  const selectedSingle = singleAnswers[question.id];
  const selectedMulti = multiAnswers[question.id] || [];
  const hasAnswer = isMulti ? selectedMulti.length > 0 : !!selectedSingle;

  const handleSelectSingle = (option: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSingleAnswers({ ...singleAnswers, [question.id]: option });
  };

  const handleToggleMulti = (option: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const current = multiAnswers[question.id] || [];
    const updated = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option];
    setMultiAnswers({ ...multiAnswers, [question.id]: updated });
  };

  const handleNext = () => {
    if (currentIndex < healthQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.push('/wearables-sync');
    }
  };

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressArea}>
        <ProgressBar progress={progress} height={4} />
        <Text style={styles.counter}>
          Question {currentIndex + 1} of {healthQuestions.length}
        </Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.question}>{question.question}</Text>
        {isMulti && (
          <Text style={styles.hint}>Select all that apply</Text>
        )}
        <View style={styles.options}>
          {question.options.map((option, idx) => {
            const isSelected = isMulti
              ? selectedMulti.includes(option)
              : selectedSingle === option;
            const iconName = question.icons?.[idx] as any;

            return (
              <Pressable
                key={option}
                onPress={() => isMulti ? handleToggleMulti(option) : handleSelectSingle(option)}
                style={[styles.optionBtn, isSelected && styles.optionSelected]}
              >
                {isMulti ? (
                  <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <Feather name="check" size={14} color={Colors.iconInverse as string} />}
                  </View>
                ) : (
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                )}
                {iconName && (
                  <View style={styles.optionIconCircle}>
                    <Feather name={iconName} size={18} color={isSelected ? Colors.green[700] : Colors.neutral[600]} />
                  </View>
                )}
                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button
          title={currentIndex < healthQuestions.length - 1 ? 'Next' : 'Complete Survey'}
          onPress={handleNext}
          disabled={!hasAnswer}
         
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md, gap: space.md },
  counter: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary as string, textAlign: 'right' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 120 },
  question: { fontFamily: fontFamily.semibold, fontSize: 22, lineHeight: 30, color: Colors.textDefault as string, marginBottom: space['2xl'] },
  hint: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary as string, marginBottom: space['2xl'] },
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
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.neutral[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: Colors.green[600],
    borderColor: Colors.green[600],
  },
  optionIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: { fontFamily: fontFamily.medium, fontSize: fontSize.base, color: Colors.textDefault as string, flex: 1 },
  optionTextSelected: { color: Colors.green[800] },
  footer: { paddingHorizontal: space['4xl'] },
});
