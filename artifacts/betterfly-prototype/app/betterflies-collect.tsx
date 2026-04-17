import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Pressable, StyleSheet } from 'react-native';

import Colors from '@/constants/colors';

const { width, height } = Dimensions.get('window');

export default function BetterfliesCollectScreen() {
  return (
    <Pressable style={styles.container} onPress={() => router.push('/health-connect')}>
      <Image
        source={require('@/assets/images/betterflies-celebration.jpg')}
        resizeMode="cover"
        style={styles.image}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  image: { position: 'absolute', top: 0, left: 0, width, height },
});
