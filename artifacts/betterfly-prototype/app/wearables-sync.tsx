import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const wearables = [
  { id: 'apple', name: 'Apple Watch', icon: 'watch' as const, connected: false },
  { id: 'oura', name: 'Oura Ring', icon: 'circle' as const, connected: false },
  { id: 'garmin', name: 'Garmin', icon: 'activity' as const, connected: false },
  { id: 'fitbit', name: 'Fitbit', icon: 'heart' as const, connected: false },
  { id: 'samsung', name: 'Samsung Health', icon: 'smartphone' as const, connected: false },
];

export default function WearablesSyncScreen() {
  const [connected, setConnected] = useState<string[]>([]);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const toggleConnect = (id: string) => {
    setConnected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.96} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.iconCircle}>
            <Feather name="bluetooth" size={36} color={Colors.green[600]} />
          </View>
          <Text style={styles.title}>Sync Your Wearable</Text>
          <Text style={styles.subtitle}>
            Connect your wearable device to automatically track your activity and earn BetterFlies.
          </Text>
        </View>

        <View style={styles.deviceList}>
          {wearables.map((device) => {
            const isConnected = connected.includes(device.id);
            return (
              <Pressable
                key={device.id}
                style={[styles.deviceCard, isConnected && styles.deviceCardConnected]}
                onPress={() => toggleConnect(device.id)}
              >
                <View style={[styles.deviceIcon, isConnected && styles.deviceIconConnected]}>
                  <Feather name={device.icon} size={20} color={isConnected ? Colors.green[700] : Colors.neutral[600]} />
                </View>
                <Text style={[styles.deviceName, isConnected && styles.deviceNameConnected]}>
                  {device.name}
                </Text>
                {isConnected ? (
                  <Feather name="check-circle" size={20} color={Colors.green[600]} />
                ) : (
                  <Text style={styles.connectText}>Connect</Text>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button
          title={connected.length > 0 ? 'Continue' : 'Skip for now'}
          onPress={() => router.push('/home')}
         
          variant={connected.length > 0 ? 'primary' : 'ghost'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space.lg },
  body: { flex: 1, gap: space['4xl'], paddingHorizontal: space['4xl'] },
  top: { alignItems: 'center', gap: space['2xl'] },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 300 },
  deviceList: { gap: space.lg },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    padding: space['2xl'],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: Colors.neutral[300],
    backgroundColor: Colors.surfaceDefault as string,
  },
  deviceCardConnected: {
    borderColor: Colors.green[600],
    backgroundColor: Colors.green[50],
  },
  deviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceIconConnected: { backgroundColor: Colors.green[100] },
  deviceName: { flex: 1, fontFamily: fontFamily.medium, fontSize: fontSize.base, color: Colors.textDefault as string },
  deviceNameConnected: { color: Colors.green[800] },
  connectText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.teal[800] },
  footer: { paddingHorizontal: space['4xl'] },
});
