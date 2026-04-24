import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <View style={stepStyles.wrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[stepStyles.segment, i < current ? stepStyles.segmentFilled : stepStyles.segmentEmpty]} />
      ))}
    </View>
  );
}

const PLAN_ROWS = [
  { label: 'Product', value: 'Accidental Insurance' },
  { label: 'Tier', value: 'Enhanced' },
  { label: 'Premium', value: '$7.80 / pay period' },
  { label: 'Death benefit', value: '$25,000' },
  { label: 'Covers', value: 'You + dependents' },
];

const ANSWER_ROWS = [
  { label: 'Recent check-up?', value: 'Yes' },
  { label: 'Activity level', value: 'Very active' },
];

function InfoRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[rowStyles.row, !last && rowStyles.border]}>
      <View style={rowStyles.content}>
        <Text style={rowStyles.label}>{label}</Text>
        <Text style={rowStyles.value}>{value}</Text>
      </View>
      <Text style={rowStyles.edit}>Edit</Text>
    </View>
  );
}

export default function ReviewEnrollmentScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const [authorized, setAuthorized] = useState(false);

  return (
    <LinearGradient
      colors={darkGradient.colors}
      locations={darkGradient.locations}
      style={styles.container}
    >
      <View style={[styles.header, { paddingTop: topPad + space.lg }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="chevron-left" size={24} color={Colors.textInverse as string} />
        </Pressable>
        <View style={styles.progressWrap}>
          <StepProgress current={4} total={5} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Review your Accidental Insurance enrollment</Text>
        <Text style={styles.subheading}>Review your answers carefully before submitting.</Text>

        <Text style={styles.sectionTitle}>Your plan</Text>
        <View style={styles.card}>
          {PLAN_ROWS.map((r, i) => (
            <InfoRow key={r.label} label={r.label} value={r.value} last={i === PLAN_ROWS.length - 1} />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Your answers</Text>
        <View style={styles.card}>
          {ANSWER_ROWS.map((r, i) => (
            <InfoRow key={r.label} label={r.label} value={r.value} last={i === ANSWER_ROWS.length - 1} />
          ))}
        </View>

        <Pressable style={styles.checkboxRow} onPress={() => setAuthorized(!authorized)}>
          <View style={[styles.checkbox, authorized && styles.checkboxChecked]}>
            {authorized && <Feather name="check" size={14} color="#FFFFFF" />}
          </View>
          <Text style={styles.checkboxText}>
            I authorize payroll deductions for this voluntary benefit and have read the plan terms.
          </Text>
        </Pressable>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable
          style={({ pressed }) => [styles.submitBtn, !authorized && styles.submitBtnDisabled, pressed && styles.btnPressed]}
          onPress={() => { if (authorized) router.push('/enrolled-confirm'); }}
          disabled={!authorized}
        >
          <Text style={[styles.submitBtnText, !authorized && styles.submitBtnTextDisabled]}>Submit enrollment</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space['3xl'],
    gap: space['2xl'],
    paddingBottom: space['2xl'],
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  progressWrap: { flex: 1, paddingRight: 40 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  heading: {
    fontFamily: fontFamily.display,
    fontSize: 32,
    lineHeight: 38,
    color: Colors.textInverse as string,
    marginBottom: space.lg,
  },
  subheading: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.alpha.white55,
    marginBottom: space['3xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textInverse as string,
    marginBottom: space['2xl'],
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: space['3xl'],
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    marginBottom: space['3xl'],
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.green[500],
    borderColor: Colors.green[500],
  },
  checkboxText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.alpha.white55,
    flex: 1,
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['3xl'] },
  submitBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.15)' },
  submitBtnText: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.surfaceInverse as string },
  submitBtnTextDisabled: { color: Colors.alpha.white55 },
  btnPressed: { opacity: 0.8 },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});

const stepStyles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 4, borderRadius: 2 },
  segmentFilled: { backgroundColor: Colors.green[400] },
  segmentEmpty: { backgroundColor: 'rgba(255,255,255,0.15)' },
});

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  content: { flex: 1, gap: space.xs },
  label: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.alpha.white55 },
  value: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: Colors.textInverse as string },
  edit: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.alpha.white55 },
});
