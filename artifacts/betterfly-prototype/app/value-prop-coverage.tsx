import { View, Text, Pressable, Image, StyleSheet, Platform, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ValuePropCoverageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : Math.max(insets.top, 20);
  const bottomPad = isWeb ? 34 : Math.max(insets.bottom, 20);

  return (
    <LinearGradient colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']} style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '15%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <Image
          source={require('@/assets/images/shield-illustration.png')}
          resizeMode="contain"
          style={styles.heroImage}
        />
        <Text style={styles.title}>
          Build better coverage through your healthy habits and protection
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/value-prop-marketplace')}>
          <Text style={styles.buttonText}>Next</Text>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space.xl,
  },
  heroImage: {
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_WIDTH * 0.8,
    marginBottom: space['3xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 34,
    lineHeight: 42,
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: space.sm,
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
