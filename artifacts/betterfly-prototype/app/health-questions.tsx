import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { healthQuestions } from '@/data/mock_data';

const answerDescriptions: Record<string, Record<string, string>> = {
  '1': {
    'Yes': "You've had a general health check-up in the last year",
    'No': "You haven't had a general health check-up in the last year",
    'Not sure': "You're not sure when your last health check-up was",
  },
  '2': {
    'Very active': 'You exercise regularly and stay physically active',
    'Moderately active': 'You get some exercise but could do more',
    'Not very active': "You don't get much physical activity",
  },
  '3': {
    'Excellent': 'You consistently sleep well and feel rested',
    'Very good': 'You sleep well most nights',
    'Good': 'Your sleep is generally adequate',
    'Fair': 'Your sleep could use some improvement',
    'Poor': 'You frequently have trouble sleeping',
  },
  '4': {
    'Yes': 'You currently smoke',
    'Occasionally': 'You smoke from time to time',
    'I used to': "You've quit smoking",
    'Never': "You've never smoked",
  },
  '5': {
    'Gift cards': 'Earn gift cards for your favorite stores',
    'Wellness products': 'Get health and wellness products',
    'Experiences': 'Unlock unique experiences and activities',
    'Giving back': 'Donate to causes that matter to you',
    'Surprise me': "Let us pick the best rewards for you",
  },
};

export default function HealthQuestionsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [singleAnswers, setSingleAnswers] = useState<Record<string, string>>({});
  const [multiAnswers, setMultiAnswers] = useState<Record<string, string[]>>({});
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const question = healthQuestions[currentIndex];
  const baseProgress = 0.91;
  const questionProgress = ((currentIndex + 1) / healthQuestions.length) * 0.05;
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

  const handleSkip = () => {
    if (currentIndex < healthQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.push('/wearables-sync');
    }
  };

  const descriptions = answerDescriptions[question.id] || {};

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressRow}>
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
          <Pressable onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionCounter}>Question {currentIndex + 1} of {healthQuestions.length}</Text>
        <Text style={styles.questionText}>{question.question}</Text>
        <View style={styles.buddyBadge}>
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            resizeMode="cover"
            style={styles.buddyImg}
          />
        </View>
      </View>

      <View style={styles.spacer} />

      <View style={styles.answersContainer}>
        {question.options.map((option) => {
          const isSelected = isMulti
            ? selectedMulti.includes(option)
            : selectedSingle === option;
          const desc = descriptions[option];

          return (
            <Pressable
              key={option}
              onPress={() => isMulti ? handleToggleMulti(option) : handleSelectSingle(option)}
              style={[styles.answerCard, isSelected && styles.answerCardSelected]}
            >
              <Text style={[styles.answerTitle, isSelected && styles.answerTitleSelected]}>{option}</Text>
              {desc && <Text style={styles.answerDesc}>{desc}</Text>}
            </Pressable>
          );
        })}
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {currentIndex < healthQuestions.length - 1 ? 'Next' : 'Complete Survey'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  progressBarTrack: {
    flex: 1,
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
  skipText: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: Colors.neutral[300],
  },
  questionCard: {
    marginHorizontal: space['4xl'],
    marginTop: space['3xl'],
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 20,
    padding: space['3xl'],
    paddingRight: 70,
  },
  questionCounter: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    color: Colors.neutral[400],
    marginBottom: space.lg,
  },
  questionText: {
    fontFamily: fontFamily.semibold,
    fontSize: 20,
    lineHeight: 28,
    color: '#FFFFFF',
  },
  buddyBadge: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.15)',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 46, height: 46 },
  spacer: { flex: 1 },
  answersContainer: {
    paddingHorizontal: space['4xl'],
    gap: space.md,
    marginBottom: space['2xl'],
  },
  answerCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
  },
  answerCardSelected: {
    borderColor: Colors.green[500],
    backgroundColor: 'rgba(4,41,20,0.8)',
  },
  answerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  answerTitleSelected: {
    color: Colors.green[400],
  },
  answerDesc: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
