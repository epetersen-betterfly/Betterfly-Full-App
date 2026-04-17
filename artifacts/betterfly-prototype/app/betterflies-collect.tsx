import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

import Colors from '@/constants/colors';

export default function BetterfliesCollectScreen() {
  return (
    <Pressable style={styles.container} onPress={() => router.push('/health-connect')}>
      <Image
        source={require('@/assets/images/betterflies-celebration.jpg')}
        resizeMode="cover"
        style={StyleSheet.absoluteFill}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
});
