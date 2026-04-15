import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

function CheckboxOption({ title, description, checked, onToggle }: { title: string; description: string; checked: boolean; onToggle: () => void }) {
  return (
    <Pressable style={checkStyles.container} onPress={onToggle}>
      <View style={[checkStyles.checkbox, checked && checkStyles.checkboxChecked]}>
        {checked && <Feather name="check" size={14} color={Colors.surfaceInverse as string} />}
      </View>
      <View style={checkStyles.textWrap}>
        <Text style={checkStyles.title}>{title}</Text>
        <Text style={checkStyles.desc}>{description}</Text>
      </View>
    </Pressable>
  );
}

const checkStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space['2xl'],
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.alpha.white30,
    backgroundColor: Colors.alpha.white5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.green[600],
    borderColor: Colors.green[600],
  },
  textWrap: {
    flex: 1,
    gap: space.sm,
  },
  title: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  desc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
});

export default function ReviewInsuranceScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [accidentChecked, setAccidentChecked] = useState(false);
  const [criticalChecked, setCriticalChecked] = useState(false);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="review-insurance" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Let's look at what's already yours</Text>

        <View style={styles.includedRow}>
          <View style={styles.includedCheckbox}>
            <Feather name="check" size={14} color={Colors.textInverse as string} />
          </View>
          <View style={styles.includedTextWrap}>
            <Text style={styles.includedLabel}>Already included (on us)</Text>
            <Text style={styles.includedTitle}>Group Life Insurance</Text>
            <Text style={styles.includedDesc}>
              If something happens to you, your family receives $50,000. Already active, no action needed.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionPrompt}>
          Not all rainy days are created equal. Select all you might be interested in.
        </Text>

        <View style={styles.optionsStack}>
          <CheckboxOption
            title="Accident Insurance"
            description="Covers unexpected injuries — hospital visits, broken bones, that kind of thing. Money goes straight to you."
            checked={accidentChecked}
            onToggle={() => setAccidentChecked(!accidentChecked)}
          />
          <CheckboxOption
            title="Critical Illness & Cancer Coverage"
            description="A lump sum if you're ever diagnosed with something serious. Helps cover what regular insurance doesn't touch."
            checked={criticalChecked}
            onToggle={() => setCriticalChecked(!criticalChecked)}
          />
        </View>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/coverage-amount')}>
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120, paddingTop: space['4xl'], paddingHorizontal: space['4xl'] },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    marginBottom: space['4xl'],
    textAlign: 'center',
  },
  includedRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space['2xl'],
    backgroundColor: 'rgba(25,134,74,0.25)',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(25,134,74,0.4)',
    paddingHorizontal: space['2xl'],
    paddingVertical: space['2xl'],
    marginBottom: space['5xl'],
  },
  includedCheckbox: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    backgroundColor: Colors.green[600],
    borderWidth: 1.5,
    borderColor: Colors.green[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  includedTextWrap: {
    flex: 1,
    gap: space.sm,
  },
  includedLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: '#A8E6CF',
  },
  includedTitle: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  includedDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
  },
  sectionPrompt: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    marginBottom: space['3xl'],
  },
  optionsStack: {
    gap: space.lg,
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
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
});
