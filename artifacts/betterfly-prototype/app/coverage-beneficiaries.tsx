import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

const DEPENDENTS = [
  { initial: 'S', name: 'Sarah', relationship: 'Child' },
  { initial: 'M', name: 'Mark', relationship: 'Spouse' },
];

export default function CoverageBeneficiariesScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="coverage-beneficiaries" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.tagBadge}>
          <Text style={styles.tagBadgeText}>Net new screen / Design in progress</Text>
        </View>

        <Text style={styles.title}>Add your dependents</Text>
        <Text style={styles.subtitle}>
          Activating your insurance requires that we confirm this is correct.
        </Text>

        <View style={styles.cardList}>
          {DEPENDENTS.map((dep, i) => (
            <View key={i} style={styles.card}>
              <View style={styles.cardInner}>
                <LinearGradient
                  colors={['#56C6A0', '#7DD3B0', '#A8E6CF']}
                  style={styles.avatarCircle}
                >
                  <Text style={styles.avatarText}>{dep.initial}</Text>
                </LinearGradient>
                <View style={styles.cardContent}>
                  <Text style={styles.cardName}>{dep.name}</Text>
                  <Text style={styles.cardRelationship}>{dep.relationship}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <Pressable style={styles.addButton}>
          <Text style={styles.addButtonText}>Add a dependent  +</Text>
        </Pressable>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={styles.button}
          onPress={() => router.push('/insurance-addons')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['4xl'], paddingBottom: 140 },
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
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  cardList: { gap: space['2xl'] },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: '#1A3A1A',
  },
  cardContent: {
    flex: 1,
    gap: 2,
  },
  cardName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  cardRelationship: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  addButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: space['4xl'],
  },
  addButtonText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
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
