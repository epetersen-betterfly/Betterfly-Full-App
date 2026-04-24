import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function EnrollmentCompleteScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  return (
    <LinearGradient
      colors={[Colors.green[50], Colors.surfaceDefault as string]}
      style={[styles.container, { paddingTop: topPad + space['6xl'] }]}
    >
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.successCircle}>
            <Feather name="check" size={48} color={Colors.iconInverse as string} />
          </View>
          <Text style={styles.title}>Enrollment Submitted!</Text>
          <Text style={styles.subtitle}>
            Your enrollment has been sent to our operations team for processing. We'll notify you once your coverage is active.
          </Text>

          <View style={styles.infoBox}>
            <View style={styles.infoRow}>
              <Feather name="clock" size={16} color={Colors.textSecondary} />
              <Text style={styles.infoText}>Processing typically takes 2-3 business days</Text>
            </View>
            <View style={styles.infoRow}>
              <Feather name="bell" size={16} color={Colors.textSecondary} />
              <Text style={styles.infoText}>You'll receive a notification when active</Text>
            </View>
            <View style={styles.infoRow}>
              <Feather name="credit-card" size={16} color={Colors.textSecondary} />
              <Text style={styles.infoText}>Payroll deductions begin next pay period</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button title="Go to Home" onPress={() => router.push('/home')} />
        <Button title="View Benefits" onPress={() => router.push('/marketplace')} variant="outline" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: space['4xl'] },
  body: { flex: 1, justifyContent: 'center' },
  center: { alignItems: 'center', gap: space['3xl'] },
  successCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.green[600],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary, textAlign: 'center', maxWidth: 320 },
  infoBox: { gap: space['2xl'], paddingTop: space['2xl'] },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  infoText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  footer: { paddingTop: space['3xl'], gap: space.lg, paddingBottom: space['5xl'] },
});
