import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function EnableNotificationsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const handleEnable = () => {
    router.push('/coverage-summary');
  };

  const handleSkip = () => {
    router.push('/coverage-summary');
  };

  return (
    <View style={[styles.container, { paddingTop: topPad + space['7xl'] }]}>
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            <Feather name="bell" size={48} color={Colors.green[600]} />
          </View>
          <Text style={styles.title}>Enable Push Notifications</Text>
          <Text style={styles.subtitle}>
            Stay on top of your missions, rewards, and benefit updates. We'll only send you things that matter.
          </Text>

          <View style={styles.benefitsList}>
            <View style={styles.benefitRow}>
              <View style={styles.benefitDot} />
              <Text style={styles.benefitText}>Daily mission reminders</Text>
            </View>
            <View style={styles.benefitRow}>
              <View style={styles.benefitDot} />
              <Text style={styles.benefitText}>Reward milestones & payouts</Text>
            </View>
            <View style={styles.benefitRow}>
              <View style={styles.benefitDot} />
              <Text style={styles.benefitText}>Benefit enrollment deadlines</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Enable Notifications" onPress={handleEnable} iconRight="bell" />
        <Button title="Maybe later" onPress={handleSkip} variant="ghost" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string, paddingHorizontal: space['4xl'] },
  body: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space['2xl'] },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.green[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space['2xl'],
  },
  title: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 36, color: Colors.textDefault as string, textAlign: 'center' },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.base, lineHeight: 24, color: Colors.textSecondary as string, textAlign: 'center', maxWidth: 300 },
  benefitsList: { gap: space.lg, marginTop: space['2xl'], alignSelf: 'stretch', paddingHorizontal: space['4xl'] },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  benefitDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.green[400] },
  benefitText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textSecondary as string },
  footer: { gap: space.lg },
});
