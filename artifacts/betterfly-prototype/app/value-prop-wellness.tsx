import { View, Text, Pressable, Image, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

function ButterflyIcon({ color1, color2, size }: { color1: string; color2: string; size: number }) {
  const wingSize = size * 0.42;
  const wingRadius = wingSize * 0.38;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ flexDirection: 'row', gap: size * 0.04 }}>
        <View style={{ alignItems: 'flex-end', gap: size * 0.04 }}>
          <View style={{ width: wingSize, height: wingSize, borderRadius: wingRadius, backgroundColor: color1, opacity: 0.9 }} />
          <View style={{ width: wingSize * 0.75, height: wingSize * 0.75, borderRadius: wingRadius * 0.75, backgroundColor: color2 }} />
        </View>
        <View style={{ alignItems: 'flex-start', gap: size * 0.04 }}>
          <View style={{ width: wingSize, height: wingSize, borderRadius: wingRadius, backgroundColor: color1, opacity: 0.9 }} />
          <View style={{ width: wingSize * 0.75, height: wingSize * 0.75, borderRadius: wingRadius * 0.75, backgroundColor: color2 }} />
        </View>
      </View>
    </View>
  );
}

export default function ValuePropWellnessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : Math.max(insets.top, 20);
  const bottomPad = isWeb ? 34 : Math.max(insets.bottom, 20);

  return (
    <LinearGradient colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']} style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '4%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.butterfliesRow}>
          <View style={styles.butterflyItem}>
            <View style={styles.glowGreen}>
              <Image
                source={require('@/assets/images/butterfly-body.png')}
                resizeMode="contain"
                style={styles.butterflyImage}
              />
            </View>
            <Text style={styles.butterflyLabel}>Body</Text>
          </View>
          <View style={styles.butterflyItem}>
            <ButterflyIcon color1="#C4B5FD" color2="#93A3F8" size={120} />
            <Text style={styles.butterflyLabel}>Mind</Text>
          </View>
          <View style={styles.butterflyItem}>
            <ButterflyIcon color1="#FCD34D" color2="#F59E0B" size={120} />
            <Text style={styles.butterflyLabel}>Finance</Text>
          </View>
        </View>

        <Text style={styles.title}>
          Betterflies are a measure of all aspects of wellness and unlock rewards
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/value-prop')}>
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
  butterfliesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: space['4xl'],
  },
  butterflyItem: {
    alignItems: 'center',
    gap: space.md,
  },
  butterflyImage: {
    width: 120,
    height: 120,
  },
  glowGreen: {
    shadowColor: '#5DD55D',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
  },
  butterflyLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: '#FFFFFF',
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
