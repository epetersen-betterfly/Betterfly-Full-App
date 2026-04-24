import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/ds/Badge';
import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { employerBenefits, voluntaryBenefits } from '@/data/mock_data';

export default function BenefitDetailScreen() {
  const { id, type } = useLocalSearchParams<{ id: string; type: string }>();
  const benefits = type === 'employer' ? employerBenefits : voluntaryBenefits;
  const benefit = benefits.find((b) => b.id === id) || benefits[0];
  const isVoluntary = type === 'voluntary';

  return (
    <View style={styles.container}>
      <Header title="Benefit Details" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <View style={styles.iconBg}>
            <Feather name={benefit.icon as any} size={28} color={Colors.green[700]} />
          </View>
          <Text style={styles.name}>{benefit.name}</Text>
          <Text style={styles.provider}>{benefit.provider}</Text>
          {'status' in benefit && benefit.status === 'active' && <Badge label="Active" variant="success" />}
          {'status' in benefit && benefit.status === 'available' && <Badge label="Available" variant="info" />}
        </View>

        <Card variant="filled">
          <Text style={styles.descTitle}>About this benefit</Text>
          <Text style={styles.descText}>{benefit.description}</Text>
        </Card>

        {isVoluntary && 'coverageAmount' in benefit && (
          <Card variant="outlined">
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Coverage Amount</Text>
              <Text style={styles.detailValue}>{benefit.coverageAmount}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Monthly Premium</Text>
              <Text style={styles.detailValue}>{benefit.monthlyPremium}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Payment Method</Text>
              <Text style={styles.detailValue}>Payroll Deduction</Text>
            </View>
          </Card>
        )}

        {'coverageLevel' in benefit && (
          <Card variant="outlined">
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Coverage Level</Text>
              <Text style={styles.detailValue}>{benefit.coverageLevel}</Text>
            </View>
          </Card>
        )}
      </ScrollView>

      {isVoluntary && (
        <View style={styles.footer}>
          <Button
            title="Enroll Now"
            onPress={() => router.push('/enrollment-coverage')}
           
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], gap: space['3xl'], paddingBottom: space['5xl'] },
  hero: { alignItems: 'center', gap: space.lg, paddingTop: space['4xl'] },
  iconBg: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: fontFamily.bold, fontSize: 24, color: Colors.textDefault },
  provider: { fontFamily: fontFamily.regular, fontSize: fontSize.base, color: Colors.textSecondary },
  descTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault, marginBottom: space.md },
  descText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textSecondary },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: space.md },
  detailLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  detailValue: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.textDefault },
  divider: { height: 1, backgroundColor: Colors.neutral[200] },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
});
