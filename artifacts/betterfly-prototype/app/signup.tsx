import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Input } from '@/components/ds/Input';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  const handleContinue = () => {
    if (!email.includes('@')) {
      setError('Please enter a valid company email');
      return;
    }
    setError('');
    router.push('/verify');
  };

  return (
    <View style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}><ProgressBar progress={0.17} /></View>
      <View style={styles.body}>
        <View style={styles.top}>
          <Text style={styles.title}>Enter your company email</Text>
          <Text style={styles.subtitle}>
            We'll use this to verify your identity and connect you with your employer's benefits.
          </Text>
          <View style={{ height: space['2xl'] }} />
          <Input
            label="Company Email"
            placeholder="you@company.com"
            icon="mail"
            value={email}
            onChangeText={(t) => { setEmail(t); setError(''); }}
            error={error}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
        </View>
        <View style={styles.bottom}>
          <Button title="Continue" onPress={handleContinue} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'] },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
  top: { gap: space['2xl'], paddingTop: space['5xl'] },
  bottom: {},
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary },
});
