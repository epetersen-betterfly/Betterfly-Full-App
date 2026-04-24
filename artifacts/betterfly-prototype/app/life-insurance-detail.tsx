import FadeImage from '@/components/FadeImage';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const ADDONS = [
  { title: 'Accidental Coverage', amount: '$25k', desc: 'Adds extra protection if an accident happens' },
  { title: 'Income Protection', amount: '$10k', desc: 'Covers lost income during recovery' },
];

const KEY_TERMS = [
  { label: 'Coverage Type', value: 'Life protection' },
  { label: 'Payout', value: 'Lump-sum payment to dependents' },
  { label: 'Premium', value: '$000 paid annually' },
  { label: 'Availability', value: 'Active membership required' },
  { label: 'Health Requirements', value: 'None, guaranteed coverage' },
];

export default function LifeInsuranceDetailScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: topPad + 40 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="chevron-left" size={22} color={Colors.textPrimary as string} />
        </Pressable>
        <Text style={styles.headerTitle}>Details</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.availableBadge}>
          <Text style={styles.availableBadgeText}>Available</Text>
        </View>

        <View style={styles.heroRow}>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>Life Insurance</Text>
            <Text style={styles.heroSubtitle}>
              Your family protection is active and growing with your habits.
            </Text>
          </View>
          <FadeImage source={require('@/assets/images/life-insurance-icon.png')} style={styles.heroCircle} resizeMode="contain" />
        </View>

        <View style={styles.alertCard}>
          <View style={styles.alertIcon}>
            <Text style={styles.alertIconText}>i</Text>
          </View>
          <Text style={styles.alertText}>
            You have 30 days to elect for these voluntary benefits.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Key Terms</Text>
        <View style={styles.termsCard}>
          {KEY_TERMS.map((r, i) => (
            <View key={r.label} style={[styles.termRow, i < KEY_TERMS.length - 1 && styles.termRowBorder]}>
              <Text style={styles.termLabel}>{r.label}</Text>
              <Text style={styles.termValue}>{r.value}</Text>
            </View>
          ))}
        </View>

        {/* Coverage */}
        <View style={{ height: 32 }} />
        <Text style={styles.sectionTitle}>Coverage</Text>
        <View style={styles.coverageCard}>
          <View style={styles.coverageIcon} />
          <View style={{ flex: 1 }}>
            <Text style={styles.coverageTitle}>Your Coverage Breakdown</Text>
            <Text style={styles.coverageSub}>Terms, beneficiaries, and more.</Text>
          </View>
        </View>

        {/* Available add-ons */}
        <Text style={styles.sectionTitle}>Available add-ons</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.addonScroll} contentContainerStyle={styles.addonScrollContent}>
          {ADDONS.map((a) => (
            <View key={a.title} style={styles.addonCard}>
              <View style={styles.addonIconRow}>
                <View style={styles.addonIcon} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.addonTitle}>{a.title}</Text>
                  <Text style={styles.addonAmount}>{a.amount}</Text>
                </View>
              </View>
              <Text style={styles.addonDesc}>{a.desc}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>

        {/* Additional documentation */}
        <View style={styles.docCard}>
          <View style={styles.docIcon} />
          <Text style={styles.docTitle}>Additional documentation</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.returnBtn, pressed && styles.btnPressed]}
          onPress={() => router.back()}
        >
          <Text style={styles.returnBtnText}>Back to benefits</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space['3xl'],
    paddingBottom: space['2xl'],
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  headerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  availableBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.green[300],
    borderRadius: 8,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    marginBottom: space['2xl'],
  },
  availableBadgeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: space['3xl'],
  },
  heroText: { flex: 1, paddingRight: space['2xl'] },
  heroTitle: {
    fontFamily: fontFamily.display,
    fontSize: 36,
    lineHeight: 42,
    color: Colors.textPrimary as string,
    marginBottom: space.lg,
  },
  heroSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.neutral[500],
  },
  heroCircle: {
    width: 80,
    height: 80,
    marginTop: space.md,
  },
  alertCard: {
    backgroundColor: '#EEECE2',
    borderRadius: radius.lg,
    padding: space['3xl'],
    flexDirection: 'row',
    gap: space.lg,
    marginBottom: space['3xl'],
  },
  alertIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.teal[700],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  alertIconText: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: -1,
  },
  alertText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.textPrimary as string,
    flex: 1,
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: '#929087',
    marginBottom: space['2xl'],
  },
  termsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    overflow: 'hidden',
  },
  termRow: {
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space['3xl'],
  },
  termRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  termLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
    flex: 0.4,
  },
  termValue: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
    flex: 0.6,
    textAlign: 'right',
  },
  coverageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    padding: space['2xl'],
    gap: space['2xl'],
    marginBottom: space['3xl'],
  },
  coverageIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.neutral[200],
  },
  coverageTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
    marginBottom: 2,
  },
  coverageSub: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  addonScroll: {
    marginHorizontal: -space['3xl'],
  },
  addonScrollContent: {
    paddingHorizontal: space['3xl'],
    gap: space.lg,
  },
  addonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    padding: space['2xl'],
    width: 260,
  },
  addonIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space.lg,
  },
  addonIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.neutral[200],
  },
  addonTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  addonAmount: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  addonDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
    lineHeight: fontSize.sm * 1.5,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space.sm,
    marginTop: space['2xl'],
    marginBottom: space['3xl'],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral[200],
  },
  dotActive: {
    width: 20,
    borderRadius: 10,
    backgroundColor: Colors.surfaceInverse as string,
  },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    padding: space['2xl'],
    gap: space['2xl'],
    marginBottom: space.lg,
  },
  docIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.neutral[200],
  },
  docTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['3xl'] },
  returnBtn: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.full,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  returnBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  btnPressed: { opacity: 0.8 },
});
