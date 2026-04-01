import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

function ShieldIcon() {
  return (
    <View style={shieldStyles.container}>
      <View style={shieldStyles.glow} />
      <View style={shieldStyles.shield}>
        <LinearGradient
          colors={['#7DD8C0', '#A8E8D8', '#5BC4B0']}
          style={shieldStyles.shieldGradient}
        >
          <Feather name="users" size={28} color="#1a3a2a" />
        </LinearGradient>
      </View>
      <View style={shieldStyles.badge2x}>
        <Text style={shieldStyles.badge2xText}>2x</Text>
      </View>
      <View style={[shieldStyles.butterfly, { top: -8, right: -4 }]}>
        <View style={shieldStyles.bfWing1} />
        <View style={shieldStyles.bfWing2} />
      </View>
      <View style={[shieldStyles.butterfly, { top: 20, left: -20 }]}>
        <View style={[shieldStyles.bfWing1, { width: 12, height: 12 }]} />
        <View style={[shieldStyles.bfWing2, { width: 12, height: 12 }]} />
      </View>
      <View style={[shieldStyles.leafDot, { bottom: 10, left: -10 }]} />
      <View style={[shieldStyles.leafDot, { bottom: 40, right: -16 }]} />
    </View>
  );
}

const shieldStyles = StyleSheet.create({
  container: {
    width: 180,
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(93, 213, 170, 0.25)',
  },
  shield: {
    width: 90,
    height: 100,
    borderRadius: 20,
    overflow: 'hidden',
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
  },
  shieldGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
  },
  badge2x: {
    position: 'absolute',
    bottom: 24,
    right: 30,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.lime[400],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#042914',
  },
  badge2xText: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
    color: '#042914',
  },
  butterfly: {
    position: 'absolute',
    flexDirection: 'row',
    gap: 2,
  },
  bfWing1: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#A8E84C',
  },
  bfWing2: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#5DD55D',
  },
  leafDot: {
    position: 'absolute',
    width: 10,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#5DD55D',
    opacity: 0.6,
  },
});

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
          <View style={[styles.progressBarFill, { width: '6%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <ShieldIcon />
        <Text style={styles.title}>
          Build better coverage through your healthy habits and protection
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/signup')}>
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
    gap: space['4xl'],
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
