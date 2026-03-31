import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function VerifyScreen() {
  const [verifying, setVerifying] = useState(true);
  const [verified, setVerified] = useState(false);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  useEffect(() => {
    const timer = setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}><ProgressBar progress={0.33} /></View>
      <View style={styles.body}>
        <View style={styles.center}>
          {verifying ? (
            <>
              <View style={styles.iconCircle}>
                <ActivityIndicator size="large" color={Colors.green[600]} />
              </View>
              <Text style={styles.title}>Verifying your identity</Text>
              <Text style={styles.subtitle}>
                We're confirming your email with your employer's records. This usually takes a few seconds.
              </Text>
            </>
          ) : verified ? (
            <>
              <View style={[styles.iconCircle, { backgroundColor: Colors.emerald[100] }]}>
                <Feather name="check-circle" size={48} color={Colors.emerald[600]} />
              </View>
              <Text style={styles.title}>Identity verified!</Text>
              <Text style={styles.subtitle}>
                We've confirmed you're part of Acme Corp. Let's set up your account.
              </Text>
            </>
          ) : (
            <>
              <View style={[styles.iconCircle, { backgroundColor: Colors.red[100] }]}>
                <Feather name="x-circle" size={48} color={Colors.red[500]} />
              </View>
              <Text style={styles.title}>Verification failed</Text>
              <Text style={styles.subtitle}>
                We couldn't verify your identity. Please check your email and try again.
              </Text>
            </>
          )}
        </View>
        {!verifying && (
          <Button
            title={verified ? 'Continue' : 'Try Again'}
            onPress={() => verified ? router.push('/confirm-details') : router.back()}
            iconRight={verified ? 'arrow-right' : undefined}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'] },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary, textAlign: 'center', maxWidth: 300 },
});
