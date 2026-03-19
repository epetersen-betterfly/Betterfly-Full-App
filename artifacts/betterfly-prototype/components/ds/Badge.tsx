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
  success: { bg: Colors.statusSuccessSurface as string, text: Colors.statusSuccessStrong as string },
  warning: { bg: Colors.statusWarningSurface as string, text: Colors.statusWarningStrong as string },
  error: { bg: Colors.statusErrorSurface as string, text: Colors.statusErrorStrong as string },
  info: { bg: Colors.statusInfoSurface as string, text: Colors.statusInfoStrong as string },
  neutral: { bg: Colors.surfaceDisabled as string, text: Colors.textSecondary as string },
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
