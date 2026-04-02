import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function StayingHealthyScreen() {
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

      <View style={[styles.body, { paddingTop: topPad + space['3xl'] }]}>
        <Text style={styles.title}>Now, let's talk about staying healthy.</Text>
        <Text style={styles.subtitle}>
          Covering you for life's rainy days is just the start. Your employer also set you up with tools to help you never get there.
        </Text>

        <View style={styles.featuresList}>
          <View style={styles.featureRow}>
            <View style={styles.checkCircle}>
              <Feather name="check" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.featureText}>
              <Text style={styles.featureBold}>Biomarker Lab Testing</Text> — a clear, plain-language picture of what's actually happening inside your body. Yours to explore. We'll break it all down for you.
            </Text>
          </View>
          <View style={styles.featureRow}>
            <View style={styles.checkCircle}>
              <Feather name="check" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.featureText}>
              <Text style={styles.featureBold}>Telemedicine</Text> — a doctor, whenever you need one. No waiting rooms.
            </Text>
          </View>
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
          <Text style={styles.buttonText}>Great</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    lineHeight: 46,
    color: '#FFFFFF',
    marginTop: space['3xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
  },
  featuresList: {
    gap: space['2xl'],
    marginTop: space.lg,
  },
  featureRow: {
    flexDirection: 'row',
    gap: space.lg,
    alignItems: 'flex-start',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  featureText: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.neutral[300],
    flex: 1,
  },
  featureBold: {
    fontFamily: fontFamily.semibold,
    color: '#FFFFFF',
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
