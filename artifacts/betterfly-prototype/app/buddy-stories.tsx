import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { darkGradient } from '@/constants/colors';
import { useAppState } from '@/context/AppStateContext';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

const STORY_DURATION = 8000;

type StorySlide = {
  group: string;
  headline: string;
  body: string;
  points: number;
  type: 'text' | 'challenge' | 'cta' | 'poll-results' | 'quote' | 'poll-unanswered';
  label?: string;
  ctaLabel?: string;
  ctaTitle?: string;
  ctaPoints?: string;
  quoteAuthor?: string;
  pollQuestion?: string;
  pollOptions?: { label: string; pct?: number }[];
};

const STORIES: StorySlide[] = [
  {
    group: 'Challenge is about to start',
    type: 'challenge',
    headline: "Let's get you ready for your first challenge",
    body: 'Before you begin your challenge, take a moment here. Buddy has simple, encouraging steps to help you ease into the journey with confidence.',
    points: 1,
  },
  {
    group: 'Semi-Annual Blood Tests',
    type: 'text',
    headline: 'Your body shifts in subtle ways every day',
    body: 'A Semi-Annual Blood Test catches those changes early and helps build a clear baseline to track how your habits are improving your health.',
    points: 61,
  },
  {
    group: 'Semi-Annual Blood Tests',
    type: 'cta',
    headline: 'A simple check can make a big difference',
    body: 'A Semi-Annual Blood Test gives you a reliable baseline and helps you spot positive trends (and potential issues) early -- so your healthy habits keep paying off.',
    points: 78,
    ctaLabel: 'Book a Test',
    ctaTitle: 'Semi-Annual Blood Test',
    ctaPoints: '+125',
  },
  {
    group: 'Semi-Annual Blood Tests',
    type: 'poll-interactive',
    label: 'Did You Know?',
    headline: 'Most key markers \u2014 like cholesterol, inflammation, and vitamin levels \u2014 can change within just a few months',
    body: '',
    points: 62,
    ctaPoints: '+15',
    pollQuestion: 'Which of these can a blood test actually reveal?',
    pollOptions: [
      { label: 'How well you recover', pct: 7 },
      { label: 'Your muscle inflammation levels', pct: 5 },
      { label: 'Early signs of nutrient deficiencies', pct: 23 },
      { label: 'All of the above', pct: 65 },
    ],
  },
  {
    group: 'Instant earn',
    type: 'quote',
    headline: 'Well-being is attained by little and little, and yet it is no little thing itself.',
    body: '',
    points: 60,
    quoteAuthor: 'Zeno of Citium',
  },
];

export default function BuddyStoriesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const { setRewardReady } = useAppState();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [pollAnswered, setPollAnswered] = useState<number | null>(null);
  const progressAnims = useRef(STORIES.map(() => new Animated.Value(0))).current;
  const timerRef = useRef<Animated.CompositeAnimation | null>(null);

  const story = STORIES[currentIndex];

  const startTimer = useCallback((index: number) => {
    if (timerRef.current) timerRef.current.stop();
    progressAnims[index].setValue(0);
    const anim = Animated.timing(progressAnims[index], {
      toValue: 1,
      duration: STORY_DURATION,
      useNativeDriver: false,
    });
    timerRef.current = anim;
    anim.start(({ finished }) => {
      if (finished && index < STORIES.length - 1) {
        setCurrentIndex(index + 1);
      } else if (finished) {
        setRewardReady(true);
        router.back();
      }
    });
  }, [progressAnims, router]);

  useEffect(() => {
    setPollAnswered(null);
    for (let i = 0; i < currentIndex; i++) progressAnims[i].setValue(1);
    for (let i = currentIndex + 1; i < STORIES.length; i++) progressAnims[i].setValue(0);
    startTimer(currentIndex);
    return () => { if (timerRef.current) timerRef.current.stop(); };
  }, [currentIndex]);

  const goNext = () => {
    if (timerRef.current) timerRef.current.stop();
    progressAnims[currentIndex].setValue(1);
    if (currentIndex < STORIES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setRewardReady(true);
      router.back();
    }
  };

  const goPrev = () => {
    if (timerRef.current) timerRef.current.stop();
    progressAnims[currentIndex].setValue(0);
    if (currentIndex > 0) {
      progressAnims[currentIndex - 1].setValue(0);
      setCurrentIndex(currentIndex - 1);
    } else {
      startTimer(0);
    }
  };

  const renderContent = () => {
    switch (story.type) {
      case 'text':
        return (
          <View style={s.textContent}>
            <Text style={s.textHeadline}>{story.headline}</Text>
            <Text style={s.textBody}>{story.body}</Text>
            <View style={s.heartsContainer}>
              <Image
                source={require('@/assets/images/hearts-green.png')}
                style={s.heartsImg}
                resizeMode="cover"
              />
            </View>
          </View>
        );

      case 'challenge':
        return (
          <View style={s.challengeContent}>
            <View style={s.challengeBuddyWrap}>
              <Image
                source={require('@/assets/images/buddy-waving.png')}
                style={s.challengeBuddyImg}
                resizeMode="cover"
              />
            </View>
            <Text style={s.challengeHeadline}>{story.headline}</Text>
            <Text style={s.challengeBody}>{story.body}</Text>
          </View>
        );

      case 'cta':
        return (
          <View style={s.ctaContent}>
            <View>
              <Text style={s.ctaHeadline}>{story.headline}</Text>
              <Text style={s.ctaBody}>{story.body}</Text>
            </View>
            <View style={s.ctaBuddyRow}>
              <Image
                source={require('@/assets/images/buddy-thumbs-up.png')}
                style={s.ctaBuddyImg}
                resizeMode="contain"
              />
            </View>
            <View style={s.ctaCard}>
              <View style={s.ctaCardHeader}>
                <View style={s.ctaCardLeft}>
                  <View style={s.ctaDropIcon}>
                    <Text style={s.ctaDropEmoji}>{'\uD83D\uDCA7'}</Text>
                  </View>
                  <View>
                    <Text style={s.ctaLabel}>{story.ctaLabel}</Text>
                    <Text style={s.ctaTitle}>{story.ctaTitle}</Text>
                  </View>
                </View>
                <View style={s.ctaPointsBadge}>
                  <Image
                    source={require('@/assets/images/butterfly-reward.png')}
                    style={s.ctaPointsIcon}
                    resizeMode="contain"
                  />
                  <Text style={s.ctaPointsText}>{story.ctaPoints}</Text>
                </View>
              </View>
              <View style={s.ctaBtn}>
                <Text style={s.ctaBtnText}>Learn More</Text>
              </View>
            </View>
          </View>
        );

      case 'poll-interactive':
        return (
          <View style={s.contentTop}>
            {story.label && <Text style={s.storyLabel}>{story.label}</Text>}
            <Text style={s.headlineSmall}>{story.headline}</Text>
            <View style={s.pollCard}>
              <View style={s.pollCardHeaderRow}>
                <Text style={s.pollCardLabel}>Poll</Text>
                {pollAnswered === null && (
                  <View style={s.ctaPointsBadge}>
                    <Image
                      source={require('@/assets/images/butterfly-reward.png')}
                      style={s.ctaPointsIcon}
                      resizeMode="contain"
                    />
                    <Text style={s.ctaPointsText}>{story.ctaPoints}</Text>
                  </View>
                )}
              </View>
              <Text style={s.pollQuestion}>{story.pollQuestion}</Text>
              {story.pollOptions?.map((opt, i) => (
                pollAnswered !== null ? (
                  <View key={i} style={s.pollOptionRow}>
                    <View style={s.pollBarBg}>
                      <View style={[s.pollBarFill, { width: `${opt.pct}%` }, i === (story.pollOptions!.length - 1) && s.pollBarFillHighlight]} />
                      <Text style={s.pollOptionLabel}>{opt.label}</Text>
                    </View>
                    <Text style={s.pollPct}>{opt.pct}%</Text>
                  </View>
                ) : (
                  <Pressable key={i} style={s.pollOptionUnanswered} onPress={() => setPollAnswered(i)}>
                    <Text style={s.pollOptionLabelUnanswered}>{opt.label}</Text>
                  </Pressable>
                )
              ))}
            </View>
          </View>
        );

      case 'quote':
        return (
          <View style={s.quoteContent}>
            <View>
              <Text style={s.quoteMarks}>{'\u201C\u201C'}</Text>
              <Text style={s.quoteText}>{story.headline}</Text>
              <Text style={s.quoteAuthor}>{story.quoteAuthor}</Text>
            </View>
            <View style={s.quoteBottomRow}>
              <View style={s.shareBtn}>
                <Feather name="share" size={16} color="#FFFFFF" />
                <Text style={s.shareBtnText}>Share</Text>
              </View>
              <View style={s.ctaPointsBadge}>
                <Image
                  source={require('@/assets/images/butterfly-reward.png')}
                  style={s.ctaPointsIcon}
                  resizeMode="contain"
                />
                <Text style={s.ctaPointsText}>+10</Text>
              </View>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={s.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={StyleSheet.absoluteFill}>
        <View style={[s.topBar, { paddingTop: topPad + 28 }]}>
          <View style={s.progressRow}>
            {STORIES.map((_, i) => (
              <View key={i} style={s.progressTrack}>
                <Animated.View
                  style={[
                    s.progressFill,
                    {
                      width: progressAnims[i].interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0%', '100%'],
                      }),
                    },
                  ]}
                />
              </View>
            ))}
          </View>

          <View style={s.headerRow}>
            <View style={s.headerLeft}>
              <View style={s.avatarCircle}>
                <Image
                  source={require('@/assets/images/buddy-nav.png')}
                  style={s.avatarImg}
                  resizeMode="cover"
                />
              </View>
              <Text style={s.groupName}>{story.group}</Text>
            </View>
            <Pressable onPress={() => { setRewardReady(true); router.back(); }} style={s.closeBtn} hitSlop={12}>
              <Feather name="x" size={22} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        <View style={s.body}>
          <Pressable style={s.tapZoneLeft} onPress={goPrev} />
          <Pressable style={s.tapZoneRight} onPress={goNext} />
          {renderContent()}
        </View>

        <View style={[s.bottomBar, { paddingBottom: (isWeb ? 16 : Math.max(insets.bottom, 16)) + 24 }]}>
          <View style={s.pointsPill}>
            <Image
              source={require('@/assets/images/butterfly-reward.png')}
              style={s.pointsIcon}
              resizeMode="contain"
            />
            <Text style={s.pointsText}>{story.points}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#042614',
  },
  topBar: {
    paddingHorizontal: space['2xl'],
    zIndex: 10,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: space.lg,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#1A5C33',
  },
  avatarImg: {
    width: 36,
    height: 36,
  },
  groupName: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    paddingHorizontal: space['3xl'],
    justifyContent: 'center',
    paddingBottom: space['4xl'],
  },
  tapZoneLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '35%',
    zIndex: 5,
  },
  tapZoneRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '65%',
    zIndex: 5,
  },
  bottomBar: {
    alignItems: 'center',
    paddingTop: space.lg,
  },
  pointsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pointsIcon: {
    width: 18,
    height: 18,
  },
  pointsText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#1A1A1A',
  },

  contentCenter: {
    alignItems: 'center',
  },
  contentTop: {
    flex: 1,
    paddingTop: space['2xl'],
  },

  headline: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['2xl'],
    lineHeight: 48,
  },
  headlineSmall: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: 'rgba(255,255,255,0.55)',
    marginBottom: space['3xl'],
    lineHeight: 30,
  },
  bodyText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
  },
  storyLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: space.md,
  },

  textContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  textHeadline: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    color: '#FFFFFF',
    lineHeight: 48,
    marginBottom: space['2xl'],
  },
  textBody: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
    marginBottom: space.md,
  },
  heartsContainer: {
    marginHorizontal: -space['3xl'],
  },
  heartsImg: {
    width: '100%',
    height: 350,
    marginBottom: -120,
  },

  buddyWrap: {
    width: 180,
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  buddyImg: {
    width: 160,
    height: 160,
  },

  challengeContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  challengeHeadline: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    color: '#FFFFFF',
    lineHeight: 48,
    marginBottom: space['2xl'],
  },
  challengeBody: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
    marginBottom: space['2xl'],
  },
  challengeBuddyWrap: {
    alignItems: 'flex-end',
    marginRight: -space['3xl'],
    marginBottom: -120,
  },
  challengeBuddyImg: {
    width: 500,
    height: 560,
  },

  ctaContent: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: space['2xl'],
  },
  ctaHeadline: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    color: '#FFFFFF',
    lineHeight: 48,
    marginBottom: space['2xl'],
  },
  ctaBody: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
  },
  ctaBuddyRow: {
    alignItems: 'flex-end',
    marginRight: -space['3xl'],
    marginBottom: -50,
    zIndex: 1,
    overflow: 'hidden',
  },
  ctaBuddyImg: {
    width: 320,
    height: 320,
    marginRight: -80,
  },
  ctaCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: space['2xl'],
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  ctaCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space['2xl'],
  },
  ctaCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    flex: 1,
  },
  ctaDropIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,150,136,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaDropEmoji: {
    fontSize: 18,
  },
  ctaLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 2,
  },
  ctaTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },
  ctaPointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  ctaPointsIcon: {
    width: 16,
    height: 16,
  },
  ctaPointsText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#A8E06C',
  },
  ctaBtn: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },

  pollCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    padding: space['3xl'],
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  pollCardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.md,
  },
  pollCardLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: space.md,
  },
  pollQuestion: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: '#FFFFFF',
    marginBottom: space['2xl'],
    lineHeight: 22,
  },
  pollOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: space.lg,
    gap: space.lg,
  },
  pollBarBg: {
    flex: 1,
    height: 44,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  pollBarFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  pollBarFillHighlight: {
    backgroundColor: 'rgba(180,210,80,0.45)',
  },
  pollOptionLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
    paddingHorizontal: space['2xl'],
  },
  pollPct: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
    width: 40,
    textAlign: 'right',
  },
  pollOptionUnanswered: {
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    paddingHorizontal: space['2xl'],
    marginBottom: space.lg,
  },
  pollOptionLabelUnanswered: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },

  quoteContent: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: space['3xl'],
  },
  quoteMarks: {
    fontFamily: fontFamily.display,
    fontSize: 60,
    color: 'rgba(255,255,255,0.3)',
    lineHeight: 70,
    marginBottom: space.lg,
  },
  quoteText: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    color: '#FFFFFF',
    lineHeight: 52,
    marginBottom: space['2xl'],
  },
  quoteAuthor: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.5)',
  },
  quoteBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    justifyContent: 'center',
    marginBottom: space.md,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 999,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  shareBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },
});
