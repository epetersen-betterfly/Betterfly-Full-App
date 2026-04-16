import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const DEPENDENTS = [
  { initial: 'S', name: 'Sarah', relation: 'Child' },
  { initial: 'M', name: 'Mark', relation: 'Spouse' },
];

export default function AssignBeneficiariesScreen() {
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
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '25%' }]} />
        </View>

        <View style={styles.buddyRow}>
          <View style={styles.buddyAvatar}>
            <Image
              source={require('@/assets/images/buddy-nav.png')}
              resizeMode="contain"
              style={styles.buddyImg}
            />
          </View>
          <View style={styles.bubble}>
            <Text style={styles.bubbleText}>Let's activate your insurance!</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.title}>Add your{'\n'}dependents</Text>
          <Text style={styles.subtitle}>
            Activating your insurance requires that we confirm this is correct.
          </Text>

          <View style={styles.list}>
            {DEPENDENTS.map((d) => (
              <View key={d.name} style={styles.card}>
                {d.initial === 'S' ? (
                  <Image
                    source={require('@/assets/images/dependent-avatar.png')}
                    resizeMode="contain"
                    style={styles.avatarImage}
                  />
                ) : (
                  <View style={styles.avatar}>
                    <View style={styles.avatarGlow} />
                    <Text style={styles.avatarInitial}>{d.initial}</Text>
                  </View>
                )}
                <View style={styles.cardText}>
                  <Text style={styles.cardName}>{d.name}</Text>
                  <Text style={styles.cardRelation}>{d.relation}</Text>
                </View>
              </View>
            ))}
          </View>

          <Pressable style={styles.addRow}>
            <Text style={styles.addText}>Add a dependent</Text>
            <Feather name="plus" size={18} color={Colors.textInverse as string} />
          </Pressable>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: {
    paddingHorizontal: space['4xl'],
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.lime[400],
  },
  buddyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginTop: space['3xl'],
  },
  buddyAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  buddyImg: { width: 36, height: 36 },
  bubble: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.full,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
  },
  bubbleText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  scrollContent: {
    paddingHorizontal: space['4xl'],
    paddingTop: space['5xl'],
    paddingBottom: space['3xl'],
    flexGrow: 1,
  },
  body: { width: '100%' },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space.xl,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 22,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  list: { gap: space.xl },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 28,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.xl,
  },
  avatarWrap: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 64,
    height: 64,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#14512E',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarGlow: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    bottom: -10,
    right: -10,
    backgroundColor: '#7FE26B',
    opacity: 0.85,
  },
  avatarInitial: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize['xl'],
    color: Colors.textInverse as string,
    zIndex: 2,
  },
  cardText: { flex: 1 },
  cardName: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  cardRelation: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
    marginTop: 4,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    marginTop: space['3xl'],
  },
  addText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
  footer: { paddingHorizontal: space['4xl'] },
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
