import FadeImage from '@/components/FadeImage';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const buddyMascot = require('@/assets/images/buddy-mascot.png');

export default function BuddyCoachScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.74} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.mascotContainer}>
            <FadeImage source={buddyMascot} style={styles.mascot} resizeMode="contain" />
          </View>

          <Text style={styles.title}>Meet Buddy, Your Health Coach</Text>
          <Text style={styles.subtitle}>
            Buddy is your personal AI-powered health coach. He'll help you set goals, track progress, and earn more BetterFlies.
          </Text>

          <View style={styles.featureList}>
            <View style={styles.featureRow}>
              <Feather name="message-circle" size={18} color={Colors.green[600]} />
              <Text style={styles.featureText}>Personalized health tips & reminders</Text>
            </View>
            <View style={styles.featureRow}>
              <Feather name="target" size={18} color={Colors.green[600]} />
              <Text style={styles.featureText}>Custom goal recommendations</Text>
            </View>
            <View style={styles.featureRow}>
              <Feather name="bar-chart-2" size={18} color={Colors.green[600]} />
              <Text style={styles.featureText}>Progress tracking & insights</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Continue" onPress={() => router.push('/wearables-sync')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space['3xl'] },
  body: { flex: 1, paddingHorizontal: space['4xl'] },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'] },
  mascotContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  mascot: { width: 80, height: 80 },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 320 },
  featureList: { gap: space['2xl'], marginTop: space['2xl'], alignSelf: 'stretch' },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  featureText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textSecondary as string },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'] },
});
