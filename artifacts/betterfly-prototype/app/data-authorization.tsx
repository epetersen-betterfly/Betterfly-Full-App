import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function DataAuthorizationScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const handleAuthorize = () => {
    router.push('/ai-personalization');
  };

  const handleDecline = () => {
    router.push('/health-intro');
  };

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.84} height={4} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.iconRow}>
          <View style={styles.iconBg}>
            <Feather name="shield" size={28} color={Colors.teal[800]} />
          </View>
        </View>

        <Text style={styles.title}>Data Collection Authorization</Text>
        <Text style={styles.subtitle}>
          To provide personalized benefits and AI-powered health insights, we need your authorization to collect and process your health data.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>What we'll use your data for:</Text>
          {[
            'Personalized benefit recommendations',
            'AI-powered wellness insights',
            'Custom health goal suggestions',
            'Tailored insurance plan matching',
          ].map((item, i) => (
            <View key={i} style={styles.bulletRow}>
              <Feather name="check" size={16} color={Colors.green[600]} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.protectionCard}>
          <Feather name="lock" size={16} color={Colors.green[600]} />
          <Text style={styles.protectionText}>
            Your data is protected under HIPAA regulations and encrypted with bank-level security. We never sell your personal information.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Authorize Data Collection" onPress={handleAuthorize} iconRight="check" />
        <Button title="No thanks" onPress={handleDecline} variant="ghost" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space.lg },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 160 },
  iconRow: { alignItems: 'center', marginBottom: space['3xl'] },
  iconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.teal[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fontFamily.bold, fontSize: 24, lineHeight: 32, color: Colors.textDefault as string, textAlign: 'center', marginBottom: space['2xl'] },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', marginBottom: space['4xl'] },
  infoCard: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
  },
  cardTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  bulletRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  bulletText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textSecondary as string },
  protectionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    backgroundColor: Colors.green[50],
    borderRadius: radius.base,
    padding: space['2xl'],
    marginTop: space['3xl'],
  },
  protectionText: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.green[800] },
  footer: { paddingHorizontal: space['4xl'], gap: space.md },
});
