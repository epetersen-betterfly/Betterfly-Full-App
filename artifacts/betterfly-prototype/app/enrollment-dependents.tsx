import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function EnrollmentDependentsScreen() {
  const [dependents, setDependents] = useState([
    { id: '1', name: 'Michael Johnson', relationship: 'Spouse', dob: '1990-05-12' },
  ]);

  const addDependent = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDependents([...dependents, { id: String(dependents.length + 1), name: 'Emily Johnson', relationship: 'Child', dob: '2018-09-22' }]);
  };

  return (
    <View style={styles.container}>
      <Header title="Enrollment" />
      <View style={styles.progressArea}>
        <ProgressBar progress={0.4} variant="accent" />
        <Text style={styles.stepText}>Step 2 of 5 · Dependents</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.content}>
          <Text style={styles.title}>Add dependents</Text>
          <Text style={styles.subtitle}>Add family members to include on your coverage</Text>
          {dependents.map((dep) => (
            <Card key={dep.id} variant="outlined">
              <View style={styles.depRow}>
                <View style={styles.depAvatar}>
                  <Text style={styles.depInitial}>{dep.name[0]}</Text>
                </View>
                <View style={styles.depInfo}>
                  <Text style={styles.depName}>{dep.name}</Text>
                  <Text style={styles.depRel}>{dep.relationship}</Text>
                </View>
                <Pressable hitSlop={8}>
                  <Feather name="edit-2" size={18} color={Colors.neutral[500]} />
                </Pressable>
              </View>
            </Card>
          ))}
          <Pressable style={styles.addBtn} onPress={addDependent}>
            <View style={styles.addIcon}>
              <Feather name="plus" size={18} color={Colors.green[600]} />
            </View>
            <Text style={styles.addText}>Add another dependent</Text>
          </Pressable>
        </View>
        <View style={styles.buttons}>
          <Button title="Next" onPress={() => router.push('/enrollment-beneficiaries')} iconRight="arrow-right" />
          <Button title="Skip — no dependents" onPress={() => router.push('/enrollment-beneficiaries')} variant="ghost" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  progressArea: { paddingHorizontal: space['4xl'], paddingTop: space.md, gap: space.md },
  stepText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: Colors.textSecondary },
  body: { flex: 1, justifyContent: 'space-between', paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
  content: { paddingTop: space['4xl'], gap: space['2xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 22, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  depRow: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'] },
  depAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.teal[100], alignItems: 'center', justifyContent: 'center' },
  depInitial: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.teal[800] },
  depInfo: { flex: 1, gap: 2 },
  depName: { fontFamily: fontFamily.medium, fontSize: fontSize.base, color: Colors.textDefault },
  depRel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: space.lg, paddingVertical: space.lg },
  addIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.green[50], alignItems: 'center', justifyContent: 'center' },
  addText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.green[700] },
  buttons: { gap: space.md },
});
