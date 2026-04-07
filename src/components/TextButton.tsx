import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = { label: string; onPress: () => void; disabled?: boolean };

export function TextButton({ label, onPress, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={12}
      style={({ pressed }) => [
        styles.hit,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hit: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    alignSelf: 'flex-start',
  },
  label: {
    ...typography.body,
    fontSize: 15,
    color: colors.primary,
    fontWeight: '600',
  },
  pressed: { opacity: 0.65 },
  disabled: { opacity: 0.4 },
});
