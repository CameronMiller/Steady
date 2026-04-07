import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = {
  title: string;
  subtitle?: string;
  /** Small eyebrow above title */
  overline?: string;
};

export function SectionHeader({ title, subtitle, overline }: Props) {
  return (
    <View style={styles.wrap}>
      {overline ? <Text style={styles.overline}>{overline}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  overline: { ...typography.overline, marginBottom: spacing.xs },
  title: { ...typography.titleSmall },
  sub: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 22,
    maxWidth: 340,
  },
});
