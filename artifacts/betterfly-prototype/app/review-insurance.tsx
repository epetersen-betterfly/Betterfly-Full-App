import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { userProfile } from '@/data/mock_data';

type CoverageRowProps = {
  icon: string;
  label: string;
  value: string;
  sublabel: string;
};

function CoverageRow({ icon, label, value, sublabel }: CoverageRowProps) {
  return (
    <View style={rowStyles.row}>
      <View style={rowStyles.iconCircle}>
        <Feather name={icon as any} size={20} color={Colors.green[600]} />
      </View>
      <View style={rowStyles.info}>
        <Text style={rowStyles.label}>{label}</Text>
        <Text style={rowStyles.sublabel}>{sublabel}</Text>
      </View>
      <Text style={rowStyles.value}>{value}</Text>
    </View>
  );
}

const rowStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'], paddingVertical: space.lg },
  iconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green[50] as string, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, gap: 2 },
  label: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault as string },
  sublabel: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: Colors.textSecondary as string },
  value: { fontFamily: fontFamily.bold, fontSize: fontSize.lg, color: Colors.textDefault as string },
});

export default function ReviewInsuranceScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const handleConfirm = () => {
    router.push('/insurance-addons');
  };

  const handleReport = () => {
    router.push('/change-request');
  };

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.12} height={4} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Review your insurance coverage</Text>
          <Text style={styles.subtitle}>
            Below is the coverage provided by {userProfile.company}. Please confirm it's correct.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Employer-Provided Coverage</Text>
          <CoverageRow icon="shield" label="Life Insurance" value="$75,000" sublabel="Group Term Life" />
          <View style={styles.divider} />
          <CoverageRow icon="alert-triangle" label="AD&D" value="$75,000" sublabel="Accidental Death & Dismemberment" />
        </View>

        <View style={styles.infoBox}>
          <Feather name="info" size={16} color={Colors.green[600]} />
          <Text style={styles.infoText}>
            These coverages are fully paid by your employer at no cost to you.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Looks correct" onPress={handleConfirm} />
        <Button title="Something's not right" onPress={handleReport} variant="ghost" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space.lg },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 160 },
  top: { gap: space['2xl'], marginBottom: space['5xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 56, lineHeight: 62, color: Colors.textDefault as string },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string },
  card: {
    backgroundColor: Colors.cream[50],
    borderRadius: radius.lg,
    padding: space['3xl'],
  },
  cardTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.textSecondary as string, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: space.lg },
  divider: { height: 1, backgroundColor: Colors.neutral[200] },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    backgroundColor: Colors.green[50],
    borderRadius: radius.base,
    padding: space['2xl'],
    marginTop: space['3xl'],
  },
  infoText: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.green[800] },
  footer: { paddingHorizontal: space['4xl'], gap: space.md },
});
