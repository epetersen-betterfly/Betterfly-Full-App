import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function ActivationScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  const steps = [
    { icon: 'check-circle' as const, title: 'Enrollment Submitted', status: 'complete' },
    { icon: 'settings' as const, title: 'Ops Team Processing', status: 'active' },
    { icon: 'zap' as const, title: 'Products Activated', status: 'pending' },
    { icon: 'bell' as const, title: 'User Notified', status: 'pending' },
  ];

  return (
    <View style={[styles.container, { paddingTop: topPad + space['4xl'] }]}>
      <Text style={styles.title}>Benefit Activation</Text>
      <Text style={styles.subtitle}>Your enrollment is being processed</Text>

      <View style={styles.timeline}>
        {steps.map((step, i) => (
          <View key={i} style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View style={[
                styles.dot,
                step.status === 'complete' && { backgroundColor: Colors.emerald[500] },
                step.status === 'active' && { backgroundColor: Colors.amber[500] },
                step.status === 'pending' && { backgroundColor: Colors.neutral[300] },
              ]}>
                {step.status === 'complete' && <Feather name="check" size={14} color={Colors.iconInverse as string} />}
                {step.status === 'active' && <Feather name="loader" size={14} color={Colors.iconInverse as string} />}
              </View>
              {i < steps.length - 1 && (
                <View style={[styles.line, step.status === 'complete' && { backgroundColor: Colors.emerald[500] }]} />
              )}
            </View>
            <Card variant={step.status === 'active' ? 'elevated' : 'filled'} style={{ flex: 1, marginBottom: space.lg }}>
              <View style={styles.stepRow}>
                <Feather name={step.icon} size={20} color={step.status === 'pending' ? Colors.neutral[400] : Colors.green[700]} />
                <Text style={[styles.stepTitle, step.status === 'pending' && { color: Colors.neutral[500] }]}>{step.title}</Text>
              </View>
            </Card>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Button title="Go to Home" onPress={() => router.push('/home')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string, paddingHorizontal: space['4xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, color: Colors.textSecondary, marginTop: space.md, marginBottom: space['5xl'] },
  timeline: { flex: 1 },
  timelineItem: { flexDirection: 'row', gap: space['2xl'] },
  timelineLeft: { alignItems: 'center', width: 28 },
  dot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  line: { width: 2, flex: 1, backgroundColor: Colors.neutral[200], marginVertical: 4 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  stepTitle: { fontFamily: fontFamily.medium, fontSize: fontSize.base, color: Colors.textDefault },
  footer: { paddingTop: space['3xl'], paddingBottom: space['5xl'] },
});
