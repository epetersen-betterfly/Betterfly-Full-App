import { View, Text, Pressable, ScrollView, Image, StyleSheet, Platform, Dimensions, Animated, Easing } from 'react-native';
import FadeImage from '@/components/FadeImage';
import { useRouter } from 'expo-router';
import { useRef, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function SolidFoundationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : Math.max(insets.top, 20);
  const bottomPad = isWeb ? 34 : Math.max(insets.bottom, 20);

  const heroFade = useRef(new Animated.Value(0)).current;
  const heroSlide = useRef(new Animated.Value(30)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroFade, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(heroSlide, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(textFade, { toValue: 1, duration: 800, delay: 400, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(textSlide, { toValue: 0, duration: 800, delay: 400, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={darkGradient.colors} locations={darkGradient.locations} style={styles.container}>
      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="solid-foundation" />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Animated.Image
          source={require('@/assets/images/meditating-buddy.png')}
          resizeMode="contain"
          style={[styles.heroImage, { opacity: heroFade, transform: [{ translateY: heroSlide }] }]}
        />
        <Animated.View style={{ opacity: textFade, transform: [{ translateY: textSlide }] }}>
          <Text style={styles.title}>It all starts with peace of mind.</Text>
          <Text style={styles.body}>
            Actually understanding what you're covered for is half the battle. Let's walk through it. No jargon, promise.
          </Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/review-insurance')}>
          <Text style={styles.buttonText}>Show me</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['2xl'],
  },
  heroImage: {
    width: Dimensions.get('window').width * 0.66,
    height: Dimensions.get('window').width * 0.66,
    marginBottom: space.xl,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 48,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space.xl,
  },
  body: {
    ...textStyles.paragraphRegular,
    color: Colors.alpha.white75,
    textAlign: 'center',
    marginBottom: space.lg,
    lineHeight: 24,
  },
  footer: { paddingHorizontal: space['2xl'], paddingTop: space['3xl'] },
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
