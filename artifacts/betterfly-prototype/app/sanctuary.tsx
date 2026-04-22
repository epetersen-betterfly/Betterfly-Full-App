import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

const BUTTERFLIES = [
  { label: 'Body', source: require('@/assets/images/butterfly-body-green.png') },
  { label: 'Mind', source: require('@/assets/images/butterfly-lg-2.png') },
  { label: 'Spirit', source: require('@/assets/images/butterfly-md-1.png') },
];

export default function SanctuaryScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/confetti-butterflies-bg.png')}
        resizeMode="cover"
        style={styles.glowBg}
        pointerEvents="none"
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="sanctuary" />
      </View>

      <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.butterflyArea}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {BUTTERFLIES.map((b) => (
              <View key={b.label} style={styles.butterflyItem}>
                <Image source={b.source} resizeMode="contain" style={styles.butterflyImage} />
                <Text style={styles.butterflyLabel}>{b.label}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.subtitle}>
          Betterflies are a measure of all aspects of wellness and unlock rewards
        </Text>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/wearables-sync')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const { width: WIDTH } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  glowBg: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    top: 0,
    left: 0,
    zIndex: -1,
  },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: space['4xl'],
  },
  butterflyArea: {
    height: 320,
    justifyContent: 'center',
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: WIDTH * 0.25,
    gap: space['2xl'],
  },
  butterflyItem: {
    alignItems: 'center',
    gap: space.lg,
  },
  butterflyImage: {
    width: WIDTH * 0.55,
    height: 240,
  },
  butterflyLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.lg,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['2xl'],
    lineHeight: 32,
    color: Colors.textInverse as string,
    textAlign: 'center',
    paddingHorizontal: space['4xl'],
    marginTop: space['4xl'],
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
