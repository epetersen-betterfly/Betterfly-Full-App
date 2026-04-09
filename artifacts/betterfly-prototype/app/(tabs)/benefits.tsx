import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, shadow } from '@/constants/spacing';
import { employerBenefits, voluntaryBenefits } from '@/data/mock_data';

function BenefitCard({ name, provider, icon, status }: { name: string; provider: string; icon: string; status: string }) {
  const isActive = status === 'active';
  return (
    <View style={benefitStyles.card}>
      <View style={benefitStyles.row}>
        <View style={[benefitStyles.iconBg, isActive && benefitStyles.iconBgActive]}>
          <Feather name={icon as any} size={20} color={isActive ? Colors.green[700] : Colors.textTertiary as string} />
        </View>
        <View style={benefitStyles.info}>
          <Text style={benefitStyles.name}>{name}</Text>
          <Text style={benefitStyles.provider}>{provider}</Text>
        </View>
        <View style={[benefitStyles.statusBadge, isActive ? benefitStyles.statusActive : benefitStyles.statusAvailable]}>
          <Text style={[benefitStyles.statusText, isActive ? benefitStyles.statusTextActive : benefitStyles.statusTextAvailable]}>
            {isActive ? 'Active' : 'Available'}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function BenefitsTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['4xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Benefits</Text>

        <View style={styles.coverageCard}>
          <View style={styles.coverageHeader}>
            <Feather name="shield" size={20} color={Colors.textInverse as string} />
            <Text style={styles.coverageLabel}>Total Life Coverage</Text>
          </View>
          <Text style={styles.coverageAmount}>$50,000</Text>
          <Text style={styles.coverageSubtext}>Employer-provided base coverage</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Employer Benefits</Text>
          <View style={styles.benefitList}>
            {employerBenefits.map((b) => (
              <BenefitCard key={b.id} name={b.name} provider={b.provider} icon={b.icon} status={b.status} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Voluntary Benefits</Text>
          <View style={styles.benefitList}>
            {voluntaryBenefits.map((b) => (
              <BenefitCard key={b.id} name={b.name} provider={b.provider} icon={b.icon} status={b.status} />
            ))}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  screenTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
    marginBottom: space['4xl'],
  },
  coverageCard: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.lg,
    padding: space['4xl'],
    gap: space.md,
    marginBottom: space['4xl'],
  },
  coverageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  coverageLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  coverageAmount: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    lineHeight: 48,
    color: Colors.textInverse as string,
  },
  coverageSubtext: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  section: {
    marginBottom: space['4xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
  },
  benefitList: {
    gap: space.lg,
  },
});

const benefitStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space['3xl'],
    ...shadow.small,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceDisabled as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBgActive: {
    backgroundColor: Colors.green[50],
  },
  info: {
    flex: 1,
    gap: space['2xs'],
  },
  name: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  provider: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.textTertiary as string,
  },
  statusBadge: {
    paddingHorizontal: space.lg,
    paddingVertical: space.xs,
    borderRadius: radius.full,
  },
  statusActive: {
    backgroundColor: Colors.statusSuccessSurface as string,
  },
  statusAvailable: {
    backgroundColor: Colors.surfaceDisabled as string,
  },
  statusText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
  },
  statusTextActive: {
    color: Colors.statusSuccessStrong as string,
  },
  statusTextAvailable: {
    color: Colors.textSecondary as string,
  },
});
