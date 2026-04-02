import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

const ADD_ON_MAP: Record<string, { title: string; desc: string }> = {
  life: {
    title: 'Accident Insurance',
    desc: 'Covers unexpected injuries — hospital visits, broken bones, that kind of thing.',
  },
  add: {
    title: 'Critical Illness & Cancer Coverage',
    desc: 'A lump sum if you\'re ever diagnosed with something serious.',
  },
  dental: {
    title: 'Dental and Vision',
    desc: 'Routine checkups, cleanings, eye exams, and glasses or contacts.',
  },
};

export default function AddonConfirmScreen() {
  const { selected } = useLocalSearchParams<{ selected: string }>();
  const selectedIds = selected ? selected.split(',') : [];
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="insurance-addons" />
      </View>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Feather name="check" size={40} color={Colors.green[400] as string} />
        </View>

        <Text style={styles.title}>Great choice!</Text>
        <Text style={styles.subtitle}>
          Your are interested in additional coverage. We'll follow-up in a few days to help you with enrollment.
        </Text>

        <View style={styles.selectionsList}>
          {selectedIds.map((id) => {
            const addon = ADD_ON_MAP[id];
            if (!addon) return null;
            return (
              <View key={id} style={styles.selectionCard}>
                <View style={styles.selectionHeader}>
                  <View style={styles.checkBadge}>
                    <Feather name="check" size={14} color="#FFFFFF" />
                  </View>
                  <Text style={styles.selectionTitle}>{addon.title}</Text>
                </View>
                <Text style={styles.selectionDesc}>{addon.desc}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.infoCard}>
          <Feather name="info" size={18} color={Colors.neutral[400] as string} />
          <Text style={styles.infoText}>
            No commitment yet. We will follow-up in a few days to review and finalize your additional coverage.
          </Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/prevention-info')}>
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  content: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
    gap: space['2xl'],
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(25, 245, 120, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(25, 245, 120, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 50,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 300,
  },
  selectionsList: {
    width: '100%',
    gap: space.lg,
    marginTop: space.lg,
  },
  selectionCard: {
    backgroundColor: 'rgba(4,41,20,0.8)',
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.green[500],
    padding: space['3xl'],
    gap: space.lg,
  },
  selectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
  },
  checkBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.green[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectionTitle: {
    flex: 1,
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[400],
  },
  selectionDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: space['3xl'],
    marginTop: space.md,
  },
  infoText: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  footer: {
    paddingHorizontal: space['4xl'],
  },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
