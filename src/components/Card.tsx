import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  variant?: 'elevated' | 'muted' | 'outline';
  /** Tighter padding for dense rows */
  compact?: boolean;
};

export function Card({
  children,
  style,
  variant = 'elevated',
  compact = false,
}: Props) {
  return (
    <View
      style={[
        styles.base,
        compact ? styles.padCompact : styles.pad,
        variant === 'elevated' && styles.elevated,
        variant === 'muted' && styles.muted,
        variant === 'outline' && styles.outline,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
  },
  pad: { padding: spacing.lg },
  padCompact: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
  elevated: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    ...shadows.card,
  },
  muted: {
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
});
