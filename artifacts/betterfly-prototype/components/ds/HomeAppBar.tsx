import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { useAppState } from '@/context/AppStateContext';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

interface HomeAppBarProps {
  rewardCount?: number;
}

export function HomeAppBar({ rewardCount = 789 }: HomeAppBarProps) {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { rewardReady } = useAppState();

  return (
    <View style={[styles.container, { paddingTop: topPad + space.md }]}>
      <View style={styles.bfCircle}>
        <Text style={styles.bfText}>SJ</Text>
      </View>

      {rewardReady ? (
        <Pressable
          onPress={() => router.push('/(tabs)/rewards')}
          accessibilityRole="button"
          accessibilityLabel="Claim reward"
        >
          <LinearGradient
            colors={['#2D8B4E', '#5CB85C', '#A8E06C', '#D4F542']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.claimPill}
          >
            <Feather name="gift" size={16} color="#1A3A1A" />
            <Text style={styles.claimText}>Claim reward</Text>
          </LinearGradient>
        </Pressable>
      ) : (
        <Pressable
          style={styles.rewardPill}
          onPress={() => router.push('/(tabs)/rewards')}
          accessibilityRole="button"
          accessibilityLabel="Open rewards"
        >
          <Text style={styles.rewardLabel}>Next reward</Text>
          <Image
            source={require('@/assets/images/butterfly-reward.png')}
            resizeMode="contain"
            style={styles.rewardButterfly}
          />
          <Text style={styles.rewardCount}>{rewardCount}</Text>
        </Pressable>
      )}

      <View style={styles.bellWrapper}>
        <Feather name="bell" size={22} color={Colors.iconPrimary as string} />
        <View style={styles.bellDot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space['3xl'],
    paddingBottom: space.md,
    zIndex: 10,
  },
  bfCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: Colors.neutral[300] as string,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bfText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.neutral[400] as string,
  },
  rewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: space['3xl'],
    paddingVertical: space['lg'],
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.neutral[200] as string,
  },
  rewardLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[500] as string,
  },
  rewardButterfly: {
    width: 22,
    height: 22,
  },
  rewardCount: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  claimPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
  },
  claimText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: '#1A3A1A',
  },
  bellWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceDisabled as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.red[400] as string,
    borderWidth: 1.5,
    borderColor: Colors.surfaceDefault as string,
  },
});
