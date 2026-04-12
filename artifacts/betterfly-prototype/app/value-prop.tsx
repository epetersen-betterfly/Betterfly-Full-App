import { View, Text, Pressable, ScrollView, Image, StyleSheet, Platform, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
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

  return (
    <LinearGradient colors={darkGradient.colors} locations={darkGradient.locations} style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="value-prop" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Image
          source={require('@/assets/images/value-prop-shield.png')}
          resizeMode="contain"
          style={styles.heroImage}
        />
        <Text style={styles.title}>
          Here's how Betterfly works differently
        </Text>
        <Text style={styles.body}>
          Most insurance waits for something to go wrong. We actually want you to stay healthy.{'\n\n'}The healthier you get, the better your coverage, and the more we reward you for it with real rewards.*
        </Text>
        <Text style={styles.footnote}>
          *Betterfly users have earned over a quarter of a billion dollars in life insurance through their healthy habits
        </Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/signup')}>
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
