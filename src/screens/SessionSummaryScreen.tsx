import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { ScreenHeader } from '../components/ScreenHeader';
import { useApp } from '../context/AppContext';
import { sessionSummary } from '../data/copy';
import type { RootStackNav } from '../navigation/types';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';

function burden(scores: {
  dizziness: number;
  visualSensitivity: number;
  brainFog: number;
  balanceConfidence: number;
}) {
  return (
    (scores.dizziness +
      scores.visualSensitivity +
      scores.brainFog +
      (10 - scores.balanceConfidence)) /
    4
  );
}

export function SessionSummaryScreen() {
  const navigation = useNavigation<RootStackNav>();
  const { preSessionScores, postSessionScores, badDayMode, clearSessionDraft } =
    useApp();

  const pre = preSessionScores;
  const post = postSessionScores;

  const tone = (() => {
    if (!pre || !post) return sessionSummary.steady;
    const delta = burden(post) - burden(pre);
    if (delta <= -0.4) return sessionSummary.improved;
    if (delta >= 0.4) return sessionSummary.tougher;
    return sessionSummary.steady;
  })();

  const done = () => {
    clearSessionDraft();
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  return (
    <Screen scroll contentBottomInset={spacing.xxl}>
      <ScreenHeader title={sessionSummary.title} subtitle={tone} />
      {badDayMode ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Easier plan</Text>
        </View>
      ) : null}
      <Card variant="muted" style={styles.card}>
        <Text style={styles.cardHead}>{sessionSummary.clinicianCardTitle}</Text>
        <Text style={styles.cardBody}>{sessionSummary.clinicianCardBody}</Text>
      </Card>
      <PrimaryButton label={sessionSummary.cta} onPress={done} style={styles.btn} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryWash,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primarySoft,
  },
  badgeText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  card: { marginBottom: spacing.xl },
  cardHead: { ...typography.label, marginBottom: spacing.xs },
  cardBody: { ...typography.bodySmall, lineHeight: 23 },
  btn: { width: '100%' },
});
