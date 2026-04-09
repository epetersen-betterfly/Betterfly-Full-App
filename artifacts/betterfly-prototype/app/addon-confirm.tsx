import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradientAlt } from '@/constants/colors';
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
        colors={darkGradientAlt.colors}
        locations={darkGradientAlt.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="addon-confirm" />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Great choice!</Text>
        <Text style={styles.subtitle}>
          You can complete additional coverage enrollment after we finish setting up your account
        </Text>

        <View style={styles.selectionsList}>
          {selectedIds.map((id) => {
            const addon = ADD_ON_MAP[id];
            if (!addon) return null;
            return (
              <View key={id} style={styles.selectionCard}>
                <View style={styles.selectionHeader}>
                  <View style={styles.checkBadge}>
                    <Feather name="check" size={14} color={Colors.textInverse as string} />
                  </View>
                  <Text style={styles.selectionTitle}>{addon.title}</Text>
                </View>
                <Text style={styles.selectionDesc}>{addon.desc}</Text>
              </View>
            );
          })}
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
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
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
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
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
    backgroundColor: Colors.surfaceDarkAlt as string,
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
    borderRadius: radius.md,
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
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white12,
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
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
