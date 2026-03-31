import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function EnableNotificationsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const handleEnable = () => {
    router.push('/protection-info');
  };

  const handleSkip = () => {
    router.push('/protection-info');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0a2e1a', '#0d3d1f', '#042914', '#021a0d']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.heroArea, { paddingTop: topPad + space['4xl'] }]}>
        <Image
          source={require('@/assets/images/buddy-value-prop.png')}
          resizeMode="contain"
          style={styles.heroImage}
        />
      </View>

      <View style={[styles.contentArea, { paddingBottom: bottomPad + space.lg }]}>
        <View style={styles.textBlock}>
          <Text style={styles.title}>Enable Push Notifications</Text>
          <Text style={styles.subtitle}>
            Stay on top of your missions, rewards, and benefit updates. We'll only send you things that matter.
          </Text>

          <View style={styles.benefitsList}>
            <View style={styles.benefitRow}>
              <Feather name="check-circle" size={16} color={Colors.lime[400]} />
              <Text style={styles.benefitText}>Daily mission reminders</Text>
            </View>
            <View style={styles.benefitRow}>
              <Feather name="check-circle" size={16} color={Colors.lime[400]} />
              <Text style={styles.benefitText}>Reward milestones & payouts</Text>
            </View>
            <View style={styles.benefitRow}>
              <Feather name="check-circle" size={16} color={Colors.lime[400]} />
              <Text style={styles.benefitText}>Benefit enrollment deadlines</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button title="Enable Notifications" onPress={handleEnable} iconRight="bell" />
          <Button title="Maybe later" onPress={handleSkip} variant="ghost" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  heroArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '80%',
    height: '100%',
    maxHeight: 400,
  },
  contentArea: {
    paddingHorizontal: space['4xl'],
  },
  textBlock: {
    gap: space['2xl'],
    marginBottom: space['4xl'],
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    lineHeight: 36,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[400],
    textAlign: 'center',
  },
  benefitsList: { gap: space.lg, paddingHorizontal: space['2xl'] },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  benefitText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 22,
    color: Colors.neutral[300],
  },
  footer: { gap: space.lg },
});
