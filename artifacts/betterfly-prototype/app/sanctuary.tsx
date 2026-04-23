import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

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

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Image
            source={require('@/assets/images/butterfly-body-green.png')}
            resizeMode="contain"
            style={styles.heroButterfly}
          />
          <Text style={styles.title}>Meet Betterflies.</Text>
          <Text style={styles.subtitle}>
            Every healthy habit you build earns you Betterflies. Points that turn into things that actually matter.
          </Text>

          <View style={styles.benefitsCard}>
            <View style={[styles.benefitRow, styles.benefitBorder]}>
              <Text style={styles.benefitText}><Text style={styles.benefitBold}>Better coverage</Text> (increased protection)</Text>
            </View>
            <View style={[styles.benefitRow, styles.benefitBorder]}>
              <Text style={styles.benefitText}><Text style={styles.benefitBold}>Better access</Text> (exclusive discounts)</Text>
            </View>
            <View style={styles.benefitRow}>
              <Text style={styles.benefitText}><Text style={styles.benefitBold}>Better world</Text> (cost-free donations)</Text>
            </View>
          </View>

          <Text style={styles.bottomText}>
            Connect your wearable or health app and Betterfly tracks everything automatically. No logging, no manual check-ins.
          </Text>
          <Text style={styles.bonusText}>Sync today and earn +100 Betterflies right now.</Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.skipButton} onPress={() => router.push('/notifications-permission')}>
          <Text style={styles.skipButtonText}>Skip for now</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => router.push('/wearables-sync')}>
          <Text style={styles.buttonText}>Connect my device</Text>
        </Pressable>
      </View>
    </View>
  );
}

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
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center' },
  body: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
    paddingBottom: space['3xl'],
  },
  heroButterfly: {
    width: 130,
    height: 130,
    alignSelf: 'center',
    marginBottom: space.xl,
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
    lineHeight: 22,
    color: Colors.neutral[300],
    marginTop: space.lg,
    marginBottom: space['3xl'],
    textAlign: 'center',
  },
  benefitsCard: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['3xl'],
    marginBottom: space['3xl'],
  },
  benefitRow: {
    paddingVertical: space.xl,
  },
  benefitBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.alpha.white10,
  },
  benefitText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 22,
    color: Colors.textInverse as string,
  },
  benefitBold: {
    fontFamily: fontFamily.semibold,
  },
  bottomText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space.lg,
  },
  bonusText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[400] as string,
    textAlign: 'center',
  },
  footer: { paddingHorizontal: space['4xl'], zIndex: 2, gap: space.xs },
  skipButton: {
    paddingVertical: space.md,
    alignItems: 'center',
  },
  skipButtonText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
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
