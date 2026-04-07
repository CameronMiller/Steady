import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  invertScaleCopy?: boolean;
};

const SCALE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** 0–10 tappable scale — horizontal scroll on very narrow widths. */
export function SymptomSliderRow({
  label,
  hint,
  value,
  onChange,
  invertScaleCopy = false,
}: Props) {
  const ends = invertScaleCopy
    ? { low: 'Less', high: 'More' }
    : { low: 'Milder', high: 'Stronger' };

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valuePill}>
          <Text style={styles.value}>{value}</Text>
        </View>
      </View>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.row, styles.rowScroll]}
        keyboardShouldPersistTaps="handled"
      >
        {SCALE.map((n) => {
          const selected = n === value;
          return (
            <Pressable
              key={n}
              onPress={() => onChange(n)}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed && !selected && styles.chipPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`${label} ${n} out of 10`}
              accessibilityState={{ selected }}
            >
              <Text
                style={[styles.chipText, selected && styles.chipTextSelected]}
              >
                {n}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.ends}>
        <Text style={styles.end}>{ends.low}</Text>
        <Text style={styles.end}>{ends.high}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { ...typography.label, flex: 1, paddingRight: spacing.md },
  valuePill: {
    backgroundColor: colors.primaryWash,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    minWidth: 40,
    alignItems: 'center',
  },
  value: {
    ...typography.subtitle,
    fontSize: 16,
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  hint: {
    ...typography.caption,
    marginTop: spacing.xs,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  rowScroll: { paddingRight: spacing.md },
  chip: {
    width: 36,
    height: 40,
    marginRight: spacing.xs,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipPressed: { opacity: 0.88 },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  chipTextSelected: { color: colors.textInverse },
  ends: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  end: { ...typography.caption, fontSize: 12, color: colors.textTertiary },
});
