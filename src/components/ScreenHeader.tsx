import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TextButton } from './TextButton';
import { spacing } from '../theme';
import { typography } from '../theme/typography';

type Props = {
  /** Small caps label above title */
  kicker?: string;
  title: string;
  subtitle?: string;
  /** e.g. Close — renders top-right */
  actionLabel?: string;
  onActionPress?: () => void;
  /** Extra node under subtitle (badges, pills) */
  accessory?: ReactNode;
};

/** Consistent top-of-screen hierarchy for main flows. */
export function ScreenHeader({
  kicker,
  title,
  subtitle,
  actionLabel,
  onActionPress,
  accessory,
}: Props) {
  return (
    <View style={styles.wrap}>
      {(actionLabel && onActionPress) ? (
        <View style={styles.actionRow}>
          <View style={styles.actionSpacer} />
          <TextButton label={actionLabel} onPress={onActionPress} />
        </View>
      ) : null}
      {kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {accessory ? <View style={styles.accessory}>{accessory}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: spacing.sm,
  },
  actionSpacer: { flex: 1 },
  kicker: { ...typography.overline, marginBottom: spacing.xs },
  title: { ...typography.title },
  subtitle: {
    ...typography.bodySmall,
    marginTop: spacing.sm,
    maxWidth: 360,
  },
  accessory: { marginTop: spacing.md },
});
