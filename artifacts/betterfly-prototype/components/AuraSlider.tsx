import React, { useRef } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

import Colors from '@/constants/colors';

const TRACK_HEIGHT = 6;
const THUMB_SIZE = 28;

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

  const activeColor = onDark ? (Colors.lime[400] as string) : (Colors.green[500] as string);
  const inactiveColor = onDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
  const thumbBg = '#FFFFFF';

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
        <View style={[styles.trackActive, { width: `${fraction * 100}%`, backgroundColor: activeColor }]} />
      </View>

      <View
        style={[
          styles.thumb,
          {
            left: `${fraction * 100}%`,
            marginLeft: -(THUMB_SIZE / 2),
            backgroundColor: thumbBg,
            borderColor: onDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.08)',
          },
        ]}
      >
        <View style={[styles.thumbInner, { backgroundColor: activeColor }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: THUMB_SIZE + 16,
    justifyContent: 'center',
    position: 'relative',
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
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  thumbInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
