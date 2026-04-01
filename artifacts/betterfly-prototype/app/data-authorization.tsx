import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function DataAuthorizationScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const handleAuthorize = () => {
    router.push('/ai-personalization');
  };

  const handleDecline = () => {
    router.push('/health-intro');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '68%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.iconRow}>
          <View style={styles.iconBg}>
            <Feather name="shield" size={28} color={Colors.lime[400]} />
          </View>
        </View>

        <Text style={styles.title}>Data Collection Authorization</Text>
        <Text style={styles.subtitle}>
          To provide personalized benefits and AI-powered health insights, we need your authorization to collect and process your health data.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>What we'll use your data for:</Text>
          {[
            'Personalized benefit recommendations',
            'AI-powered wellness insights',
            'Custom health goal suggestions',
            'Tailored insurance plan matching',
          ].map((item, i) => (
            <View key={i} style={styles.bulletRow}>
              <Feather name="check" size={16} color={Colors.lime[400]} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.protectionCard}>
          <Feather name="lock" size={16} color={Colors.lime[400]} />
          <Text style={styles.protectionText}>
            Your data is protected under HIPAA regulations and encrypted with bank-level security. We never sell your personal information.
          </Text>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.ghostButton} onPress={handleDecline}>
          <Text style={styles.ghostButtonText}>No thanks</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={handleAuthorize}>
          <Text style={styles.buttonText}>Authorize Data Collection</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressArea: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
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
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 120 },
  iconRow: { alignItems: 'center', marginBottom: space['3xl'] },
  iconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    lineHeight: 52,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['4xl'],
  },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: space['3xl'],
    gap: space['2xl'],
  },
  cardTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: '#FFFFFF',
  },
  bulletRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  bulletText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 22,
    color: Colors.neutral[300],
  },
  protectionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['2xl'],
    marginTop: space['3xl'],
  },
  protectionText: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    width: '100%',
  },
  footer: {
    paddingHorizontal: space['4xl'],
    gap: space.md,
    zIndex: 2,
  },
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
  ghostButton: {
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ghostButtonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: Colors.neutral[300],
  },
});
