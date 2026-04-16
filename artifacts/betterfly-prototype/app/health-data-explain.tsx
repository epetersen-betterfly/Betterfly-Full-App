import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function HealthDataExplainScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [authorized, setAuthorized] = useState(false);

  const mascotFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(mascotFade, { toValue: 0.85, duration: 1000, delay: 300, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="health-data-explain" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Image
          source={require('@/assets/images/mission-status.png')}
          resizeMode="contain"
          style={styles.missionStatus}
        />
        <Text style={styles.title}>Your health data makes this all work.</Text>
        <Text style={styles.subtitle}>
          {"We know — \"health data\" sounds intense. But here's the truth: we use it to make Betterfly work for you. To personalize your experience, power your insights, and reward you for your healthy habits.\n\nWe never sell it. We never share it with your employer. HIPAA protected. Full stop."}
        </Text>

        <View style={styles.termsSection}>
          <Pressable style={[styles.checkRow, authorized && styles.checkRowActive]} onPress={() => setAuthorized(!authorized)}>
            <View style={[styles.checkbox, authorized && styles.checkboxChecked]}>
              {authorized && <Feather name="check" size={14} color={Colors.textInverse as string} />}
            </View>
            <Text style={styles.checkLabel}>I authorize Betterfly to collect and use my health data</Text>
          </Pressable>
        </View>

        <View style={styles.linksSection}>
          <Pressable onPress={() => {}}>
            <Text style={styles.linkText}>Learn more about how we protect your data</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, !authorized && styles.buttonDisabled]}
          onPress={() => router.push('/health-connect')}
          disabled={!authorized}
        >
          <Text style={[styles.buttonText, !authorized && styles.buttonTextDisabled]}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 40, flexGrow: 1, justifyContent: 'flex-end' },
  mascotBg: {
    position: 'absolute',
    width: Dimensions.get('window').width * 1.4,
    height: Dimensions.get('window').width * 1.4,
    alignSelf: 'center',
    top: -Dimensions.get('window').width * 0.25,
    left: (Dimensions.get('window').width - Dimensions.get('window').width * 1.4) / 2,
    zIndex: 0,
  },
  missionStatus: {
    width: 110,
    height: 110,
    alignSelf: 'center',
    marginBottom: space.xl,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    marginBottom: space['3xl'],
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['5xl'],
    textAlign: 'center',
  },
  termsSection: {
    gap: space.lg,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
  },
  checkRowActive: {
    backgroundColor: 'rgba(25,134,74,0.25)',
    borderColor: 'rgba(25,134,74,0.4)',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.alpha.white30,
    backgroundColor: Colors.alpha.white5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.green[600],
    borderColor: Colors.green[600],
  },
  checkLabel: {
    flex: 1,
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  linksSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space.lg,
    marginTop: space['3xl'],
  },
  linkText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
    textDecorationLine: 'underline',
  },
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
});
