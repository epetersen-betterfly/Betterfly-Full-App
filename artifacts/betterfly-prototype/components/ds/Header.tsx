import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, componentHeight } from '@/constants/spacing';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  rightAction?: {
    icon: keyof typeof Feather.glyphMap;
    onPress: () => void;
  };
  transparent?: boolean;
}

export function Header({ title, showBack = true, rightAction, transparent = false }: HeaderProps) {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPadding = isWeb ? 67 : insets.top;

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }, !transparent && styles.solid]}>
      <View style={styles.row}>
        {showBack ? (
          <Pressable onPress={handleBack} style={styles.iconButton} hitSlop={8}>
            <Feather name="chevron-left" size={24} color={Colors.iconPrimary as string} />
          </Pressable>
        ) : (
          <View style={styles.iconSpacer} />
        )}
        {title && <Text style={styles.title} numberOfLines={1}>{title}</Text>}
        {rightAction ? (
          <Pressable onPress={rightAction.onPress} style={styles.iconButton} hitSlop={8}>
            <Feather name={rightAction.icon} size={24} color={Colors.iconPrimary as string} />
          </Pressable>
        ) : (
          <View style={styles.iconSpacer} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  solid: {
    backgroundColor: Colors.surfaceDefault as string,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space['2xl'],
    height: componentHeight.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
  },
  iconSpacer: {
    width: 44,
    height: 44,
  },
  title: {
    flex: 1,
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
    textAlign: 'center',
    marginHorizontal: space.md,
  },
});
