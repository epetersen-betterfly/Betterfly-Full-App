import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function BuddyIntroScreen() {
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

      <Image
        source={require('@/assets/images/buddy-hero.png')}
        style={styles.heroImage}
        resizeMode="contain"
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '57%' }]} />
        </View>
      </View>

      <View style={{ flex: 1 }} />

      <View style={[styles.bottomArea, { paddingBottom: bottomPad + space.lg }]}>
        <Text style={styles.title}>Let's Activate your Insurance</Text>
        <Pressable style={styles.button} onPress={() => router.push('/confirm-dob')}>
          <Text style={styles.buttonText}>Let's go!</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    alignSelf: 'center',
  },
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
  bottomArea: {
    paddingHorizontal: space['4xl'],
    gap: space['3xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 36,
    lineHeight: 42,
    color: Colors.textInverse as string,
    textAlign: 'center',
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
