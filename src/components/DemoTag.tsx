import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

/** Small label for prototype / sample data — builds trust through honesty. */
export function DemoTag({ label = 'Sample' }: { label?: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceTint,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  text: {
    ...typography.caption,
    fontSize: 11,
    letterSpacing: 0.4,
    color: colors.textTertiary,
    fontWeight: '600',
  },
});
