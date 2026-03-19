import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ds/Badge';
import { Card } from '@/components/ds/Card';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, shadow } from '@/constants/spacing';
import { employerBenefits, voluntaryBenefits } from '@/data/mock_data';

export default function BenefitsHubScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient colors={[Colors.green[50], Colors.surfaceDefault as string]} locations={[0, 0.3]} style={[styles.header, { paddingTop: topPad + space['2xl'] }]}>
        <Text style={styles.step}>Step 3 of 3</Text>
        <Text style={styles.title}>Your Benefits</Text>
        <Text style={styles.subtitle}>Review your employer benefits and explore voluntary options</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad + space['4xl'] }]}>
        <Text style={styles.sectionTitle}>Employer-Provided</Text>
        {employerBenefits.map((b) => (
          <Card key={b.id} onPress={() => router.push({ pathname: '/benefit-detail', params: { id: b.id, type: 'employer' } })} variant="outlined">
            <View style={styles.benefitRow}>
              <View style={styles.benefitIcon}>
                <Feather name={b.icon as any} size={20} color={Colors.green[600]} />
              </View>
              <View style={styles.benefitInfo}>
                <Text style={styles.benefitName}>{b.name}</Text>
                <Text style={styles.benefitProvider}>{b.provider}</Text>
              </View>
              <Badge label="Active" variant="success" />
            </View>
          </Card>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: space['4xl'] }]}>Voluntary Benefits</Text>
        <Text style={styles.sectionSubtitle}>Enroll in additional coverage paid via payroll deduction</Text>
        {voluntaryBenefits.map((b) => (
          <Card key={b.id} onPress={() => router.push({ pathname: '/benefit-detail', params: { id: b.id, type: 'voluntary' } })} variant="outlined">
            <View style={styles.benefitRow}>
              <View style={[styles.benefitIcon, { backgroundColor: Colors.teal[100] }]}>
                <Feather name={b.icon as any} size={20} color={Colors.teal[700]} />
              </View>
              <View style={styles.benefitInfo}>
                <Text style={styles.benefitName}>{b.name}</Text>
                <Text style={styles.benefitProvider}>{b.provider} · {b.monthlyPremium}/mo</Text>
              </View>
              <Feather name="chevron-right" size={20} color={Colors.neutral[400]} />
            </View>
          </Card>
        ))}

        <Pressable style={styles.marketplaceLink} onPress={() => router.push('/marketplace')}>
          <LinearGradient
            colors={[Colors.teal[50], Colors.green[50]]}
            style={styles.marketplaceCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Feather name="shopping-bag" size={24} color={Colors.teal[700]} />
            <View style={styles.marketplaceInfo}>
              <Text style={styles.marketplaceTitle}>Browse Marketplace</Text>
              <Text style={styles.marketplaceDesc}>Discover additional insurance products</Text>
            </View>
            <Feather name="arrow-right" size={20} color={Colors.teal[700]} />
          </LinearGradient>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  header: { paddingHorizontal: space['4xl'], paddingBottom: space['4xl'], gap: space.md },
  step: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.green[600] },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], gap: space.lg },
  sectionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, color: Colors.textDefault, marginBottom: space.xs },
  sectionSubtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary, marginBottom: space.md },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'] },
  benefitIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  benefitInfo: { flex: 1, gap: 2 },
  benefitName: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault },
  benefitProvider: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  marketplaceLink: { marginTop: space['4xl'] },
  marketplaceCard: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'], padding: space['3xl'], borderRadius: radius.base },
  marketplaceInfo: { flex: 1, gap: 2 },
  marketplaceTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault },
  marketplaceDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
});
