import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradientAlt } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function EnrollmentBeneficiariesScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [name, setName] = useState('Michael Johnson');
  const [relationship, setRelationship] = useState('Spouse');
  const [percentage, setPercentage] = useState('100');

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradientAlt.colors}
        locations={darkGradientAlt.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '75%' }]} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Designate beneficiaries</Text>
        <Text style={styles.subtitle}>Who should receive benefits in case of a covered event</Text>

        <View style={styles.card}>
          <View style={styles.fields}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Full Name</Text>
              <View style={styles.inputRow}>
                <Feather name="user" size={18} color={Colors.neutral[400]} />
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholderTextColor={Colors.neutral[500] as string}
                />
              </View>
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Relationship</Text>
              <View style={styles.inputRow}>
                <Feather name="users" size={18} color={Colors.neutral[400]} />
                <TextInput
                  style={styles.input}
                  value={relationship}
                  onChangeText={setRelationship}
                  placeholderTextColor={Colors.neutral[500] as string}
                />
              </View>
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Percentage (%)</Text>
              <View style={styles.inputRow}>
                <Feather name="percent" size={18} color={Colors.neutral[400]} />
                <TextInput
                  style={styles.input}
                  value={percentage}
                  onChangeText={setPercentage}
                  keyboardType="numeric"
                  placeholderTextColor={Colors.neutral[500] as string}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/insurance-submitted')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.alpha.white15,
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
    fontSize: fontSize['5xl'],
    lineHeight: 60,
    color: Colors.textInverse as string,
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['5xl'],
  },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
  },
  fields: { gap: space['3xl'] },
  fieldGroup: { gap: space.md },
  fieldLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.alpha.white12,
    paddingBottom: space.lg,
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    padding: 0,
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
