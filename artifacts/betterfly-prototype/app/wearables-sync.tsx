import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const wearables = [
  { id: 'apple', name: 'Apple Watch' },
  { id: 'oura', name: 'Oura Ring' },
  { id: 'samsung', name: 'Samsung Galaxy Watch' },
  { id: 'whoop', name: 'Whoop Bracelet' },
  { id: 'garmin', name: 'Garmin Watch' },
];

export default function WearablesSyncScreen() {
  const [selected, setSelected] = useState<string | null>(null);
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
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '34%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.speechBubbleRow}>
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            style={styles.buddyFace}
            resizeMode="contain"
          />
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>Connect a wearable if you have one!</Text>
          </View>
        </View>

        <Text style={styles.title}>Connect your wearable</Text>
        <Text style={styles.subtitle}>
          The more steps & healthy habits you track, the more Betterflies you earn!
        </Text>

        <Pressable style={styles.skipRow} onPress={() => router.push('/notifications-permission')}>
          <Text style={styles.skipText}>Skip, I'll do this later</Text>
          <Feather name="chevron-right" size={16} color={Colors.neutral[300]} />
        </Pressable>

        <View style={styles.deviceList}>
          {wearables.map((device) => {
            const isSelected = selected === device.id;
            return (
              <Pressable
                key={device.id}
                style={[styles.deviceCard, isSelected && styles.deviceCardSelected]}
                onPress={() => setSelected(device.id)}
              >
                <View style={styles.deviceIconPlaceholder}>
                  <Feather name="watch" size={24} color={isSelected ? '#FFFFFF' : Colors.neutral[300]} />
                </View>
                <Text style={[styles.deviceName, isSelected && styles.deviceNameSelected]}>
                  {device.name}
                </Text>
                {isSelected && (
                  <View style={styles.checkCircle}>
                    <Feather name="check" size={14} color="#000000" />
                  </View>
                )}
              </Pressable>
            );
          })}

          <Pressable
            style={styles.noWearableCard}
            onPress={() => router.push('/notifications-permission')}
          >
            <Text style={styles.noWearableTitle}>No wearables to connect</Text>
            <Text style={styles.noWearableDesc}>You can always do this later from 'settings'</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, !selected && styles.buttonDisabled]}
          onPress={() => selected && router.push('/notifications-permission')}
        >
          <Text style={[styles.buttonText, !selected && styles.buttonTextDisabled]}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'], paddingBottom: 120 },
  speechBubbleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['3xl'],
  },
  buddyFace: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  speechBubble: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 20,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
    flex: 1,
  },
  speechText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    lineHeight: 52,
    color: '#FFFFFF',
    marginBottom: space['2xl'],
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['2xl'],
    textAlign: 'center',
  },
  skipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: space.sm,
    marginBottom: space['4xl'],
  },
  skipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  deviceList: { gap: space.lg },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    padding: space['2xl'],
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  deviceCardSelected: {
    borderColor: Colors.lime[400],
    backgroundColor: 'rgba(163,230,53,0.12)',
  },
  deviceIconPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceName: {
    flex: 1,
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: '#FFFFFF',
  },
  deviceNameSelected: {
    color: '#FFFFFF',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.lime[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  noWearableCard: {
    padding: space['2xl'],
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    gap: 4,
  },
  noWearableTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  noWearableDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[500],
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  buttonTextDisabled: {
    opacity: 0.6,
  },
});
