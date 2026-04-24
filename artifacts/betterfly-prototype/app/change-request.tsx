import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Header } from '@/components/ds/Header';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function ChangeRequestScreen() {
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  if (submitted) {
    return (
      <View style={styles.container}>
        <Header title="Request Submitted" />
        <View style={styles.confirmBody}>
          <View style={styles.confirmCenter}>
            <View style={styles.checkCircle}>
              <Feather name="check-circle" size={48} color={Colors.emerald[600]} />
            </View>
            <Text style={styles.confirmTitle}>Request Submitted</Text>
            <Text style={styles.confirmSubtitle}>
              Your HR team has been notified and will review your insurance information. You can continue setting up your account in the meantime.
            </Text>
          </View>
          <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
            <Button title="Continue Setup" onPress={() => router.push('/insurance-addons')} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Report Issue" />
      <View style={styles.body}>
        <View style={styles.top}>
          <Text style={styles.title}>Submit a change request</Text>
          <Text style={styles.subtitle}>
            Describe what looks incorrect about your insurance information. Your HR team will review and update it.
          </Text>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>What needs to be corrected?</Text>
            <TextInput
              style={styles.textArea}
              value={description}
              onChangeText={setDescription}
              placeholder="e.g., My life insurance coverage should be $100,000 not $75,000"
              placeholderTextColor={Colors.neutral[400]}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </View>
        </View>

        <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
          <Button
            title="Submit Request"
            onPress={() => setSubmitted(true)}
            disabled={description.trim().length === 0}
            iconRight="send"
          />
          <Button title="Go Back" onPress={() => router.back()} variant="ghost" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'] },
  top: { gap: space['2xl'], paddingTop: space['4xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault as string },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string },
  inputCard: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.lg,
    marginTop: space['2xl'],
  },
  inputLabel: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.textDefault as string },
  textArea: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.textDefault as string,
    minHeight: 120,
    borderWidth: 1,
    borderColor: Colors.neutral[300],
    borderRadius: radius.base,
    padding: space['2xl'],
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: 0, gap: space.md },
  confirmBody: { flex: 1, justifyContent: 'space-between' },
  confirmCenter: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'], paddingHorizontal: space['4xl'] },
  checkCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.emerald[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  confirmTitle: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  confirmSubtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 300 },
});
