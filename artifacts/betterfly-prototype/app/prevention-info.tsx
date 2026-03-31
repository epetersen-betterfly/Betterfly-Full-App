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
import { space } from '@/constants/spacing';

export default function PreventionInfoScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const features = [
    { icon: 'heart' as const, title: 'Preventive Health', desc: 'Regular screenings and check-ups to catch issues early' },
    { icon: 'trending-up' as const, title: 'Wellness Rewards', desc: 'Earn BetterFlies by completing healthy activities' },
    { icon: 'shield' as const, title: 'Coverage Growth', desc: 'Your healthy habits can increase your insurance coverage' },
  ];

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.66} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <LinearGradient
            colors={[Colors.teal[100], Colors.green[100]]}
            style={styles.iconBg}
          >
            <Feather name="heart" size={32} color={Colors.green[700]} />
          </LinearGradient>
          <Text style={styles.title}>Prevention is Key</Text>
          <Text style={styles.subtitle}>
            Betterfly rewards you for taking care of your health. The healthier you are, the more your benefits grow.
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

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Continue" onPress={() => router.push('/daily-habits-info')} />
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
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 320 },
  features: { gap: space['3xl'] },
  featureRow: { flexDirection: 'row', gap: space['2xl'] },
  featureIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50] as string, alignItems: 'center', justifyContent: 'center' },
  featureText: { flex: 1, gap: space.xs },
  featureTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  featureDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary as string },
  footer: { paddingHorizontal: space['4xl'] },
});
