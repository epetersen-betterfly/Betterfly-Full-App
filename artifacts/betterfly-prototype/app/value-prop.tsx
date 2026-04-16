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
        <Image
          source={require('@/assets/images/value-prop-shield.png')}
          resizeMode="contain"
          style={styles.heroImage}
        />
        <Animated.View style={{ opacity: textFade, transform: [{ translateY: textSlide }] }}>
          <Image
            source={require('@/assets/images/butterfly-large.png')}
            resizeMode="contain"
            style={styles.butterflyAbove}
          />
          <Text style={styles.title}>
            Here's how Betterfly works differently
          </Text>
          <Text style={styles.body}>
{"Most insurance waits for something to go wrong. We actually want you to stay healthy.\n\nThe healthier you get, the better your coverage — and the more we reward you for it. Like real rewards.* That's not a coincidence. That's the whole idea."}
          </Text>
          <Text style={styles.footnote}>
            *Betterfly users have earned over a quarter of a billion dollars in life insurance through their healthy habits
          </Text>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/staying-healthy')}>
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
  butterflyAbove: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: space.lg,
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
    paddingTop: space.xl,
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
});
