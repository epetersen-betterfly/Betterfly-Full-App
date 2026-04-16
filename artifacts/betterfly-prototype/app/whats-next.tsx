import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function WhatsNextScreen() {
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

      <ScrollView
        style={{ flex: 1, marginTop: topPad + space.md }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.title}>That was easy.{'\n'}Here's what's next.</Text>

          <View style={styles.card}>
            <Text style={styles.intro}>A few things to do when you're ready:</Text>

            <View style={styles.todoItem}>
              <Text style={styles.todoBold}>Add your beneficiaries</Text>
              <Text style={styles.todoSub}>— takes 2 minutes</Text>
            </View>

            <View style={styles.todoItem}>
              <Text style={styles.todoBold}>Explore your rewards</Text>
              <Text style={styles.todoSub}>— see what you can earn</Text>
            </View>

            <View style={styles.todoItemLast}>
              <Text style={styles.todoBold}>Check your coverage summary</Text>
              <Text style={styles.todoSub}>— in language you'll actually understand</Text>
            </View>
          </View>

          <Text style={styles.buddyText}>
            Oh, and one more thing. Hi. I'm Buddy. I've kind of been here the whole time. I'm your guide to all things Betterfly — your coverage, your rewards, your health. Whenever you have a question, I'm one tap away.
          </Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.buttonText}>Take me to Betterfly</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
    paddingBottom: space['3xl'],
  },
  body: {
    alignItems: 'center',
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingVertical: space['3xl'],
    paddingHorizontal: space['3xl'],
    width: '100%',
    marginBottom: space.md,
  },
  intro: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  todoItem: {
    alignItems: 'center',
    marginBottom: space['3xl'],
  },
  todoItemLast: {
    alignItems: 'center',
  },
  todoBold: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.textInverse as string,
    textAlign: 'center',
  },
  todoSub: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
  },
  buddyText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 22,
    color: Colors.neutral[400],
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: space['3xl'],
    paddingHorizontal: space.md,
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
