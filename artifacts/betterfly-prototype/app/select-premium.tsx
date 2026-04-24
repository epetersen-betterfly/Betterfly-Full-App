import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const coverageTiers = [
  { id: '1x', multiplier: '1x Salary', coverage: '$75,000', premium: '$0/mo', tag: 'Included' },
  { id: '2x', multiplier: '2x Salary', coverage: '$150,000', premium: '$12.50/mo', tag: null },
  { id: '3x', multiplier: '3x Salary', coverage: '$225,000', premium: '$24.50/mo', tag: 'Popular' },
  { id: '4x', multiplier: '4x Salary', coverage: '$300,000', premium: '$38.00/mo', tag: null },
  { id: '5x', multiplier: '5x Salary', coverage: '$375,000', premium: '$52.00/mo', tag: null },
];

export default function SelectPremiumScreen() {
  const [selectedTier, setSelectedTier] = useState('1x');
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const selected = coverageTiers.find((t) => t.id === selectedTier);

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.50} height={4} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Select your coverage level</Text>
          <Text style={styles.subtitle}>
            Choose how much life insurance coverage you'd like. Higher coverage means a small monthly premium.
          </Text>
        </View>

        <View style={styles.tierList}>
          {coverageTiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <Pressable
                key={tier.id}
                style={[styles.tierCard, isSelected && styles.tierCardSelected]}
                onPress={() => setSelectedTier(tier.id)}
              >
                <View style={styles.tierLeft}>
                  <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                  <View style={styles.tierInfo}>
                    <View style={styles.tierTitleRow}>
                      <Text style={[styles.tierMultiplier, isSelected && styles.tierMultiplierSelected]}>{tier.multiplier}</Text>
                      {tier.tag && (
                        <View style={[styles.tag, tier.tag === 'Included' ? styles.tagIncluded : styles.tagPopular]}>
                          <Text style={[styles.tagText, tier.tag === 'Included' ? styles.tagTextIncluded : styles.tagTextPopular]}>{tier.tag}</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.tierCoverage}>{tier.coverage} coverage</Text>
                  </View>
                </View>
                <Text style={[styles.tierPremium, isSelected && styles.tierPremiumSelected]}>{tier.premium}</Text>
              </Pressable>
            );
          })}
        </View>

        {selected && selected.id !== '1x' && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Your selection</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Coverage</Text>
              <Text style={styles.summaryValue}>{selected.coverage}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Monthly premium</Text>
              <Text style={styles.summaryValue}>{selected.premium}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button
          title="Confirm Selection"
          onPress={() => router.push('/prevention-info')}
         
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space.lg },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 120 },
  top: { gap: space['2xl'], marginBottom: space['4xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault as string },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string },
  tierList: { gap: space.lg },
  tierCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    borderWidth: 2,
    borderColor: 'transparent',
  },
  tierCardSelected: {
    borderColor: Colors.green[600],
    backgroundColor: Colors.green[50],
  },
  tierLeft: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'], flex: 1 },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.neutral[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: { borderColor: Colors.green[600] },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.green[600] },
  tierInfo: { gap: space.xs },
  tierTitleRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  tierMultiplier: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  tierMultiplierSelected: { color: Colors.green[800] },
  tierCoverage: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: Colors.textSecondary as string },
  tag: { paddingHorizontal: space.md, paddingVertical: space['2xs'], borderRadius: 10 },
  tagIncluded: { backgroundColor: Colors.green[100] },
  tagPopular: { backgroundColor: Colors.teal[100] },
  tagText: { fontFamily: fontFamily.medium, fontSize: fontSize['2xs'], textTransform: 'uppercase', letterSpacing: 0.5 },
  tagTextIncluded: { color: Colors.green[700] },
  tagTextPopular: { color: Colors.teal[800] },
  tierPremium: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.textDefault as string },
  tierPremiumSelected: { color: Colors.green[700] },
  summaryCard: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.lg,
    marginTop: space['3xl'],
  },
  summaryTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.textSecondary as string, textTransform: 'uppercase', letterSpacing: 0.5 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.base, color: Colors.textSecondary as string },
  summaryValue: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'] },
});
