import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { space } from '@/constants/spacing';

const FLOW_SCREENS = [
  'index',
  'value-prop',
  'signup',
  'verify',
  'confirm-details',
  'review-insurance',
  'coverage-amount',
  'coverage-confirm',
  'coverage-beneficiaries',
  'insurance-addons',
  'addon-confirm',
  'prevention-info',
  'health-data-consent',
  'health-connect',
  'wearables-sync',
  'notifications-permission',
];

interface ProgressBarProps {
  screenName: string;
}

export default function ProgressBar({ screenName }: ProgressBarProps) {
  const currentIndex = FLOW_SCREENS.indexOf(screenName);
  const progress = currentIndex >= 0
    ? ((currentIndex + 1) / FLOW_SCREENS.length) * 100
    : 0;

  return (
    <View style={styles.track}>
      <View style={[styles.fillWrapper, { width: `${progress}%` }]}>
        <LinearGradient
          colors={['#005C2A', '#007A38', '#00A84C', '#00D45F']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.fill}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  fillWrapper: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    flex: 1,
  },
});
