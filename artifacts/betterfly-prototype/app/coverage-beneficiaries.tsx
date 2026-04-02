import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

interface Beneficiary {
  id: number;
  name: string;
  relationship: string;
  percentage: string;
}

export default function CoverageBeneficiariesScreen() {
  const { amount } = useLocalSearchParams<{ amount: string }>();
  const coverageAmount = Number(amount) || 100000;
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    { id: 1, name: 'Sarah Johnson', relationship: 'Spouse', percentage: '60' },
    { id: 2, name: 'Emma Johnson', relationship: 'Child', percentage: '40' },
  ]);

  const updateBeneficiary = (id: number, field: keyof Beneficiary, value: string) => {
    setBeneficiaries((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  const addBeneficiary = () => {
    const newId = Math.max(...beneficiaries.map((b) => b.id)) + 1;
    setBeneficiaries((prev) => [...prev, { id: newId, name: '', relationship: '', percentage: '' }]);
  };

  const removeBeneficiary = (id: number) => {
    if (beneficiaries.length <= 1) return;
    setBeneficiaries((prev) => prev.filter((b) => b.id !== id));
  };

  const totalPercent = beneficiaries.reduce((sum, b) => sum + (Number(b.percentage) || 0), 0);

  function formatCurrency(val: number) {
    return `$${(val / 1000).toLocaleString()}k`;
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-amount" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Who's protected?</Text>
        <Text style={styles.subtitle}>
          Add the people you'd like to protect with your {formatCurrency(coverageAmount)} coverage and set how it's split.
        </Text>

        {beneficiaries.map((b, idx) => (
          <View key={b.id} style={styles.card}>
            <View style={styles.cardTitleRow}>
              <Text style={styles.cardLabel}>Beneficiary {idx + 1}</Text>
              {beneficiaries.length > 1 && (
                <Pressable onPress={() => removeBeneficiary(b.id)} hitSlop={8}>
                  <Feather name="x" size={18} color={Colors.neutral[400] as string} />
                </Pressable>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Sarah Johnson"
                placeholderTextColor={Colors.neutral[500] as string}
                value={b.name}
                onChangeText={(v) => updateBeneficiary(b.id, 'name', v)}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Relationship</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Spouse, Child, Parent"
                placeholderTextColor={Colors.neutral[500] as string}
                value={b.relationship}
                onChangeText={(v) => updateBeneficiary(b.id, 'relationship', v)}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Allocation (%)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 50"
                placeholderTextColor={Colors.neutral[500] as string}
                value={b.percentage}
                onChangeText={(v) => updateBeneficiary(b.id, 'percentage', v)}
                keyboardType="numeric"
              />
            </View>
          </View>
        ))}

        <Pressable style={styles.addButton} onPress={addBeneficiary}>
          <Feather name="plus-circle" size={20} color={Colors.green[400] as string} />
          <Text style={styles.addButtonText}>Add another beneficiary</Text>
        </Pressable>

        <View style={styles.allocationBar}>
          <View style={styles.allocationRow}>
            <Text style={styles.allocationLabel}>Total allocation</Text>
            <Text style={[styles.allocationValue, totalPercent !== 100 && styles.allocationWarning]}>
              {totalPercent}%
            </Text>
          </View>
          {totalPercent !== 100 && (
            <Text style={styles.allocationHint}>Allocation must equal 100%</Text>
          )}
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, totalPercent !== 100 && styles.buttonDisabled]}
          onPress={() => totalPercent === 100 && router.push('/insurance-addons')}
        >
          <Text style={[styles.buttonText, totalPercent !== 100 && styles.buttonTextDisabled]}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 140 },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
    gap: space['3xl'],
    marginBottom: space['2xl'],
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: '#FFFFFF',
  },
  fieldGroup: { gap: space.md },
  fieldLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  input: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: '#FFFFFF',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.lg,
    paddingVertical: space['2xl'],
    marginBottom: space['2xl'],
  },
  addButtonText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.green[400],
  },
  allocationBar: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.md,
  },
  allocationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  allocationLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
  allocationValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.green[400],
  },
  allocationWarning: {
    color: Colors.amber[400],
  },
  allocationHint: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.amber[400],
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
});
