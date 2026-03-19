import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import Colors from '@/constants/colors';
import { radius } from '@/constants/spacing';

interface ProgressBarProps {
  progress: number;
  height?: number;
  variant?: 'default' | 'accent';
}

export function ProgressBar({ progress, height = 8, variant = 'default' }: ProgressBarProps) {
  const clampedProgress = Math.max(0, Math.min(1, progress));

  const gradientColors: [string, string] = variant === 'accent'
    ? [Colors.statusInfoDefault as string, Colors.statusSuccessDefault as string]
    : [Colors.statusSuccessDefault as string, Colors.interactiveSecondaryDefault as string];

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.fill,
          {
            width: `${clampedProgress * 100}%`,
            height,
            borderRadius: height / 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: Colors.surfaceDisabled as string,
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
