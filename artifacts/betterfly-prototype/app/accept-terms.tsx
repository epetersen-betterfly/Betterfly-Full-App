import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function AcceptTermsScreen() {
  const [agreed, setAgreed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const allAgreed = agreed && privacyAgreed;

  return (
    <View style={styles.container}>
      <Header title="Terms & Privacy" />
      <View style={styles.progressArea}><ProgressBar progress={1.0} /></View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Accept Terms</Text>
          <Text style={styles.subtitle}>
            Please review and accept the following to continue setting up your account.
          </Text>
        </View>

        <View style={styles.termsSection}>
          <Pressable style={styles.checkRow} onPress={() => setAgreed(!agreed)}>
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed && <Feather name="check" size={14} color={Colors.iconInverse as string} />}
            </View>
            <View style={styles.checkContent}>
              <Text style={styles.checkTitle}>Terms of Service</Text>
              <Text style={styles.checkText}>
                I agree to Betterfly's Terms of Service, including the use of my wellness data to personalize benefits and rewards.
              </Text>
            </View>
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.checkRow} onPress={() => setPrivacyAgreed(!privacyAgreed)}>
            <View style={[styles.checkbox, privacyAgreed && styles.checkboxChecked]}>
              {privacyAgreed && <Feather name="check" size={14} color={Colors.iconInverse as string} />}
            </View>
            <View style={styles.checkContent}>
              <Text style={styles.checkTitle}>Privacy Policy</Text>
              <Text style={styles.checkText}>
                I acknowledge and accept Betterfly's Privacy Policy and consent to the collection and processing of my personal data.
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button
          title="Accept & Continue"
          onPress={() => router.push('/enable-notifications')}
          disabled={!allAgreed}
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
  termsSection: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
  },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.lg },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.neutral[400],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.green[600],
    borderColor: Colors.green[600],
  },
  checkContent: { flex: 1, gap: space.md },
  checkTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  checkText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textSecondary as string },
  divider: { height: 1, backgroundColor: Colors.neutral[200], marginVertical: space['3xl'] },
  footer: { paddingHorizontal: space['4xl'] },
});
