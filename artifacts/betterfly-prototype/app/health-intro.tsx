import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function HealthIntroScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  const features = [
    { icon: 'shield' as const, title: 'Personalized benefits', desc: 'Tailored recommendations based on your health profile' },
    { icon: 'lock' as const, title: 'HIPAA protected', desc: 'Your data is encrypted and compliant with federal regulations' },
    { icon: 'zap' as const, title: 'Quick & easy', desc: 'Just 7 simple questions, takes about 3 minutes' },
  ];

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.86} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <LinearGradient
            colors={[Colors.teal[100], Colors.green[100]]}
            style={styles.iconBg}
          >
            <Feather name="clipboard" size={32} color={Colors.green[700]} />
          </LinearGradient>
          <Text style={styles.step}>Step 3 of 4</Text>
          <Text style={styles.title}>Health Survey</Text>
          <Text style={styles.subtitle}>
            Answer a few questions so we can personalize your benefits and wellness recommendations.
          </Text>
        </View>

        <View style={styles.features}>
          {features.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Feather name={f.icon} size={20} color={Colors.green[600]} />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Button title="Start Survey" onPress={() => router.push('/health-questions')} />
        <Button title="Skip for now" onPress={() => router.push('/wearables-sync')} variant="ghost" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space['3xl'] },
  body: { flex: 1, gap: space['5xl'], paddingHorizontal: space['4xl'] },
  top: { alignItems: 'center', gap: space['2xl'] },
  iconBg: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: space.md },
  step: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.green[600] },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary, textAlign: 'center', maxWidth: 320 },
  features: { gap: space['3xl'] },
  featureRow: { flexDirection: 'row', gap: space['2xl'] },
  featureIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  featureText: { flex: 1, gap: space.xs },
  featureTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault },
  featureDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary },
  footer: { gap: space.md, paddingBottom: space['5xl'], paddingHorizontal: space['4xl'] },
});
