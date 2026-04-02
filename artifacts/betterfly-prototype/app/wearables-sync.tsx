import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
const deviceImages: Record<string, any> = {
  apple: require('@/assets/images/apple-watch-icon.png'),
  oura: require('@/assets/images/oura-ring-icon.png'),
  samsung: require('@/assets/images/samsung-watch-icon.png'),
  whoop: require('@/assets/images/whoop-icon.png'),
  garmin: require('@/assets/images/garmin-watch-icon.png'),
};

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
        colors={['#032015', '#084a2e', '#0a5c3a', '#07493a', '#084a35', '#053622']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="wearables-sync" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.speechRow}>
          <View style={styles.buddyCircle}>
            <Image
              source={require('@/assets/images/buddy-nav.png')}
              resizeMode="cover"
              style={styles.buddyImg}
            />
          </View>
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
                onPress={() => setSelected(device.id)}
                style={isSelected ? undefined : styles.deviceCard}
              >
                {isSelected ? (
                  <LinearGradient
                    colors={['#6BBF3B', '#3DAA40', '#22C55E', '#A3E635']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={[styles.deviceCard, styles.deviceCardSelectedGradient]}
                  >
                    <View style={styles.deviceImageCropped}>
                      <Image
                        source={deviceImages[device.id] || deviceImages['apple']}
                        resizeMode="cover"
                        style={device.id === 'samsung' ? styles.deviceImageMedium : styles.deviceImageLarge}
                      />
                    </View>
                    <Text style={[styles.deviceName, styles.deviceNameSelected]}>
                      {device.name}
                    </Text>
                    <View style={styles.checkCircle}>
                      <Feather name="check" size={16} color="#FFFFFF" />
                    </View>
                  </LinearGradient>
                ) : (
                  <>
                    <View style={styles.deviceImageCropped}>
                      <Image
                        source={deviceImages[device.id] || deviceImages['apple']}
                        resizeMode="cover"
                        style={device.id === 'samsung' ? styles.deviceImageMedium : styles.deviceImageLarge}
                      />
                    </View>
                    <Text style={styles.deviceName}>
                      {device.name}
                    </Text>
                  </>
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
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={[styles.button, !selected && styles.buttonDisabled]}
          onPress={() => selected && router.push({ pathname: '/connecting-device', params: { device: selected } })}
        >
          <Text style={[styles.buttonText, !selected && styles.buttonTextDisabled]}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'], paddingBottom: 120 },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['4xl'],
  },
  buddyCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 52, height: 52 },
  speechBubble: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 48,
    lineHeight: 43,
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
    paddingVertical: space.md,
    paddingRight: space['3xl'],
    paddingLeft: space['2xl'],
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
  },
  deviceCardSelectedGradient: {
    borderWidth: 0,
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  deviceCardGlass: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderColor: 'rgba(255,255,255,0.25)',
    shadowColor: 'rgba(255,255,255,0.15)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },
  deviceImageCropped: {
    width: 64,
    height: 56,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceImageLarge: {
    width: 80,
    height: 80,
  },
  deviceImageMedium: {
    width: 60,
    height: 60,
  },
  deviceIconPlaceholder: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 12,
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
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.25)',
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
