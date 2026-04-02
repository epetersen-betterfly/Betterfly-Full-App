import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function WellnessMarketplaceScreen() {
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
        <ProgressBar screenName="wellness-marketplace" />
      </View>

      <View style={styles.body}>
        <View style={styles.imageWrap}>
          <Image
            source={require('@/assets/images/marketplace-cards.png')}
            resizeMode="contain"
            style={styles.cardsImage}
          />
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            Your healthy habits also unlock wellness savings in the Marketplace
          </Text>
          <Text style={styles.subtitle}>
            The Betterfly marketplace gives you exclusive access to preventive health services — at rates most people never get.{'\n\n'}Nutrition. Mental wellness. Fitness. Labs. The things that keep you out of the doctor's office in the first place.{'\n\n'}The more you invest in your health, the more Betterfly rewards you for it.
          </Text>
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
    justifyContent: 'center',
    paddingHorizontal: space['3xl'],
  },
  imageWrap: {
    alignItems: 'center',
    marginBottom: space['3xl'],
  },
  cardsImage: {
    width: 300,
    height: 260,
  },
  titleBlock: {
    marginTop: space.lg,
    gap: space.lg,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 40,
    lineHeight: 40,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.neutral[300],
    textAlign: 'center',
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
