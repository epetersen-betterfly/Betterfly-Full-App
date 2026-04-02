import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function PreventionInfoScreen() {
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
        <ProgressBar screenName="prevention-info" />
      </View>

      <View style={styles.body}>
        <View style={styles.speechBubble}>
          <Text style={styles.speechHeading}>Your insurance is all set up!</Text>
          <Text style={styles.speechText}>
            We just have a few questions before{'\n'}we can send you on your way!
          </Text>
        </View>

        <Image
          source={require('@/assets/images/buddy-waving.png')}
          resizeMode="contain"
          style={styles.buddyImage}
        />
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/health-data-consent')}>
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    paddingBottom: 0,
  },
  speechBubble: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: space['3xl'],
    paddingVertical: space['2xl'],
    marginBottom: -160,
    alignSelf: 'flex-start',
    zIndex: 2,
  },
  speechHeading: {
    fontFamily: fontFamily.display,
    fontSize: 32,
    lineHeight: 36,
    color: '#FFFFFF',
    marginBottom: space.sm,
  },
  speechText: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[200],
  },
  buddyImage: {
    width: 715,
    height: 858,
    alignSelf: 'flex-end',
    marginRight: -140,
    marginBottom: -280,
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
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
