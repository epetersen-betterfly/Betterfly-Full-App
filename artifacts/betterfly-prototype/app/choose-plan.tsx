import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const PLANS = [
  {
    id: 'essential',
    name: 'Essential',
    price: '$4.50/pay',
    description: 'Core accident coverage. ER visits, fractures, dislocations.',
  },
  {
    id: 'enhanced',
    name: 'Enhanced',
    price: '$7.80/pay',
    description: 'Higher payouts + physical therapy + hospital stays.',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$12.30/pay',
    description: 'Maximum coverage. Includes wellness benefit + organized sports.',
  },
];

function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <View style={stepStyles.wrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[stepStyles.segment, i < current && stepStyles.segmentFilled, i >= current && stepStyles.segmentEmpty]} />
      ))}
    </View>
  );
}

function PlanCard({ plan, selected, onSelect }: { plan: typeof PLANS[0]; selected: boolean; onSelect: () => void }) {
  if (selected) {
    return (
      <Pressable onPress={onSelect}>
        <LinearGradient
          colors={[Colors.green[400], Colors.lime[400], Colors.green[300]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={planStyles.card}
        >
          <View style={planStyles.cardContent}>
            <View style={planStyles.cardHeader}>
              <Text style={[planStyles.name, planStyles.nameSelected]}>{plan.name}</Text>
              <Text style={[planStyles.price, planStyles.priceSelected]}>{plan.price}</Text>
            </View>
            <Text style={[planStyles.desc, planStyles.descSelected]}>{plan.description}</Text>
          </View>
          <View style={planStyles.radioSelected}>
            <View style={planStyles.radioInner} />
          </View>
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable style={planStyles.card} onPress={onSelect}>
      <View style={planStyles.cardContent}>
        <View style={planStyles.cardHeader}>
          <Text style={planStyles.name}>{plan.name}</Text>
          <Text style={planStyles.price}>{plan.price}</Text>
        </View>
        <Text style={planStyles.desc}>{plan.description}</Text>
      </View>
      <View style={planStyles.radio} />
    </Pressable>
  );
}

export default function ChoosePlanScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 20 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const [selectedPlan, setSelectedPlan] = useState('enhanced');

  const selected = PLANS.find(p => p.id === selectedPlan);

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
          <StepProgress current={1} total={5} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.stepCardWrap}>
          <View style={styles.stepCard}>
            <Text style={styles.stepLabel}>Step 1 of 5</Text>
            <Text style={styles.stepTitle}>Choose your plan</Text>
          </View>
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            style={styles.buddyIcon}
            resizeMode="contain"
          />
        </View>

        <View style={styles.planList}>
          {PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              selected={selectedPlan === plan.id}
              onSelect={() => setSelectedPlan(plan.id)}
            />
          ))}
        </View>

        <View style={styles.premiumInfo}>
          <Text style={styles.premiumInfoTitle}>About your premium</Text>
          <View style={styles.premiumInfoRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
            <Text style={styles.premiumInfoText}>
              Premiums are deducted per pay period (pre-tax). You can change plans during open enrollment.
            </Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable
          style={({ pressed }) => [styles.continueBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/health-checkup')}
        >
          <Text style={styles.continueBtnText}>Continue with {selected?.name}</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
  scroll: {
    flex: 1,
  },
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
    marginBottom: 0,
  },
  stepLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  stepTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textInverse as string,
  },
  buddyIcon: {
    width: 40,
    height: 40,
    marginTop: -12,
    marginLeft: space['2xl'],
  },
  planList: {
    gap: space['2xl'],
    marginBottom: space['3xl'],
  },
  premiumInfo: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space.lg,
  },
  premiumInfoTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  premiumInfoRow: {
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
  premiumInfoText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.alpha.white55,
    flex: 1,
  },
  footer: {
    paddingTop: space['3xl'],
    paddingHorizontal: space['3xl'] },
  continueBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.surfaceInverse as string,
  },
  btnPressed: {
    opacity: 0.8,
  },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});

const stepStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  segmentFilled: {
    backgroundColor: Colors.green[400],
  },
  segmentEmpty: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
});

const planStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
  },
  cardContent: {
    flex: 1,
    gap: space.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: space.lg,
  },
  name: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  nameSelected: {
    color: Colors.surfaceInverse as string,
  },
  price: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  priceSelected: {
    color: 'rgba(0,0,0,0.5)',
  },
  desc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.alpha.white55,
  },
  descSelected: {
    color: 'rgba(0,0,0,0.6)',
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
