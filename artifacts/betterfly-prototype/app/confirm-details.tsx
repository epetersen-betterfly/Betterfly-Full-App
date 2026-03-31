import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile } from '@/data/mock_data';

type FieldRowProps = {
  label: string;
  value: string;
  editing: boolean;
  onChangeText?: (t: string) => void;
};

function FieldRow({ label, value, editing, onChangeText }: FieldRowProps) {
  return (
    <View style={fieldStyles.row}>
      <Text style={fieldStyles.label}>{label}</Text>
      {editing ? (
        <TextInput
          style={fieldStyles.input}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={Colors.neutral[500]}
        />
      ) : (
        <Text style={fieldStyles.value}>{value}</Text>
      )}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  row: { gap: space.xs },
  label: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary as string, textTransform: 'uppercase', letterSpacing: 0.5 },
  value: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textDefault as string },
  input: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.textDefault as string,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[300],
    paddingVertical: space.xs,
  },
});

export default function ConfirmDetailsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState(userProfile.firstName);
  const [lastName, setLastName] = useState(userProfile.lastName);
  const [email] = useState(userProfile.email);
  const [company] = useState(userProfile.company);

  return (
    <View style={styles.container}>
      <Header title="Confirm Details" />
      <View style={styles.progressArea}><ProgressBar progress={0.5} /></View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Confirm your personal details</Text>
          <Text style={styles.subtitle}>
            We pulled this info from your employer's records. Please make sure everything looks correct.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            <Pressable onPress={() => setEditing(!editing)}>
              <Text style={styles.editLink}>{editing ? 'Done' : 'Edit'}</Text>
            </Pressable>
          </View>

          <View style={styles.fields}>
            <FieldRow label="First Name" value={firstName} editing={editing} onChangeText={setFirstName} />
            <FieldRow label="Last Name" value={lastName} editing={editing} onChangeText={setLastName} />
            <FieldRow label="Email" value={email} editing={false} />
            <FieldRow label="Company" value={company} editing={false} />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button
          title="Confirm & Continue"
          onPress={() => router.push('/confirm-dob')}
          iconRight="arrow-right"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 120 },
  top: { gap: space['2xl'], marginBottom: space['5xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string },
  card: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['3xl'],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  editLink: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.teal[800] },
  fields: { gap: space['3xl'] },
  footer: { paddingHorizontal: space['4xl'] },
});
