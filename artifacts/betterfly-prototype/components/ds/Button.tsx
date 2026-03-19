import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { radius, space } from '@/constants/spacing';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: keyof typeof Feather.glyphMap;
  iconRight?: keyof typeof Feather.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

const sizeConfig: Record<ButtonSize, { height: number; px: number; fs: number; iconSize: number }> = {
  sm: { height: 36, px: space.lg, fs: fontSize.sm, iconSize: 16 },
  md: { height: 48, px: space['3xl'], fs: fontSize.base, iconSize: 18 },
  lg: { height: 56, px: space['4xl'], fs: fontSize.base, iconSize: 20 },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled = false,
  loading = false,
  fullWidth = true,
}: ButtonProps) {
  const config = sizeConfig[size];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const getColors = (pressed: boolean) => {
    const isDisabled = disabled || loading;
    switch (variant) {
      case 'primary':
        return {
          bg: isDisabled ? Colors.interactivePrimaryDisabled : pressed ? Colors.green[800] : Colors.interactivePrimaryDefault,
          text: Colors.interactivePrimaryOnDefault,
          border: 'transparent',
        };
      case 'secondary':
        return {
          bg: isDisabled ? Colors.surfaceDisabled : pressed ? Colors.sand[300] : Colors.surfaceSecondary,
          text: isDisabled ? Colors.textDisabled : Colors.textPrimary,
          border: 'transparent',
        };
      case 'outline':
        return {
          bg: pressed ? Colors.neutral[50] : 'transparent',
          text: isDisabled ? Colors.interactivePrimaryDisabled : Colors.textPrimary,
          border: isDisabled ? Colors.borderDisabled : Colors.borderDefault,
        };
      case 'ghost':
        return {
          bg: pressed ? Colors.alpha.black5 : 'transparent',
          text: isDisabled ? Colors.interactivePrimaryDisabled : Colors.textPrimary,
          border: 'transparent',
        };
      case 'danger':
        return {
          bg: isDisabled ? Colors.interactivePrimaryDisabled : pressed ? Colors.red[700] : Colors.interactiveDangerDefault,
          text: Colors.interactivePrimaryOnDefault,
          border: 'transparent',
        };
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => {
        const colors = getColors(pressed);
        return [
          styles.base,
          {
            height: config.height,
            paddingHorizontal: config.px,
            backgroundColor: colors.bg,
            borderColor: colors.border,
            borderWidth: variant === 'outline' ? 1 : 0,
          },
          fullWidth && styles.fullWidth,
          pressed && { transform: [{ scale: 0.98 }] },
        ];
      }}
    >
      {({ pressed }) => {
        const colors = getColors(pressed);
        return (
          <View style={styles.content}>
            {loading ? (
              <ActivityIndicator size="small" color={colors.text} />
            ) : (
              <>
                {icon && <Feather name={icon} size={config.iconSize} color={colors.text} style={{ marginRight: space.md }} />}
                <Text style={[styles.label, { fontSize: config.fs, color: colors.text }]}>{title}</Text>
                {iconRight && <Feather name={iconRight} size={config.iconSize} color={colors.text} style={{ marginLeft: space.md }} />}
              </>
            )}
          </View>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: fontFamily.semibold,
  },
});
