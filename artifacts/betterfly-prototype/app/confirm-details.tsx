import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile } from '@/data/mock_data';

import ProgressBar from '@/components/ProgressBar';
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
          placeholderTextColor={Colors.neutral[500] as string}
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
    borderBottomColor: Colors.green[500],
    paddingVertical: space.xs,
  },
});

export default function ConfirmDetailsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState(userProfile.firstName);
  const [lastName, setLastName] = useState(userProfile.lastName);
  const [email] = useState(userProfile.email);
  const [company] = useState(userProfile.company);
  const [dob, setDob] = useState('04 / 15 / 1990');
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="confirm-details" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.speechRow}>
          <View style={styles.buddyCircle}>
            <Image
              source={require('@/assets/images/buddy-nav.png')}
              resizeMode="cover"
              style={styles.buddyImg}
            />
          </View>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>Let's get the boring stuff out of the way</Text>
          </View>
        </View>

        <Text style={styles.title}>Look familiar?</Text>
        <Text style={styles.subtitle}>
          We pulled this from your employer's records. If something's off, just hit Edit.
        </Text>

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
            <FieldRow label="Date of Birth" value={dob} editing={editing} onChangeText={setDob} />
            <FieldRow label="Email" value={email} editing={false} />
            <FieldRow label="Company" value={company} editing={false} />
          </View>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => router.push('/review-insurance')}
        >
          <Text style={styles.buttonText}>Confirm and Continue</Text>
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
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['4xl'],
  },
  buddyCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 52, height: 52 },
  speechBubble: {
    flex: 1,
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[200],
  },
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
    marginBottom: space['5xl'],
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
  editLink: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.green[400],
  },
  fields: { gap: space.sm },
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
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
