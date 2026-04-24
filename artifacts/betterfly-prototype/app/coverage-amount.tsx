import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, Image, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, borderWidth, iconSize } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';
import AuraSlider from '@/components/AuraSlider';
import { Button } from '@/components/ds/Button';

const INCREMENTS = [50000, 100000, 200000, 500000];
const MONTHLY_COSTS = [0, 8.50, 18.75, 42.00];
const MONTHLY_EXPENSES = 4500;

function formatK(val: number) {
  return val >= 1000 ? `$${val / 1000}k` : `$${val}`;
}

export default function CoverageAmountScreen() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const amount = INCREMENTS[sliderIndex];
  const monthlyCost = MONTHLY_COSTS[sliderIndex];

  const handlePrimary = () => {
    if (amount > 50000) {
      setConfirmOpen(true);
    } else {
      router.push('/insurance-addons');
    }
  };

  const confirmCoverage = () => {
    setConfirmOpen(false);
    router.push('/insurance-addons');
  };
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-amount" />
      </View>

      <Animated.View style={[styles.contentWrap, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>So how much is enough?</Text>

        <View style={styles.sliderSection}>

          <View style={styles.sliderContainer}>
            <Text style={styles.sliderValue}>{formatK(amount)}</Text>
            <AuraSlider
              value={sliderIndex}
              min={0}
              max={INCREMENTS.length - 1}
              step={1}
              onValueChange={(val) => setSliderIndex(Math.round(val))}
              onDark
            />
            <View style={styles.sliderRange}>
              {INCREMENTS.map((inc) => (
                <Text key={inc} style={styles.rangeText}>{formatK(inc)}</Text>
              ))}
            </View>
            <Text style={styles.sliderHelper}>
              That's roughly{' '}
              <Text style={styles.sliderHelperBold}>{Math.round(amount / MONTHLY_EXPENSES)} months</Text>
              {' '}of your family's expenses covered.
            </Text>
          </View>

          <View style={styles.costCard}>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>{monthlyCost > 0 ? 'Additional coverage' : 'Employer-paid coverage'}</Text>
              <Text style={styles.costValue}>{monthlyCost > 0 ? formatK(amount - 50000) : formatK(amount)}</Text>
            </View>
            <View style={styles.costDivider} />
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Monthly cost</Text>
              <Text style={styles.costHighlight}>{monthlyCost > 0 ? <><Text style={styles.costHighlightMuted}>starting at </Text>{`$${monthlyCost.toFixed(2)}/mo`}</> : '$0'}</Text>
            </View>
          </View>

          <Text style={styles.subtitle}>
            Remember, your employer covered the first $50,000. If you want more peace of mind, you can increase it yourself — straight from your paycheck, no medical exam needed. You have 30 days to decide.
          </Text>

        </View>
      </ScrollView>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        {amount > 50000 && (
          <>
            <LinearGradient
              colors={['rgba(5,54,34,0)', 'rgba(5,54,34,0.85)', '#053622']}
              locations={[0, 0.6, 1]}
              style={styles.footerFade}
              pointerEvents="none"
            />
            <Image
              source={require('@/assets/images/glow-ellipse.png')}
              style={styles.buttonGlow}
              pointerEvents="none"
            />
            <Text style={styles.footerNote}>No commitment yet, but activating within 30 days means a lower monthly rate.</Text>
          </>
        )}
        <Pressable
          style={styles.button}
          onPress={handlePrimary}
        >
          <Text style={styles.buttonText}>{amount > 50000 ? 'Activate later' : '$50k is fine for now'}</Text>
        </Pressable>
      </View>

      <Modal visible={confirmOpen} transparent animationType="slide" statusBarTranslucent onRequestClose={() => setConfirmOpen(false)}>
        <View style={styles.modalRoot}>
          <Pressable style={styles.modalBackdropFill} onPress={() => setConfirmOpen(false)} accessibilityLabel="Dismiss" />
          <View style={[styles.modalCard, { paddingBottom: Math.max(bottomPad, space['3xl']) }]}>
            <View style={styles.modalHandleRow}>
              <Text style={[textStyles.h3, styles.modalTitle]}>Confirm your coverage</Text>
              <Pressable onPress={() => setConfirmOpen(false)} hitSlop={12} accessibilityLabel="Close">
                <Feather name="x" size={iconSize.md} color={Colors.iconSecondary as string} />
              </Pressable>
            </View>
            <Text style={styles.modalLead}>
              You're adding {formatK(amount - 50000)} of additional coverage on top of your employer-paid $50k.
            </Text>
            <View style={styles.modalSummary}>
              <View style={styles.modalRow}>
                <Text style={styles.modalRowLabel}>Total coverage</Text>
                <Text style={styles.modalRowValue}>{formatK(amount)}</Text>
              </View>
              <View style={styles.modalRowDivider} />
              <View style={styles.modalRow}>
                <Text style={styles.modalRowLabel}>Monthly cost</Text>
                <Text style={styles.modalRowHighlight}><Text style={styles.modalRowHighlightMuted}>starting at </Text>{`$${monthlyCost.toFixed(2)}/mo`}</Text>
              </View>
            </View>
            <Text style={styles.modalHint}>Comes straight out of your paycheck. You can activate this anytime during the next 30 days.</Text>
            <View style={styles.modalActions}>
              <Button title="Cancel" variant="ghost" onPress={() => setConfirmOpen(false)} />
              <Button title="Remind me to activate later" onPress={confirmCoverage} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  contentWrap: { flex: 1 },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['6xl'],
    paddingBottom: space['4xl'],
  },
  tagBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.amber[400],
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: space['2xl'],
  },
  tagBadgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A1A00',
  },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['3xl'],
  },
  buddyCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: { width: 52, height: 52 },
  speechBubble: {
    flex: 1,
    backgroundColor: Colors.alpha.white12,
    borderRadius: radius.lg,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[200],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  sliderSection: {
    gap: space['2xl'],
  },
  sliderLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sliderContainer: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: space['3xl'],
    gap: space.xs,
  },
  sliderValue: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  sliderRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderHelper: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginTop: space.lg,
  },
  sliderHelperBold: {
    fontFamily: fontFamily.semibold,
    color: Colors.textInverse as string,
  },
  rangeText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
  },
  costCard: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: space['3xl'],
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  costDivider: {
    height: 1,
    backgroundColor: Colors.alpha.white10,
    marginVertical: space.xl,
  },
  costLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  costValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  costHighlight: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.green[400],
  },
  costHighlightMuted: {
    color: '#FFFFFF',
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
  },
  dynamicCopyContainer: {
    alignItems: 'center',
    marginTop: space['2xl'],
  },
  dynamicCopySmall: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[400],
    textAlign: 'center',
  },
  dynamicCopyHighlight: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    lineHeight: 36,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['3xl'],
    zIndex: 2,
    overflow: 'visible' },
  footerFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -60,
    bottom: 0,
  },
  buttonGlow: {
    position: 'absolute',
    width: Dimensions.get('window').width * 1.4,
    height: 280,
    left: -Dimensions.get('window').width * 0.2,
    bottom: -110,
    opacity: 0.9,
  },
  footerNote: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
    textAlign: 'center',
    marginBottom: space.lg,
  },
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
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalBackdropFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.surfaceOverlay as string,
  },
  modalCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderTopLeftRadius: radius.modal,
    borderTopRightRadius: radius.modal,
    paddingHorizontal: space['4xl'],
    paddingTop: space['4xl'],
    borderWidth: borderWidth.default,
    borderColor: Colors.borderSubtle as string,
    gap: space['2xl'],
  },
  modalHandleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  modalTitle: { flex: 1, color: Colors.textPrimary as string, paddingRight: space['2xl'] },
  modalLead: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 22,
    color: Colors.textSecondary as string,
  },
  modalSummary: {
    backgroundColor: Colors.surfaceDefault as string,
    borderRadius: radius.md,
    padding: space['2xl'],
    gap: space.md,
  },
  modalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalRowLabel: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textTertiary as string },
  modalRowValue: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textPrimary as string },
  modalRowHighlight: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: Colors.green[700] as string },
  modalRowHighlightMuted: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textTertiary as string },
  modalRowDivider: { height: 1, backgroundColor: Colors.borderSubtle as string },
  modalHint: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textTertiary as string, lineHeight: 20 },
  modalActions: { gap: space.md, marginTop: space.md },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
