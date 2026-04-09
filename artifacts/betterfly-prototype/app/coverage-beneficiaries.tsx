import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradientAlt } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

interface Beneficiary {
  id: number;
  name: string;
  relationship: string;
  percentage: string;
}

type FieldRowProps = {
  label: string;
  value: string;
  editing: boolean;
  onChangeText?: (t: string) => void;
  keyboardType?: 'default' | 'numeric';
};

function FieldRow({ label, value, editing, onChangeText, keyboardType = 'default' }: FieldRowProps) {
  return (
    <View style={fieldStyles.row}>
      <Text style={fieldStyles.label}>{label}</Text>
      {editing ? (
        <TextInput
          style={fieldStyles.input}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={Colors.neutral[500] as string}
          keyboardType={keyboardType}
        />
      ) : (
        <Text style={fieldStyles.value}>{value}</Text>
      )}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  row: { gap: space.xs },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.textInverse as string,
    borderBottomWidth: 1,
    borderBottomColor: Colors.alpha.white12,
    paddingBottom: space.lg,
  },
  input: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.textInverse as string,
    borderBottomWidth: 1,
    borderBottomColor: Colors.green[400],
    paddingBottom: space.lg,
  },
});

export default function CoverageBeneficiariesScreen() {
  const { amount } = useLocalSearchParams<{ amount: string }>();
  const coverageAmount = Number(amount) || 100000;
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    { id: 1, name: 'Hugo Johnson', relationship: 'Spouse', percentage: '60' },
    { id: 2, name: 'Emma Johnson', relationship: 'Child', percentage: '40' },
  ]);

  const [editingId, setEditingId] = useState<number | null>(null);

  const updateBeneficiary = (id: number, field: keyof Beneficiary, value: string) => {
    setBeneficiaries((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  const addBeneficiary = () => {
    const newId = Math.max(...beneficiaries.map((b) => b.id)) + 1;
    setBeneficiaries((prev) => [...prev, { id: newId, name: '', relationship: '', percentage: '' }]);
    setEditingId(newId);
  };

  const removeBeneficiary = (id: number) => {
    if (beneficiaries.length <= 1) return;
    setBeneficiaries((prev) => prev.filter((b) => b.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const totalPercent = beneficiaries.reduce((sum, b) => sum + (Number(b.percentage) || 0), 0);

  function formatCurrency(val: number) {
    return `$${(val / 1000).toLocaleString()}k`;
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradientAlt.colors}
        locations={darkGradientAlt.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-beneficiaries" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Who's protected?</Text>
        <Text style={styles.subtitle}>
          Add the people you'd like to protect with your {formatCurrency(coverageAmount)} coverage and set how it's split.
        </Text>

        {beneficiaries.map((b, idx) => {
          const isEditing = editingId === b.id;
          return (
            <View key={b.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Beneficiary {idx + 1}</Text>
                <View style={styles.cardActions}>
                  {beneficiaries.length > 1 && (
                    <Pressable onPress={() => removeBeneficiary(b.id)} hitSlop={8}>
                      <Text style={styles.removeLink}>Remove</Text>
                    </Pressable>
                  )}
                  <Pressable onPress={() => setEditingId(isEditing ? null : b.id)}>
                    <Text style={styles.editLink}>{isEditing ? 'Done' : 'Edit'}</Text>
                  </Pressable>
                </View>
              </View>

              <View style={styles.fields}>
                <FieldRow
                  label="Full Name"
                  value={b.name}
                  editing={isEditing}
                  onChangeText={(v) => updateBeneficiary(b.id, 'name', v)}
                />
                <FieldRow
                  label="Relationship"
                  value={b.relationship}
                  editing={isEditing}
                  onChangeText={(v) => updateBeneficiary(b.id, 'relationship', v)}
                />
                <FieldRow
                  label="Allocation (%)"
                  value={b.percentage}
                  editing={isEditing}
                  onChangeText={(v) => updateBeneficiary(b.id, 'percentage', v)}
                  keyboardType="numeric"
                />
              </View>
            </View>
          );
        })}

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
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'], paddingBottom: 140 },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    gap: space['3xl'],
    marginBottom: space['2xl'],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  editLink: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.green[400],
  },
  removeLink: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
  },
  fields: { gap: space['2xl'] },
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
    backgroundColor: Colors.alpha.white8,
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
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
});
