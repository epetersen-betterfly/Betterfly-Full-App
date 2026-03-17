import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TextInputProps } from 'react-native';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { radius, space } from '@/constants/spacing';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  icon?: keyof typeof Feather.glyphMap;
  disabled?: boolean;
}

export function Input({ label, error, icon, disabled, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? Colors.borderError
    : focused
    ? Colors.borderFocus
    : Colors.borderDefault;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputWrapper,
          { borderColor },
          disabled && styles.disabled,
        ]}
      >
        {icon && (
          <Feather
            name={icon}
            size={18}
            color={disabled ? Colors.neutral[400] : Colors.neutral[600]}
            style={{ marginRight: space.md }}
          />
        )}
        <TextInput
          style={[styles.input, disabled && { color: Colors.neutral[400] }]}
          placeholderTextColor={Colors.neutral[500]}
          editable={!disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
      </View>
      {error && (
        <View style={styles.errorRow}>
          <Feather name="alert-circle" size={14} color={Colors.red[500]} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textDefault,
    marginBottom: space.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: space['2xl'],
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.textDefault,
  },
  disabled: {
    backgroundColor: Colors.neutral[50],
    borderColor: Colors.borderDisabled,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: space.xs,
    gap: space.xs,
  },
  errorText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.red[500],
  },
});
