import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

const deviceNames: Record<string, string> = {
  apple: 'Apple Watch',
  oura: 'Oura ring',
  samsung: 'Samsung Galaxy Watch',
  whoop: 'Whoop Bracelet',
  garmin: 'Garmin Watch',
};

const deviceImages: Record<string, any> = {
  apple: require('@/assets/images/apple-watch-icon.png'),
  oura: require('@/assets/images/oura-ring-icon.png'),
  samsung: require('@/assets/images/samsung-watch-icon.png'),
  whoop: require('@/assets/images/whoop-icon.png'),
  garmin: require('@/assets/images/garmin-watch-icon.png'),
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
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="wearables-sync" />
      </View>

      <View style={styles.speechRow}>
        <View style={styles.buddySmall}>
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            style={styles.buddySmallImg}
            resizeMode="cover"
          />
        </View>
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>Thanks, {name} Connected</Text>
        </View>
      </View>

      <View style={styles.center}>
        <View style={styles.butterfliesArea}>
          <Image
            source={require('@/assets/images/butterflies.png')}
            resizeMode="contain"
            style={styles.butterfliesImg}
            pointerEvents="none"
          />
          <View style={styles.deviceImageContainer}>
            <Image
              source={deviceImages[device || 'apple'] || deviceImages['apple']}
              resizeMode="contain"
              style={styles.deviceImg}
            />
          </View>
        </View>

        <Text style={styles.title}>{name}{'\n'}connected</Text>
        <Text style={styles.subtitle}>
          Your {name} is connected and{'\n'}ready to track your activity.
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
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
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    paddingHorizontal: space['4xl'],
    paddingTop: space.lg,
  },
  buddySmall: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddySmallImg: {
    width: 52,
    height: 52,
  },
  speechBubble: {
    flex: 1,
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[200],
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  butterfliesArea: {
    width: 300,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  butterfliesImg: {
    position: 'absolute',
    width: 400,
    height: 400,
  },
  deviceImageContainer: {
    width: 182,
    height: 182,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceImg: {
    width: 182,
    height: 182,
  },
  checkBadge: {
    position: 'absolute',
    top: -10,
    right: -5,
    width: 48,
    height: 48,
    zIndex: 1,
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
    color: Colors.neutral[400],
    textAlign: 'center',
  },
  footer: {
    paddingTop: space['3xl'],
    paddingHorizontal: space['4xl'] },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.full,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
