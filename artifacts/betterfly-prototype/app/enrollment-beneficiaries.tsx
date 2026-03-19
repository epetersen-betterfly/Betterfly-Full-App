import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { Input } from '@/components/ds/Input';
import { ProgressBar } from '@/components/ds/ProgressBar';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function EnrollmentBeneficiariesScreen() {
  const [name, setName] = useState('Michael Johnson');
  const [relationship, setRelationship] = useState('Spouse');
  const [percentage, setPercentage] = useState('100');

  return (
    <View style={styles.container}>
      <Header title="Enrollment" />
      <View style={styles.progressArea}>
        <ProgressBar progress={0.6} variant="accent" />
        <Text style={styles.stepText}>Step 3 of 5 · Beneficiaries</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.content}>
          <Text style={styles.title}>Designate beneficiaries</Text>
          <Text style={styles.subtitle}>Who should receive benefits in case of a covered event</Text>

          <Card variant="outlined">
            <View style={styles.fields}>
              <Input label="Full Name" value={name} onChangeText={setName} icon="user" />
              <Input label="Relationship" value={relationship} onChangeText={setRelationship} icon="users" />
              <Input label="Percentage (%)" value={percentage} onChangeText={setPercentage} icon="percent" keyboardType="numeric" />
            </View>
          </Card>
        </View>
        <Button title="Next" onPress={() => router.push('/enrollment-questions')} iconRight="arrow-right" />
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
  fields: { gap: space['2xl'] },
});
