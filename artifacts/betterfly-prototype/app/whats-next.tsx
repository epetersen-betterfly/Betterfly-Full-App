import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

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

      <Animated.Image
        source={require('@/assets/images/whats-next-butterflies-overlay.png')}
        resizeMode="cover"
        style={[styles.butterfliesOverlay, { opacity: fadeAnim }]}
        pointerEvents="none"
      />

      <View style={{ paddingTop: topPad + space.md }} />

      <Animated.Image
        source={require('@/assets/images/whats-next-confirmation.png')}
        resizeMode="contain"
        style={[styles.bgBuddy, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        pointerEvents="none"
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.title}>That was easy.</Text>

          <Text style={styles.intro}>Here's what's next when you're ready:</Text>

          <BlurView intensity={40} tint="dark" style={styles.card}>
            <View style={styles.checkItem}>
              <View style={styles.checkbox}>
                
              </View>
              <View style={styles.checkTextWrap}>
                <Text style={styles.todoBold}>Add your beneficiaries — 2 min</Text>
              </View>
            </View>

            <View style={styles.checkItem}>
              <View style={styles.checkbox}>
                
              </View>
              <View style={styles.checkTextWrap}>
                <Text style={styles.todoBold}>Select your additional coverage</Text>
              </View>
            </View>

            <View style={styles.checkItem}>
              <View style={styles.checkbox}>
                
              </View>
              <View style={styles.checkTextWrap}>
                <Text style={styles.todoBold}>Schedule your free biomarker lab</Text>
              </View>
            </View>

            <View style={[styles.checkItem, { marginBottom: 0 }]}>
              <View style={styles.checkbox}>
                
              </View>
              <View style={styles.checkTextWrap}>
                <Text style={styles.todoBold}>Explore your rewards</Text>
              </View>
            </View>
          </BlurView>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.buttonText}>Take me to Betterfly</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: space['4xl'],
    paddingBottom: space.lg,
  },
  body: {
    alignItems: 'center',
  },
  bgBuddy: {
    position: 'absolute',
    width: Dimensions.get('window').width * 1.4,
    height: Dimensions.get('window').width * 1.4,
    left: -Dimensions.get('window').width * 0.2,
    alignSelf: 'center',
    top: 20,
    opacity: 1,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space.xs,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingVertical: space['3xl'],
    paddingHorizontal: space['3xl'],
    width: '100%',
    marginBottom: space.md,
    overflow: 'hidden',
  },
  intro: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    marginBottom: space['3xl'],
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: space['3xl'],
  },
  checkIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginTop: 0,
    marginRight: space.lg,
    opacity: 0.5,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: space.lg,
    marginTop: 2,
  },
  checkTextWrap: {
    flex: 1,
  },
  todoBold: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.textInverse as string,
  },
  todoSub: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
  },
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'] },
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
  butterfliesOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
});
