import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function HealthConnectScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#032015', '#084a2e', '#0a5c3a', '#07493a', '#084a35', '#053622']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="health-connect" />
      </View>

      <View style={styles.heroArea}>
        <View style={styles.iconsRow}>
          <Image
            source={require('@/assets/images/apple-health-icon.png')}
            style={styles.appIcon}
            resizeMode="cover"
          />
          <Image
            source={require('@/assets/images/btf-icon.png')}
            style={styles.appIconBetterfly}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.title}>Remember those rewards we mentioned?</Text>
        <Text style={styles.subtitle}>
          This is how they work. Connect your wearable or health app and Betterfly does the rest — automatically tracking your steps, workouts, and daily activity in the background. Betterfly starts turning your healthy habits into Betterflies — points that transform into real rewards and better coverage.{'\n\n'}Sync today and earn:{'\n'}+100 Betterflies{'\n'}$100 no cost insurance{'\n'}A donation to a cause you care about
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable onPress={() => router.push('/notifications-permission')}>
          <Text style={styles.skipText}>Not right now</Text>
        </Pressable>
        <Button title="Sync" onPress={() => router.push('/wearables-sync')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: {
    paddingHorizontal: space['4xl'],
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
    width: 64,
    height: 64,
    borderRadius: 16,
  },
  appIconBetterfly: {
    width: 64,
    height: 64,
    borderRadius: 16,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 50,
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
