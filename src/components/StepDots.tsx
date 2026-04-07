import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../theme';

type Props = { total: number; current: number };

export function StepDots({ total, current }: Props) {
  return (
    <View style={styles.row}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={[
            styles.segment,
            i < total - 1 && styles.segmentGap,
            i === current && styles.segmentActive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: spacing.xl,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.borderSubtle,
  },
  segmentGap: { marginRight: spacing.xs },
  segmentActive: {
    backgroundColor: colors.primary,
  },
});
