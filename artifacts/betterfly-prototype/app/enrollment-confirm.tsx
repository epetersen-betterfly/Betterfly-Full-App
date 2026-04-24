import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function EnrollmentConfirmScreen() {
  return (
    <View style={styles.container}>
      <Header title="Enrollment" />
      <View style={styles.progressArea}>
        <ProgressBar progress={1} variant="accent" />
        <Text style={styles.stepText}>Step 5 of 5 · Confirmation</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Review & Confirm</Text>
        <Text style={styles.subtitle}>Please verify your enrollment details before submitting</Text>

        <Card variant="outlined">
          <View style={styles.summarySection}>
            <Text style={styles.summaryLabel}>Plan</Text>
            <Text style={styles.summaryValue}>Life Insurance — Colonial Life</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summarySection}>
            <Text style={styles.summaryLabel}>Coverage Level</Text>
            <Text style={styles.summaryValue}>Employee + Spouse</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summarySection}>
            <Text style={styles.summaryLabel}>Monthly Premium</Text>
            <Text style={styles.summaryValue}>$48.00/mo</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summarySection}>
            <Text style={styles.summaryLabel}>Payment Method</Text>
            <Text style={styles.summaryValue}>Payroll Deduction</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summarySection}>
            <Text style={styles.summaryLabel}>Dependents</Text>
            <Text style={styles.summaryValue}>Michael Johnson (Spouse)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summarySection}>
            <Text style={styles.summaryLabel}>Beneficiary</Text>
            <Text style={styles.summaryValue}>Michael Johnson (100%)</Text>
          </View>
        </Card>

        <View style={styles.noticeCard}>
          <Feather name="info" size={18} color={Colors.amber[700]} />
          <Text style={styles.noticeText}>
            By confirming, your enrollment will be submitted for processing. Coverage will become active after approval.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Confirm Enrollment" onPress={() => router.push('/enrollment-complete')} iconRight="check" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md, gap: space.md },
  stepText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], gap: space['3xl'], paddingBottom: space['4xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 22, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  summarySection: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: space.lg },
  summaryLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  summaryValue: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.textDefault, textAlign: 'right', maxWidth: '55%' },
  divider: { height: 1, backgroundColor: Colors.neutral[200] },
  noticeCard: { flexDirection: 'row', gap: space.lg, backgroundColor: Colors.amber[50], borderRadius: radius.md, padding: space['2xl'] },
  noticeText: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.amber[800] },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
});
