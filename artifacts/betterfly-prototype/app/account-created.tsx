import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile } from '@/data/mock_data';

export default function AccountCreatedScreen() {
  const [agreed, setAgreed] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space['5xl'] }]}>
      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {userProfile.firstName[0]}{userProfile.lastName[0]}
            </Text>
          </View>
          <Text style={styles.title}>Welcome, {userProfile.firstName}!</Text>
          <Text style={styles.subtitle}>
            Your account has been created. Before we continue, please review and accept the terms.
          </Text>
        </View>

        <View style={styles.termsCard}>
          <Pressable
            style={styles.checkRow}
            onPress={() => setAgreed(!agreed)}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed && <Feather name="check" size={14} color={Colors.iconInverse as string} />}
            </View>
            <Text style={styles.checkText}>
              I agree to the{' '}
              <Text style={styles.link}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={styles.link}>Privacy Policy</Text>
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Create Account"
          onPress={() => router.push('/health-intro')}
          disabled={!agreed}
          iconRight="arrow-right"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string, paddingHorizontal: space['4xl'] },
  body: { flex: 1, gap: space['5xl'] },
  top: { alignItems: 'center', gap: space['2xl'] },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.green[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.md,
  },
  avatarText: { fontFamily: fontFamily.bold, fontSize: 28, color: Colors.green[700] },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary, textAlign: 'center', maxWidth: 300 },
  termsCard: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.base,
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
  checkText: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textDefault },
  link: { color: Colors.teal[800], fontFamily: fontFamily.medium },
  footer: { paddingBottom: space['5xl'] },
});
