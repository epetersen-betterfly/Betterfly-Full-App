import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ds/Button';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { coverageLevels } from '@/data/mock_data';

export default function EnrollmentCoverageScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <Header title="Enrollment" />
      <View style={styles.progressArea}>
        <ProgressBar progress={0.2} variant="accent" />
        <Text style={styles.stepText}>Step 1 of 5 · Coverage Selection</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.content}>
          <Text style={styles.title}>Select your coverage level</Text>
          <Text style={styles.subtitle}>Choose who you'd like to cover under this plan</Text>
          <View style={styles.options}>
            {coverageLevels.map((level) => {
              const isSelected = selected === level.id;
              return (
                <Pressable
                  key={level.id}
                  onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelected(level.id); }}
                  style={[styles.option, isSelected && styles.optionSelected]}
                >
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                  <View style={styles.optionInfo}>
                    <Text style={[styles.optionLabel, isSelected && { color: Colors.green[800] }]}>{level.label}</Text>
                    <Text style={styles.optionPrice}>{level.premium}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Button title="Next" onPress={() => router.push('/enrollment-dependents')} disabled={!selected} iconRight="arrow-right" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md, gap: space.md },
  stepText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
  content: { paddingTop: space['4xl'], gap: space['2xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 22, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  options: { gap: space.lg },
  option: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'], padding: space['2xl'], borderRadius: radius.md, borderWidth: 1, borderColor: Colors.neutral[300] },
  optionSelected: { borderColor: Colors.green[600], backgroundColor: Colors.green[50] },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: Colors.neutral[400], alignItems: 'center', justifyContent: 'center' },
  radioSelected: { borderColor: Colors.green[600] },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.green[600] },
  optionInfo: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  optionLabel: { fontFamily: fontFamily.medium, fontSize: fontSize.base, color: Colors.textDefault },
  optionPrice: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.green[700] },
});
