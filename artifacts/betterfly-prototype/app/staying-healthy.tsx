import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useEffect } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image, Animated, Easing, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';


export default function StayingHealthyScreen() {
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

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="staying-healthy" />
      </View>

      <View style={styles.body}>
        <Image
          source={require('@/assets/images/glow-ellipse-lime.png')}
          resizeMode="contain"
          style={styles.limeGlow}
          pointerEvents="none"
        />
        <Image
          source={require('@/assets/images/health-pills.png')}
          resizeMode="contain"
          style={styles.pillsImage}
          pointerEvents="none"
        />
        <Animated.View style={[styles.titleBlock, { opacity: textFade, transform: [{ translateY: textSlide }], zIndex: 1 }]}>
          <View style={styles.pillWrapper}>
            <View style={styles.freeTag}>
              <Text style={styles.freeTagText}>Free</Text>
            </View>
            <View style={styles.biomarkerPill}>
              <Text style={styles.biomarkerPillText}>Biomarker Lab Testing</Text>
            </View>
          </View>
          <Text style={styles.title}>
            Now, let's talk about staying healthy.
          </Text>
        </Animated.View>
      </View>

      <View style={styles.subtitleWrap}>
        <Animated.View style={[styles.subtitleBlock, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
          <Text style={styles.subtitle}>
            Betterfly comes with everything you need to stay on top of your health — so you spend less time dealing with the stuff insurance is for.
          </Text>
        </Animated.View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/biomarker-intro')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 0,
    paddingBottom: 60,
    paddingHorizontal: space['4xl'],
  },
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
  pillsImage: {
    position: 'absolute',
    top: -80,
    left: 0,
    right: 0,
    bottom: 80,
    width: '100%',
    zIndex: 0,
  },
  pillWrapper: {
    alignItems: 'center',
  },
  freeTag: {
    backgroundColor: Colors.green[500],
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginTop: -6,
    marginBottom: -8,
    zIndex: 1,
  },
  freeTagText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
    textTransform: 'uppercase',
    letterSpacing: 1,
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
    gap: space['3xl'],
    alignItems: 'center',
  },
  biomarkerPill: {
    backgroundColor: 'rgba(10, 70, 50, 0.5)',
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 18,
  },
  biomarkerPillText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  subtitleWrap: {
    transform: [{ translateY: -80 }],
    zIndex: 2,
  },
  subtitleBlock: {
    paddingHorizontal: space['4xl'],
    paddingBottom: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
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
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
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
