import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function ProtectionInfoScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const features = [
    { icon: 'shield' as const, title: 'Life Insurance', desc: 'Employer-provided coverage included with your benefits package' },
    { icon: 'umbrella' as const, title: 'AD&D Coverage', desc: 'Accidental death & dismemberment protection at no cost to you' },
    { icon: 'plus-circle' as const, title: 'Voluntary Add-ons', desc: 'Optional coverage you can purchase to increase your protection' },
  ];

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.32} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.illustrationContainer}>
            <Image
              source={require('@/assets/images/butterflies-overlay.png')}
              style={styles.butterfliesOverlay}
              resizeMode="contain"
            />
            <Image
              source={require('@/assets/images/protection-shield.png')}
              style={styles.shieldImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>Your Protection Plan</Text>
          <Text style={styles.subtitle}>
            Your employer provides insurance coverage as part of your benefits. Let's review what's included and explore options to increase your protection.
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
        <Button title="Review My Coverage" onPress={() => router.push('/review-insurance')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space['3xl'] },
  body: { flex: 1, gap: space['5xl'], paddingHorizontal: space['4xl'] },
  top: { alignItems: 'center', gap: space.lg },
  illustrationContainer: { width: 333, height: 333, alignItems: 'center', justifyContent: 'center', marginBottom: -space['3xl'] },
  butterfliesOverlay: { position: 'absolute', width: 333, height: 333 },
  shieldImage: { width: 333, height: 333 },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 320 },
  features: { gap: space['3xl'] },
  featureRow: { flexDirection: 'row', gap: space['2xl'] },
  featureIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50] as string, alignItems: 'center', justifyContent: 'center' },
  featureText: { flex: 1, gap: space.xs },
  featureTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  featureDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary as string },
  footer: { paddingHorizontal: space['4xl'], gap: space.md },
});
