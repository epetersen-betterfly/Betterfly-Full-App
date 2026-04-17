import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import Colors from '@/constants/colors';

const FLOW_SCREENS = [
  'value-prop',
  'solid-foundation',
  'review-insurance',
  'coverage-amount',
  'insurance-addons',
  'staying-healthy',
  'biomarker-intro',
  'marketplace-intro',
  'boring-stuff',
  'health-data-explain',
  'sanctuary',
  'meet-betterflies',
  'health-connect',
  'wearables-sync',
  'notifications-permission',
  'whats-next',
  'prevention-info',
];

interface ProgressBarProps {
  screenName: string;
}

export default function ProgressBar({ screenName }: ProgressBarProps) {
  const currentIndex = FLOW_SCREENS.indexOf(screenName);
  const total = FLOW_SCREENS.length;

  return (
    <View style={styles.row}>
      {FLOW_SCREENS.map((_, i) => {
        const completed = i < currentIndex;
        const active = i === currentIndex;

        return (
          <View key={i} style={[styles.step, i < total - 1 && styles.stepGap]}>
            {completed || active ? (
              <LinearGradient
                colors={[Colors.green[900] as string, Colors.green[700] as string, Colors.emerald[600] as string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.fill, active && styles.activeFill]}
              />
            ) : (
              <View style={styles.inactive} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  step: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  stepGap: {
    marginRight: 4,
  },
  fill: {
    flex: 1,
    borderRadius: 2,
  },
  activeFill: {
    opacity: 1,
  },
  inactive: {
    flex: 1,
    borderRadius: 2,
    backgroundColor: Colors.alpha.white15,
  },
});
