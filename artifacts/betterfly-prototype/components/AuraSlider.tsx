import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

import Colors from '@/constants/colors';

const TRACK_HEIGHT = 40;
const THUMB_SIZE = 44;

interface AuraSliderProps {
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
  onDark?: boolean;
}

export default function AuraSlider({
  value,
  min,
  max,
  step,
  onValueChange,
  onDark = true,
}: AuraSliderProps) {
  const containerRef = useRef<View>(null);
  const layoutWidth = useRef(0);

  const inactiveColor = onDark ? 'rgba(255,255,255,0.06)' : Colors.alpha.black10;

  const fraction = max > min ? (value - min) / (max - min) : 0;

  const snapToStep = (raw: number) => {
    const clamped = Math.max(min, Math.min(max, raw));
    return Math.round((clamped - min) / step) * step + min;
  };

  const handleTouch = (pageX: number) => {
    containerRef.current?.measureInWindow((x) => {
      const pos = pageX - x;
      const ratio = Math.max(0, Math.min(1, pos / layoutWidth.current));
      const rawVal = min + ratio * (max - min);
      onValueChange(snapToStep(rawVal));
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        handleTouch(evt.nativeEvent.pageX);
      },
      onPanResponderMove: (evt) => {
        handleTouch(evt.nativeEvent.pageX);
      },
    })
  ).current;

  return (
    <View
      ref={containerRef}
      style={styles.container}
      onLayout={(e) => {
        layoutWidth.current = e.nativeEvent.layout.width;
      }}
      {...panResponder.panHandlers}
    >
      <View style={styles.trackContainer}>
        <View style={[styles.track, { backgroundColor: inactiveColor }]} />
        <LinearGradient
          colors={['#4ADE80', '#22C55E', '#166534']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.trackActive, { width: `${Math.max(fraction * 100, 1)}%` }]}
        />
      </View>

      <View
        style={[
          styles.thumb,
          {
            left: `${fraction * 100}%`,
            marginLeft: -(THUMB_SIZE / 2),
          },
        ]}
      >
        <View style={styles.thumbInner} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: THUMB_SIZE + 8,
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: THUMB_SIZE / 2,
  },
  trackContainer: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    overflow: 'hidden',
    position: 'relative',
  },
  track: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: TRACK_HEIGHT / 2,
  },
  trackActive: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    borderRadius: TRACK_HEIGHT / 2,
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#1a1a2e',
    borderWidth: 3,
    borderColor: '#4ADE80',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  thumbInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#4ADE80',
    opacity: 0.4,
  },
});
