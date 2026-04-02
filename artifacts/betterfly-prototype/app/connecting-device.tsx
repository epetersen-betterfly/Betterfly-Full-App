import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

const deviceNames: Record<string, string> = {
  apple: 'Apple Watch',
  oura: 'Oura ring',
  samsung: 'Samsung Galaxy Watch',
  whoop: 'Whoop Bracelet',
  garmin: 'Garmin Watch',
};

export default function ConnectingDeviceScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const { device } = useLocalSearchParams<{ device: string }>();
  const name = deviceNames[device || 'apple'] || 'your device';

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

      <View style={styles.buddyCorner}>
        <View style={styles.buddySmall}>
          <Image
            source={require('@/assets/images/buddy.png')}
            style={styles.buddySmallImg}
            resizeMode="cover"
          />
        </View>
      </View>

      <View style={styles.center}>
        <View style={styles.ringsContainer}>
          <View style={[styles.ring, styles.ringOuter]} />
          <View style={[styles.ring, styles.ringMiddle]} />
          <View style={[styles.ring, styles.ringInner]} />
          <View style={styles.buddyGlow}>
            <Image
              source={require('@/assets/images/buddy.png')}
              style={styles.buddyImg}
              resizeMode="cover"
            />
          </View>
        </View>

        <Text style={styles.title}>Connecting{'\n'}device</Text>
        <Text style={styles.subtitle}>
          Your {name} is connected and{'\n'}ready to track your activity.
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => router.push('/notifications-permission')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: { paddingHorizontal: space['4xl'] },
  buddyCorner: {
    paddingHorizontal: space['4xl'],
    paddingTop: space.lg,
  },
  buddySmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddySmallImg: {
    width: 40,
    height: 40,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  ringsContainer: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  ring: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1.5,
  },
  ringOuter: {
    width: 200,
    height: 200,
    borderColor: 'rgba(100, 200, 120, 0.08)',
  },
  ringMiddle: {
    width: 150,
    height: 150,
    borderColor: 'rgba(100, 200, 120, 0.15)',
  },
  ringInner: {
    width: 110,
    height: 110,
    borderColor: 'rgba(100, 200, 120, 0.25)',
  },
  buddyGlow: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    backgroundColor: Colors.lime[400],
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.lime[400],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 10,
  },
  buddyImg: {
    width: 80,
    height: 80,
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
  },
  footer: {
    paddingHorizontal: space['4xl'],
  },
  button: {
    backgroundColor: Colors.lime[400],
    borderRadius: 100,
    paddingVertical: 18,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[950],
  },
});
