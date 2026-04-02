import { Feather } from '@expo/vector-icons';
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
        colors={['#032015', '#084a2e', '#0a5c3a', '#07493a', '#084a35', '#053622']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="wearables-sync" />
      </View>

      <View style={styles.speechRow}>
        <View style={styles.buddySmall}>
          <Image
            source={require('@/assets/images/buddy-mascot.png')}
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
          <Text style={styles.butterfly1}>🦋</Text>
          <Text style={styles.butterfly2}>🦋</Text>
          <Text style={styles.butterfly3}>🦋</Text>
          <Text style={styles.butterfly4}>🦋</Text>
          <Text style={styles.butterfly5}>🦋</Text>
          <Text style={styles.butterfly6}>🦋</Text>

          <View style={styles.deviceImageContainer}>
            <Image
              source={deviceImages[device || 'apple'] || deviceImages['apple']}
              resizeMode="contain"
              style={styles.deviceImg}
            />
            <View style={styles.checkBadge}>
              <Feather name="check" size={16} color={Colors.lime[400]} />
            </View>
          </View>
        </View>

        <Text style={styles.title}>{name}{'\n'}connected</Text>
        <Text style={styles.subtitle}>
          Your {name} is connected and{'\n'}ready to track your activity.
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => router.push('/notifications-permission')}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: { paddingHorizontal: space['4xl'] },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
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
  speechBubble: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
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
    width: 240,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  butterfly1: { position: 'absolute', top: 10, left: 40, fontSize: 24, transform: [{ rotate: '-20deg' }] },
  butterfly2: { position: 'absolute', top: 0, right: 60, fontSize: 20, transform: [{ rotate: '15deg' }] },
  butterfly3: { position: 'absolute', top: 60, left: 10, fontSize: 16, transform: [{ rotate: '-40deg' }] },
  butterfly4: { position: 'absolute', top: 80, right: 15, fontSize: 18, transform: [{ rotate: '30deg' }] },
  butterfly5: { position: 'absolute', bottom: 30, left: 30, fontSize: 14, transform: [{ rotate: '10deg' }] },
  butterfly6: { position: 'absolute', bottom: 20, right: 40, fontSize: 22, transform: [{ rotate: '-15deg' }] },
  deviceImageContainer: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceImg: {
    width: 140,
    height: 140,
  },
  checkBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.lime[400],
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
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
