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

const addOnOptions = [
  {
    id: 'life',
    icon: 'shield' as const,
    title: 'Supplemental Life Insurance',
    desc: 'Increase your life insurance coverage beyond what your employer provides.',
    current: '$75,000',
    available: 'Up to $500,000',
  },
  {
    id: 'add',
    icon: 'alert-triangle' as const,
    title: 'Supplemental AD&D',
    desc: 'Additional accidental death & dismemberment coverage.',
    current: '$75,000',
    available: 'Up to $500,000',
  },
  {
    id: 'critical',
    icon: 'activity' as const,
    title: 'Critical Illness',
    desc: 'Lump-sum payment upon diagnosis of a covered critical illness.',
    current: 'Not enrolled',
    available: 'Up to $30,000',
  },
];

export default function InsuranceAddonsScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (selected.length > 0) {
      router.push('/select-premium');
    } else {
      router.push('/add-dependents');
    }
  };

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.20} height={4} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Insurance add-on options</Text>
          <Text style={styles.subtitle}>
            Want to increase your coverage? Select any add-ons you're interested in.
          </Text>
        </View>

        <View style={styles.cardList}>
          {addOnOptions.map((opt) => {
            const isSelected = selected.includes(opt.id);
            return (
              <Pressable
                key={opt.id}
                style={[styles.card, isSelected && styles.cardSelected]}
                onPress={() => toggle(opt.id)}
              >
                <View style={styles.cardTop}>
                  <View style={styles.cardIconRow}>
                    <View style={[styles.cardIcon, isSelected && styles.cardIconSelected]}>
                      <Feather name={opt.icon} size={20} color={isSelected ? Colors.green[700] : Colors.green[600]} />
                    </View>
                    <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </View>
                  <Text style={styles.cardTitle}>{opt.title}</Text>
                  <Text style={styles.cardDesc}>{opt.desc}</Text>
                </View>
                <View style={styles.cardMeta}>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaLabel}>Current</Text>
                    <Text style={styles.metaValue}>{opt.current}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaLabel}>Available</Text>
                    <Text style={[styles.metaValue, { color: Colors.green[600] as string }]}>{opt.available}</Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button
          title={selected.length > 0 ? 'Select Coverage' : 'Skip for now'}
          onPress={handleNext}
         
          variant={selected.length > 0 ? 'primary' : 'ghost'}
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
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string },
  cardList: { gap: space['2xl'] },
  card: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelected: {
    borderColor: Colors.green[600],
    backgroundColor: Colors.green[50],
  },
  cardTop: { gap: space.md },
  cardIconRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.md },
  cardIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50] as string, alignItems: 'center', justifyContent: 'center' },
  cardIconSelected: { backgroundColor: Colors.green[100] },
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
  cardTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  cardDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary as string },
  cardMeta: {
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
    paddingTop: space['2xl'],
    gap: space.md,
  },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary as string },
  metaValue: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.textDefault as string },
  footer: { paddingHorizontal: space['4xl'] },
});
