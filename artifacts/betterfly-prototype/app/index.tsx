import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function MagicLinkScreen() {
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();

    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 5000);

    return () => {
      clearTimeout(timer);
      loop.stop();
    };
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/loading-buddy.png')}
          style={styles.loadingImage}
          resizeMode="contain"
        />

        <Text style={styles.title}>Signing you in...</Text>
        <Text style={styles.subtitle}>Verifying your identity automatically.</Text>

      </View>
    </View>
  );
}

const ORB_SIZE = 120;
const SPINNER_SIZE = 48;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceInverse as string,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
  },
  orbContainer: {
    marginBottom: space['2xl'],
  },
  orb: {
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    backgroundColor: Colors.alpha.white10,
  },
  spinnerWrap: {
    width: SPINNER_SIZE,
    height: SPINNER_SIZE,
    marginBottom: space['2xl'],
  },
  loadingImage: {
    width: 280,
    height: 280,
    marginBottom: space['2xl'],
  },
  spinnerTrack: {
    width: SPINNER_SIZE,
    height: SPINNER_SIZE,
    borderRadius: SPINNER_SIZE / 2,
    borderWidth: 2.5,
    borderColor: 'transparent',
    borderTopColor: Colors.alpha.white80,
  },
  spinnerHead: {
    display: 'none',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space.md,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.alpha.white55,
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  dots: {
    flexDirection: 'row',
    gap: space.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.alpha.white30,
  },
});
