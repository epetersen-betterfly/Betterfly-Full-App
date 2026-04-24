import { View, Text, Pressable, ScrollView, Image, StyleSheet, Platform, Dimensions, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { useRef, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';


export default function ValuePropScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : Math.max(insets.top, 20);
  const bottomPad = isWeb ? 34 : Math.max(insets.bottom, 20);

  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(textFade, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(textSlide, { toValue: 0, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={darkGradient.colors} locations={darkGradient.locations} style={styles.container}>
      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="value-prop" />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Animated.Image
          source={require('@/assets/images/value-prop-shield.png')}
          resizeMode="contain"
          style={[styles.heroImage, { opacity: textFade, transform: [{ translateY: textSlide }] }]}
        />
        <Animated.View style={{ opacity: textFade, transform: [{ translateY: textSlide }] }}>
          <Text style={styles.title}>
            Okay. Now, here's what Betterfly actually does.
          </Text>
          <Text style={styles.body}>
{"While most benefits sit there until something goes wrong, we actually reward you for staying healthy — with better coverage, real rewards, and tools to stay healthy."}
          </Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => router.push('/solid-foundation')}>
          <Text style={styles.buttonText}>Got it, let's go</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: { paddingHorizontal: space['4xl'] },
  skipRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingBottom: space.sm,
  },
  skipText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  progressArea: {
    paddingHorizontal: space['2xl'],
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['2xl'],
  },
  heroImage: {
    width: Dimensions.get('window').width * 0.936,
    height: Dimensions.get('window').width * 0.936,
    marginBottom: -50,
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
  footnote: {
    ...textStyles.paragraphRegular,
    fontSize: fontSize.xs,
    lineHeight: 18,
    color: Colors.alpha.white40,
    textAlign: 'center',
    marginTop: space.md,
  },
  footer: {
    paddingHorizontal: space['2xl'],
    paddingTop: space['3xl'],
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
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
