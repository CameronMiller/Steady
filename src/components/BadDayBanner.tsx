import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = { message: string };

export function BadDayBanner({ message }: Props) {
  return (
    <View style={styles.wrap} accessibilityRole="text">
      <View style={styles.accent} />
      <View style={styles.content}>
        <Text style={styles.title}>Easier plan today</Text>
        <Text style={styles.body}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: colors.primaryWash,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  accent: {
    width: 4,
    backgroundColor: colors.primaryMuted,
    opacity: 0.7,
  },
  content: {
    flex: 1,
    padding: spacing.md,
    paddingLeft: spacing.md,
  },
  title: {
    ...typography.label,
    color: colors.primary,
    marginBottom: spacing.xxs,
  },
  body: { ...typography.bodySmall, color: colors.text, lineHeight: 22 },
});
