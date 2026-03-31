import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function InsuranceSubmittedScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <LinearGradient
      colors={[Colors.green[50], Colors.surfaceDefault as string]}
      style={[styles.container, { paddingTop: topPad + space.md }]}
    >
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.58} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.successCircle}>
            <Feather name="check" size={48} color={Colors.iconInverse as string} />
          </View>
          <Text style={styles.title}>Insurance Assessment Submitted</Text>
          <Text style={styles.subtitle}>
            Your insurance enrollment has been submitted for review. Our team will process your application and notify you once your coverage is active.
          </Text>

          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Feather name="clock" size={16} color={Colors.green[600]} />
              <Text style={styles.detailText}>Processing time: 2-3 business days</Text>
            </View>
            <View style={styles.detailRow}>
              <Feather name="bell" size={16} color={Colors.green[600]} />
              <Text style={styles.detailText}>We'll notify you when coverage is active</Text>
            </View>
            <View style={styles.detailRow}>
              <Feather name="shield" size={16} color={Colors.green[600]} />
              <Text style={styles.detailText}>Employer coverage is active immediately</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Continue" onPress={() => router.push('/prevention-info')} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space['3xl'] },
  body: { flex: 1, paddingHorizontal: space['4xl'] },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'] },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.green[600],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 320 },
  detailsCard: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
    marginTop: space['2xl'],
    alignSelf: 'stretch',
  },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  detailText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary as string },
  footer: { paddingHorizontal: space['4xl'] },
});
