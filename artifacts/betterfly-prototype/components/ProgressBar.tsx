import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import Colors from '@/constants/colors';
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
  'staying-healthy',
  'wellness-marketplace',
  'good-business',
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
          colors={[Colors.green[900] as string, Colors.green[700] as string, Colors.emerald[600] as string]}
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
    backgroundColor: Colors.alpha.white15,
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
