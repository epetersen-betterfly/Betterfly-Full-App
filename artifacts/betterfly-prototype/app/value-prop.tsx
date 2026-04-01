import { View, Text, Pressable, ScrollView, Image, StyleSheet, Platform, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/colors';
import { fontFamily, textStyles } from '@/constants/typography';
import { space } from '@/constants/spacing';

export default function ValuePropScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : Math.max(insets.top, 20);
  const bottomPad = isWeb ? 34 : Math.max(insets.bottom, 20);

  return (
    <LinearGradient colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']} style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '5%' }]} />
        </View>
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
          Most insurance waits for something to go wrong. We actually want you to stay healthy.
        </Text>
        <Text style={styles.body}>
          The healthier you get, the better your coverage — and the more we reward you for it. Like real rewards.* That's not a coincidence. That's the whole idea.
        </Text>
        <Text style={styles.footnote}>
          *Betterfly users have earned over a quarter of a billion dollars in life insurance through their healthy habits
        </Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/value-prop-wellness')}>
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
  progressBarTrack: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 2,
  },
  progressBarFill: {
    height: 4,
    backgroundColor: Colors.lime[400],
    borderRadius: 2,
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
    marginBottom: space.lg,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 58,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space.xl,
  },
  body: {
    ...textStyles.paragraphRegular,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    marginBottom: space.lg,
    lineHeight: 24,
  },
  footnote: {
    ...textStyles.paragraphRegular,
    fontSize: 12,
    lineHeight: 18,
    color: 'rgba(255,255,255,0.45)',
    textAlign: 'center',
    marginTop: space.md,
  },
  footer: {
    paddingHorizontal: space['2xl'],
    paddingTop: space.xl,
  },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
