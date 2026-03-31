import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function AddDependentsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 34 : insets.bottom;

  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={0.55} height={4} />
      </View>
      <View style={styles.body}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            <Feather name="users" size={48} color={Colors.green[600]} />
          </View>
          <Text style={styles.title}>Add Dependents?</Text>
          <Text style={styles.subtitle}>
            Would you like to add dependents (spouse, children) to your insurance coverage? You can also do this later.
          </Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Yes, add dependents" onPress={() => router.push('/enrollment-dependents')} />
        <Button title="No, skip this step" onPress={() => router.push('/enrollment-questions')} variant="ghost" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressWrapper: { paddingHorizontal: space['4xl'], marginBottom: space.lg },
  body: { flex: 1, paddingHorizontal: space['4xl'] },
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
  footer: { paddingHorizontal: space['4xl'], gap: space.md },
});
