import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const COVERAGE_ROWS = [
  { label: 'Coverage type', value: 'Group Term Life' },
  { label: 'Coverage amount', value: '$50,000' },
  { label: 'Premium', value: 'Employer-paid' },
  { label: 'Effective date', value: 'Jan 1, 2026' },
  { label: 'Beneficiary', value: 'Sarah Johnson' },
];

const DETAILS_ITEMS = [
  { icon: 'shield', title: "What's covered", desc: 'Death benefit paid to your named beneficiary in the event of your passing while employed.' },
  { icon: 'heart', title: 'AD&D included', desc: 'Accidental Death & Dismemberment coverage is included at no extra cost, matching your life insurance amount.' },
  { icon: 'clock', title: 'When it starts', desc: 'Coverage begins on your first day of employment. No waiting period or medical exam required.' },
];

export default function LifeInsuranceDetailScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: topPad + space['3xl'] }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="chevron-left" size={24} color={Colors.textPrimary as string} />
        </Pressable>
        <Text style={styles.headerTitle}>Life Insurance</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <Image
              source={require('@/assets/images/policy-info-icon.png')}
              style={styles.heroIcon}
              resizeMode="contain"
            />
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Active</Text>
            </View>
          </View>
          <Text style={styles.heroTitle}>Life Insurance</Text>
          <Text style={styles.heroSubtitle}>Employer-provided base coverage</Text>
          <View style={styles.heroAmountRow}>
            <Text style={styles.heroAmountLabel}>Coverage amount</Text>
            <Text style={styles.heroAmount}>$50,000</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Coverage details</Text>
        <View style={styles.card}>
          {COVERAGE_ROWS.map((r, i) => (
            <View key={r.label} style={[styles.row, i < COVERAGE_ROWS.length - 1 && styles.rowBorder]}>
              <Text style={styles.rowLabel}>{r.label}</Text>
              <Text style={styles.rowValue}>{r.value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>What you should know</Text>
        {DETAILS_ITEMS.map((item) => (
          <View key={item.title} style={styles.infoCard}>
            <View style={styles.infoIconWrap}>
              <Feather name={item.icon as any} size={18} color={Colors.green[700]} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>{item.title}</Text>
              <Text style={styles.infoDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}

        <View style={styles.noticeCard}>
          <View style={styles.noticeIcon}>
            <Text style={styles.noticeIconText}>i</Text>
          </View>
          <Text style={styles.noticeText}>
            This is employer-provided coverage at no cost to you. To increase your life insurance coverage, explore voluntary options in Benefits.
          </Text>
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
    paddingHorizontal: space['2xl'],
    paddingBottom: space.lg,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    padding: space['3xl'],
    marginBottom: space['3xl'],
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space['2xl'],
  },
  heroIcon: { width: 48, height: 48 },
  activeBadge: {
    backgroundColor: Colors.green[50],
    borderRadius: radius.full,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.sm,
  },
  activeBadgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.green[700],
  },
  heroTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
    marginBottom: space.xs,
  },
  heroSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
    marginBottom: space['2xl'],
  },
  heroAmountRow: {
    backgroundColor: Colors.neutral[50],
    borderRadius: radius.md,
    padding: space['2xl'],
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroAmountLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
  },
  heroAmount: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
    marginBottom: space['2xl'],
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    overflow: 'hidden',
    marginBottom: space['3xl'],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  rowLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
  },
  rowValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  infoCard: {
    flexDirection: 'row',
    gap: space.lg,
    marginBottom: space['2xl'],
  },
  infoIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  infoContent: { flex: 1, gap: space.xs },
  infoTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  infoDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.neutral[500],
  },
  noticeCard: {
    backgroundColor: '#EEECE2',
    borderRadius: radius.lg,
    padding: space['3xl'],
    flexDirection: 'row',
    gap: space.lg,
    marginTop: space['2xl'],
  },
  noticeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.teal[700],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  noticeIconText: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: -1,
  },
  noticeText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.neutral[600],
    flex: 1,
  },
  footer: { paddingHorizontal: space['3xl'] },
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
