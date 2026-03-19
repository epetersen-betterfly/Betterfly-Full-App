import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

function FloatingShape({
  color, x, y, size, rotation, shape,
}: {
  color: string; x: number; y: number; size: number; rotation?: number;
  shape: 'butterfly' | 'petal' | 'dot';
}) {
  if (shape === 'dot') {
    return (
      <View style={[floatStyles.dot, {
        left: `${x}%`, top: `${y}%`,
        width: size, height: size, borderRadius: size / 2,
        backgroundColor: color,
      }]} />
    );
  }

  if (shape === 'petal') {
    return (
      <View style={[floatStyles.shape, {
        left: `${x}%`, top: `${y}%`,
        transform: [{ rotate: `${rotation || 0}deg` }],
      }]}>
        <View style={{
          width: size, height: size * 1.4,
          borderRadius: size / 2,
          backgroundColor: color,
          transform: [{ rotate: '15deg' }],
        }} />
      </View>
    );
  }

  return (
    <View style={[floatStyles.shape, {
      left: `${x}%`, top: `${y}%`,
      transform: [{ rotate: `${rotation || 0}deg` }],
    }]}>
      <View style={{ flexDirection: 'row', gap: -size * 0.3 }}>
        <View style={{
          width: size, height: size * 1.2,
          borderTopLeftRadius: size,
          borderTopRightRadius: size * 0.2,
          borderBottomLeftRadius: size * 0.2,
          borderBottomRightRadius: size,
          backgroundColor: color,
          transform: [{ rotate: '-25deg' }],
        }} />
        <View style={{
          width: size, height: size * 1.2,
          borderTopLeftRadius: size * 0.2,
          borderTopRightRadius: size,
          borderBottomLeftRadius: size,
          borderBottomRightRadius: size * 0.2,
          backgroundColor: color,
          transform: [{ rotate: '25deg' }],
          opacity: 0.8,
        }} />
      </View>
    </View>
  );
}

function ButterflyLogo() {
  return (
    <View style={logoStyles.container}>
      <View style={logoStyles.wingRow}>
        <LinearGradient
          colors={[Colors.lime[400], Colors.green[500]]}
          style={logoStyles.leftWing}
        />
        <LinearGradient
          colors={[Colors.teal[400], Colors.green[400]]}
          style={logoStyles.rightWing}
        />
      </View>
    </View>
  );
}

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <LinearGradient
      colors={[Colors.green[950], Colors.forest[950], Colors.green[900]]}
      locations={[0, 0.5, 1]}
      style={[styles.container, { paddingTop: topPad, paddingBottom: bottomPad + space['3xl'] }]}
    >
      <FloatingShape shape="butterfly" color={Colors.teal[400]} x={5} y={3} size={14} rotation={-20} />
      <FloatingShape shape="petal" color="#FF6B8A" x={35} y={2} size={10} rotation={30} />
      <FloatingShape shape="petal" color="#FF8A65" x={85} y={8} size={12} rotation={-45} />
      <FloatingShape shape="butterfly" color={Colors.teal[300]} x={75} y={20} size={10} rotation={15} />
      <FloatingShape shape="butterfly" color="#A78BFA" x={10} y={55} size={16} rotation={-10} />
      <FloatingShape shape="petal" color="#FF6B8A" x={40} y={58} size={8} rotation={45} />
      <FloatingShape shape="butterfly" color={Colors.teal[400]} x={82} y={62} size={18} rotation={20} />
      <FloatingShape shape="petal" color={Colors.lime[400]} x={3} y={72} size={14} rotation={-30} />
      <FloatingShape shape="dot" color={Colors.lime[400]} x={20} y={73} size={4} />
      <FloatingShape shape="dot" color={Colors.lime[500]} x={55} y={78} size={3} />
      <FloatingShape shape="dot" color={Colors.lime[400]} x={35} y={71} size={3} />
      <FloatingShape shape="dot" color={Colors.lime[500]} x={70} y={76} size={4} />
      <FloatingShape shape="dot" color={Colors.lime[400]} x={45} y={82} size={3} />
      <FloatingShape shape="dot" color={Colors.lime[500]} x={15} y={80} size={3} />

      <View style={styles.content}>
        <ButterflyLogo />

        <Text style={styles.title}>Welcome to{'\n'}Betterfly</Text>

        <Text style={styles.subtitle}>
          Turn your healthy habits into rewards & get incentivized to use and upgrade your benefits and insurances.
        </Text>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.outlineButton, pressed && styles.outlineButtonPressed]}
          onPress={() => router.push('/signup')}
        >
          <Text style={styles.outlineButtonText}>I already have an account</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.solidButton, pressed && styles.solidButtonPressed]}
          onPress={() => router.push('/signup')}
        >
          <Text style={styles.solidButtonText}>Get Started</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: space['4xl'],
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: space['2xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    lineHeight: fontSize['4xl'] * 0.95,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['4xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
    color: Colors.alpha.white60,
    textAlign: 'center',
    maxWidth: 300,
  },
  footer: {
    gap: space.lg,
  },
  outlineButton: {
    height: 52,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: Colors.alpha.white40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonPressed: {
    backgroundColor: Colors.alpha.white10,
  },
  outlineButtonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  solidButton: {
    height: 52,
    borderRadius: radius.full,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidButtonPressed: {
    backgroundColor: '#F0F0F0',
  },
  solidButtonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.green[950],
  },
});

const floatStyles = StyleSheet.create({
  shape: {
    position: 'absolute',
    zIndex: 1,
  },
  dot: {
    position: 'absolute',
    zIndex: 1,
    opacity: 0.6,
  },
});

const logoStyles = StyleSheet.create({
  container: {
    marginBottom: space['5xl'],
    alignItems: 'center',
  },
  wingRow: {
    flexDirection: 'row',
    gap: -8,
  },
  leftWing: {
    width: 32,
    height: 40,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 28,
    transform: [{ rotate: '-15deg' }],
  },
  rightWing: {
    width: 32,
    height: 40,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 4,
    transform: [{ rotate: '15deg' }],
  },
});
