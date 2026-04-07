import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = {
  title: string;
  body: string;
  /** Simple geometric mark — no image assets */
  children?: ReactNode;
};

/**
 * Soft empty state with abstract “illustration” from layout primitives.
 * Keeps the app feeling intentional when data is thin.
 */
export function EmptyState({ title, body, children }: Props) {
  return (
    <View style={styles.wrap}>
      {children ?? <DefaultMark />}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

function DefaultMark() {
  return (
    <View style={styles.mark}>
      <View style={styles.markBar} />
      <View style={[styles.markBar, styles.markBarMid]} />
      <View style={styles.markBar} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  mark: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 40,
    marginBottom: spacing.lg,
  },
  markBar: {
    width: 6,
    height: 18,
    borderRadius: 3,
    backgroundColor: colors.primarySoft,
    marginHorizontal: 4,
  },
  markBarMid: { height: 32, backgroundColor: colors.primaryMuted, opacity: 0.5 },
  title: { ...typography.subtitle, textAlign: 'center', marginBottom: spacing.xs },
  body: {
    ...typography.bodySmall,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 22,
  },
});
