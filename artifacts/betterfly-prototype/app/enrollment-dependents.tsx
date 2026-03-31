import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function EnrollmentDependentsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [dependents, setDependents] = useState([
    { id: '1', name: 'Michael Johnson', relationship: 'Spouse', dob: '1990-05-12' },
  ]);

  const addDependent = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDependents([...dependents, { id: String(dependents.length + 1), name: 'Emily Johnson', relationship: 'Child', dob: '2018-09-22' }]);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '59%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Add dependents</Text>
        <Text style={styles.subtitle}>Add family members to include on your coverage</Text>

        <View style={styles.cardList}>
          {dependents.map((dep) => (
            <View key={dep.id} style={styles.card}>
              <View style={styles.depRow}>
                <View style={styles.depAvatar}>
                  <Text style={styles.depInitial}>{dep.name[0]}</Text>
                </View>
                <View style={styles.depInfo}>
                  <Text style={styles.depName}>{dep.name}</Text>
                  <Text style={styles.depRel}>{dep.relationship}</Text>
                </View>
                <Pressable hitSlop={8}>
                  <Feather name="edit-2" size={18} color={Colors.neutral[400]} />
                </Pressable>
              </View>
            </View>
          ))}

          <Pressable style={styles.addBtn} onPress={addDependent}>
            <View style={styles.addIcon}>
              <Feather name="plus" size={18} color={Colors.green[400]} />
            </View>
            <Text style={styles.addText}>Add another dependent</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/enrollment-beneficiaries')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
        <Pressable style={styles.ghostButton} onPress={() => router.push('/enrollment-beneficiaries')}>
          <Text style={styles.ghostButtonText}>Skip — no dependents</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['5xl'], paddingBottom: 140 },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
    color: '#FFFFFF',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['5xl'],
  },
  cardList: { gap: space['2xl'] },
  card: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
  },
  depRow: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'] },
  depAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  depInitial: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.green[400] },
  depInfo: { flex: 1, gap: 2 },
  depName: { fontFamily: fontFamily.medium, fontSize: fontSize.base, color: '#FFFFFF' },
  depRel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.neutral[400] },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: space.lg, paddingVertical: space.lg },
  addIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.green[400] },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  ghostButton: {
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ghostButtonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: Colors.neutral[300],
  },
});
