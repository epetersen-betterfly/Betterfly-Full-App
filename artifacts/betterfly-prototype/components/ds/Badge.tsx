import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { radius, space } from '@/constants/spacing';

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: Colors.emerald[100], text: Colors.emerald[800] },
  warning: { bg: Colors.amber[100], text: Colors.amber[800] },
  error: { bg: Colors.red[100], text: Colors.red[700] },
  info: { bg: Colors.teal[100], text: Colors.teal[900] },
  neutral: { bg: Colors.neutral[200], text: Colors.neutral[700] },
};

export function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const colors = variantStyles[variant];
  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: space.lg,
    paddingVertical: space.xs,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
  },
});
