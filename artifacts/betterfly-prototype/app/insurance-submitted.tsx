import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradientAlt } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function InsuranceSubmittedScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradientAlt.colors}
        locations={darkGradientAlt.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '80%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.successCircle}>
          <Feather name="check" size={48} color={Colors.textInverse as string} />
        </View>
        <Text style={styles.title}>Insurance assessment submitted</Text>
        <Text style={styles.subtitle}>
          Your insurance enrollment has been submitted for review. Our team will process your application and notify you once your coverage is active.
        </Text>

        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Feather name="clock" size={16} color={Colors.green[400]} />
            </View>
            <Text style={styles.detailText}>Processing time: 2-3 business days</Text>
          </View>
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Feather name="bell" size={16} color={Colors.green[400]} />
            </View>
            <Text style={styles.detailText}>We'll notify you when coverage is active</Text>
          </View>
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Feather name="shield" size={16} color={Colors.green[400]} />
            </View>
            <Text style={styles.detailText}>Employer coverage is active immediately</Text>
          </View>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/prevention-info')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.alpha.white15,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.green[600],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 52,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 320,
  },
  detailsCard: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    gap: space['2xl'],
    marginTop: space['2xl'],
    alignSelf: 'stretch',
  },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  detailIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.base,
    backgroundColor: Colors.alpha.white8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
    flex: 1,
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
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], zIndex: 2 },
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
