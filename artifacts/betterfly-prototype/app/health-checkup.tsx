import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const OPTIONS = [
  { id: 'yes', label: 'Yes', desc: "I've had a check-up in the last year" },
  { id: 'no', label: 'No', desc: "I haven't had one in the last year" },
  { id: 'not-sure', label: 'Not sure', desc: "I don't remember when my last check-up was" },
];

function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <View style={stepStyles.wrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[stepStyles.segment, i < current ? stepStyles.segmentFilled : stepStyles.segmentEmpty]} />
      ))}
    </View>
  );
}

function OptionCard({ option, selected, onSelect }: { option: typeof OPTIONS[0]; selected: boolean; onSelect: () => void }) {
  if (selected) {
    return (
      <Pressable onPress={onSelect}>
        <LinearGradient
          colors={[Colors.green[400], Colors.lime[400], Colors.green[300]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={optStyles.card}
        >
          <View style={optStyles.content}>
            <Text style={[optStyles.label, optStyles.labelSelected]}>{option.label}</Text>
            <Text style={[optStyles.desc, optStyles.descSelected]}>{option.desc}</Text>
          </View>
          <View style={optStyles.radioSelected}>
            <View style={optStyles.radioInner} />
          </View>
        </LinearGradient>
      </Pressable>
    );
  }
  return (
    <Pressable style={optStyles.card} onPress={onSelect}>
      <View style={optStyles.content}>
        <Text style={optStyles.label}>{option.label}</Text>
        <Text style={optStyles.desc}>{option.desc}</Text>
      </View>
      <View style={optStyles.radio} />
    </Pressable>
  );
}

export default function HealthCheckupScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <LinearGradient
      colors={darkGradient.colors}
      locations={darkGradient.locations}
      style={styles.container}
    >
      <View style={[styles.header, { paddingTop: topPad + space.lg }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="chevron-left" size={24} color={Colors.textInverse as string} />
        </Pressable>
        <View style={styles.progressWrap}>
          <StepProgress current={2} total={5} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.stepCardWrap}>
          <View style={styles.stepCard}>
            <Text style={styles.stepLabel}>Step 2 of 5</Text>
            <Text style={styles.stepTitle}>Have you had a general medical check-up in the last 12 months?</Text>
          </View>
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            style={styles.buddyIcon}
            resizeMode="contain"
          />
        </View>

        <View style={styles.optionList}>
          {OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              option={opt}
              selected={selected === opt.id}
              onSelect={() => setSelected(opt.id)}
            />
          ))}
        </View>

        <View style={styles.privacyInfo}>
          <Text style={styles.privacyTitle}>Your answers are private</Text>
          <View style={styles.privacyRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
            <Text style={styles.privacyText}>
              Your answers help us personalize your experience. They won't affect your eligibility. This product has guaranteed acceptance.
            </Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable
          style={({ pressed }) => [styles.nextBtn, !selected && styles.nextBtnDisabled, pressed && styles.btnPressed]}
          onPress={() => { if (selected) router.push('/activity-level'); }}
          disabled={!selected}
        >
          <Text style={[styles.nextBtnText, !selected && styles.nextBtnTextDisabled]}>Next</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space['3xl'],
    gap: space['2xl'],
    paddingBottom: space['2xl'],
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressWrap: {
    flex: 1,
    paddingRight: 40,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: space['3xl'],
  },
  stepCardWrap: {
    marginBottom: space['3xl'],
  },
  stepCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.md,
  },
  stepLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  stepTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    lineHeight: fontSize.xl * 1.3,
    color: Colors.textInverse as string,
  },
  buddyIcon: {
    width: 40,
    height: 40,
    marginTop: -12,
    marginLeft: space['2xl'],
  },
  optionList: {
    gap: space['2xl'],
    marginBottom: space['3xl'],
  },
  privacyInfo: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.lg,
  },
  privacyTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.lg,
  },
  infoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.teal[700],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  infoIconText: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: -1,
  },
  privacyText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.alpha.white55,
    flex: 1,
  },
  footer: {
    paddingTop: space['3xl'],
    paddingHorizontal: space['3xl'] },
  nextBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnDisabled: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  nextBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.surfaceInverse as string,
  },
  nextBtnTextDisabled: {
    color: Colors.alpha.white55,
  },
  btnPressed: {
    opacity: 0.8,
  },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});

const stepStyles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 4, borderRadius: 2 },
  segmentFilled: { backgroundColor: Colors.green[400] },
  segmentEmpty: { backgroundColor: 'rgba(255,255,255,0.15)' },
});

const optStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
  },
  content: {
    flex: 1,
    gap: space.sm,
  },
  label: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  desc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.alpha.white55,
  },
  labelSelected: {
    color: Colors.surfaceInverse as string,
  },
  descSelected: {
    color: 'rgba(4,41,20,0.6)',
  },
  radio: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  radioSelected: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.surfaceInverse as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.surfaceInverse as string,
  },
});
