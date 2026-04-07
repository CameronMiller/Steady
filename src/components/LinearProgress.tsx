import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../theme';

type Props = {
  /** 0-based exercise index */
  stepIndex: number;
  total: number;
};

export function LinearProgress({ stepIndex, total }: Props) {
  const pct = total > 0 ? Math.min(1, (stepIndex + 1) / total) : 0;
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${pct * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.borderSubtle,
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
  },
});
