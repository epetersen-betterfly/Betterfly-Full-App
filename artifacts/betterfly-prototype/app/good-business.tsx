import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function GoodBusinessScreen() {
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
        <ProgressBar screenName="good-business" />
      </View>

      <View style={styles.body}>
        <View style={styles.textBlock}>
          <Text style={styles.title}>That was easy.{'\n'}Here's what's next.</Text>
          <Text style={styles.subtitle}>
            When you succeed in your health and protection goals, we all benefit. While we do collect activity data, it's all anonymized and we'll never share any identifying information with your employer.
          </Text>
        </View>

        <View style={styles.buddyContainer}>
          <Image
            source={require('@/assets/images/buddy-doctor.png')}
            resizeMode="contain"
            style={styles.buddyImage}
          />
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/home')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: space['3xl'],
  },
  textBlock: {
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 52,
    lineHeight: 48,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  buddyContainer: {
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: -140,
  },
  buddyImage: {
    width: 448,
    height: 476,
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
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
