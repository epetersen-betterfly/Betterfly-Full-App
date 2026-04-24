import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function NonEligibleScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.73} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            <Feather name="alert-circle" size={48} color={Colors.amber[500]} />
          </View>
          <Text style={styles.title}>Not Eligible for Voluntary Coverage</Text>
          <Text style={styles.subtitle}>
            Based on your responses to the underwriting questions, you are not currently eligible for the voluntary coverage you selected.
          </Text>

          <View style={styles.infoCard}>
            <Feather name="info" size={16} color={Colors.green[600]} />
            <Text style={styles.infoText}>
              Your employer-provided coverage (Life Insurance & AD&D) is not affected. You'll still receive your base coverage of $75,000 each.
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Continue" onPress={() => router.push('/prevention-info')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space['3xl'] },
  body: { flex: 1, paddingHorizontal: space['4xl'] },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'] },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.amber[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 320 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    backgroundColor: Colors.green[50],
    borderRadius: radius.base,
    padding: space['2xl'],
    marginTop: space['2xl'],
  },
  infoText: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.green[800] },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'] },
});
