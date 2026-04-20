import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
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

      <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.topSection}>
          <View style={styles.numberWrap}>
            <Image
              source={require('@/assets/images/betterfly-icon.png')}
              resizeMode="contain"
              style={styles.butterflyIcon}
            />
            <Text style={styles.title}>Meet Betterflies.</Text>
          </View>
          <Text style={styles.sinceText}>Every healthy habit you build earns you Betterflies. Points that turn into things that actually matter.</Text>
        </View>

        <View style={styles.benefitsCard}>
          <View style={[styles.benefitRow, styles.benefitBorder]}>
            <Text style={styles.benefitEmoji}>🦋</Text>
            <Text style={styles.benefitText}><Text style={styles.benefitBold}>Better coverage</Text> (increased protection)</Text>
          </View>
          <View style={[styles.benefitRow, styles.benefitBorder]}>
            <Text style={styles.benefitEmoji}>💸</Text>
            <Text style={styles.benefitText}><Text style={styles.benefitBold}>Better access</Text> (exclusive discounts)</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitEmoji}>🌱</Text>
            <Text style={styles.benefitText}><Text style={styles.benefitBold}>Better world</Text> (cost-free donations)</Text>
          </View>
        </View>

        <View style={styles.bottomSection}>
          <Text style={styles.subtitle}>
            Connect your wearable or health app and Betterfly tracks everything automatically. No logging, no manual check-ins.
          </Text>
          <Text style={styles.bonusText}>Sync today and earn +100 Betterflies right now.</Text>
        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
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
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  topSection: {
    alignItems: 'center',
    marginBottom: space['5xl'],
  },
  numberWrap: {
    position: 'relative',
  },
  butterflyIcon: {
    width: 50,
    height: 50,
    position: 'absolute',
    top: -35,
    right: -5,
    zIndex: 2,
  },
  bigNumber: {
    fontFamily: fontFamily.display,
    fontSize: 96,
    lineHeight: 100,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sinceText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 22,
    color: Colors.neutral[400],
    marginTop: space.lg,
    textAlign: 'center',
  },
  benefitsCard: {
    width: '100%',
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['3xl'],
    marginBottom: space['4xl'],
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    paddingVertical: space.xl,
  },
  benefitBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.alpha.white10,
  },
  benefitEmoji: {
    fontSize: 22,
  },
  benefitText: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 22,
    color: Colors.textInverse as string,
  },
  benefitBold: {
    fontFamily: fontFamily.semibold,
  },
  bottomSection: {
    alignItems: 'center',
    gap: space['2xl'],
  },
  bonusText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[400] as string,
    textAlign: 'center',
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
