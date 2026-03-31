import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function HealthConnectScreen() {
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
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>
      </View>

      <View style={styles.heroArea}>
        <View style={styles.iconsRow}>
          <View style={styles.appIcon}>
            <Feather name="heart" size={28} color="#FF2D55" />
          </View>
          <View style={styles.appIconBetterfly}>
            <Text style={styles.bfLogo}>B</Text>
          </View>
        </View>

        <Text style={styles.title}>Connect to{'\n'}Apple Health</Text>
        <Text style={styles.subtitle}>
          Betterfly works best when it understands how you move, sleep, and recover. Turn your daily activity into progress, rewards, and personalized goals.
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable onPress={() => router.push('/protection-info')}>
          <Text style={styles.skipText}>Not right now</Text>
        </Pressable>
        <Button title="Continue" onPress={() => router.push('/protection-info')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: {
    paddingHorizontal: space['4xl'],
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.lime[400],
  },
  heroArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  iconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginBottom: space.lg,
  },
  appIcon: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appIconBetterfly: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: Colors.green[700],
    alignItems: 'center',
    justifyContent: 'center',
  },
  bfLogo: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    color: '#FFFFFF',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 36,
    lineHeight: 42,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[400],
    textAlign: 'center',
    paddingHorizontal: space.lg,
  },
  footer: {
    paddingHorizontal: space['4xl'],
    gap: space.lg,
    alignItems: 'center',
  },
  skipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
    textAlign: 'center',
    paddingVertical: space.md,
  },
});
