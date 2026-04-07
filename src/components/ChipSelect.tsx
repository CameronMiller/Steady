import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = {
  options: readonly string[];
  selected: string[];
  onToggle: (label: string) => void;
};

export function ChipSelect({ options, selected, onToggle }: Props) {
  return (
    <View style={styles.wrap}>
      {options.map((opt) => {
        const on = selected.includes(opt);
        return (
          <Pressable
            key={opt}
            onPress={() => onToggle(opt)}
            style={({ pressed }) => [
              styles.chip,
              on && styles.chipOn,
              pressed && styles.pressed,
            ]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
          >
            <Text style={[styles.label, on && styles.labelOn]}>{opt}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.xs,
    marginHorizontal: -spacing.xxs,
  },
  chip: {
    margin: spacing.xxs,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipOn: {
    backgroundColor: colors.primaryWash,
    borderColor: colors.primary,
  },
  pressed: { opacity: 0.9 },
  label: { ...typography.bodySmall, color: colors.text, fontSize: 15 },
  labelOn: { color: colors.primary, fontWeight: '600' },
});
