import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import Colors from '@/constants/colors';
import { radius, shadow, space } from '@/constants/spacing';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'outlined' | 'elevated' | 'filled';
  padding?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

const paddingMap = {
  sm: space.lg,
  md: space['2xl'],
  lg: space['3xl'],
};

export function Card({ children, onPress, variant = 'default', padding = 'md', style }: CardProps) {
  const baseStyle: ViewStyle = {
    borderRadius: radius.base,
    padding: paddingMap[padding],
    ...(variant === 'default' && { backgroundColor: '#FFFFFF', ...shadow.small }),
    ...(variant === 'outlined' && { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: Colors.neutral[300] }),
    ...(variant === 'elevated' && { backgroundColor: '#FFFFFF', ...shadow.medium }),
    ...(variant === 'filled' && { backgroundColor: Colors.cream[50] }),
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [baseStyle, pressed && { opacity: 0.95, transform: [{ scale: 0.995 }] }, style]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[baseStyle, style]}>{children}</View>;
}
