import { useNavigation } from '@react-navigation/native';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { DemoTag } from '../components/DemoTag';
import { EmptyState } from '../components/EmptyState';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { ScreenHeader } from '../components/ScreenHeader';
import { useApp } from '../context/AppContext';
import { progressCopy } from '../data/copy';
import {
  MOCK_COMPLETION_RATE,
  MOCK_STREAK_DAYS,
  MOCK_SYMPTOM_TREND_14D,
} from '../data/mockProgress';
import type { ProgressTabNav } from '../navigation/types';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';

function MiniTrend({ values }: { values: number[] }) {
  const bars = useMemo(() => {
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    return values.map((v, i) => ({
      key: i,
      h: 10 + ((v - min) / range) * 34,
    }));
  }, [values]);
  return (
    <View style={styles.trendRow}>
      {bars.map((b) => (
        <View key={b.key} style={[styles.bar, { height: b.h }]} />
      ))}
    </View>
  );
}

export function ProgressScreen() {
  const navigation = useNavigation<ProgressTabNav>();
  const { sessionLogs, resetPrototype } = useApp();
  const completed = sessionLogs.length;

  return (
    <Screen scroll>
      <ScreenHeader title={progressCopy.headline} subtitle={progressCopy.sub} />

      <Card variant="muted" style={styles.therapistCard}>
        <Text style={styles.therapistTitle}>{progressCopy.therapistDemoTitle}</Text>
        <Text style={styles.therapistBody}>{progressCopy.therapistDemoBody}</Text>
        <PrimaryButton
          label={progressCopy.therapistDemoCta}
          variant="secondary"
          onPress={() => navigation.navigate('TherapistDashboard')}
          style={styles.therapistBtn}
        />
      </Card>

      <Text style={styles.sectionLabel}>{progressCopy.sectionOverview}</Text>
      <Card style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.statLabel}>Streak</Text>
          <DemoTag />
        </View>
        <Text style={styles.statBig}>{MOCK_STREAK_DAYS} days</Text>
        <Text style={styles.statHint}>
          Illustrative trend for the prototype—not your live data.
        </Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.statLabel}>Sessions kept</Text>
          <DemoTag />
        </View>
        <Text style={styles.statBig}>
          {Math.round(MOCK_COMPLETION_RATE * 100)}%
        </Text>
        <Text style={styles.statHint}>
          On this device you have logged {completed}{' '}
          {completed === 1 ? 'session' : 'sessions'}.
        </Text>
      </Card>

      <Text style={[styles.sectionLabel, styles.sectionSpaced]}>
        {progressCopy.sectionTrend}
      </Text>
      <Card style={styles.card}>
        <Text style={styles.statLabel}>Average check-in intensity</Text>
        <Text style={styles.statHint}>
          Mock two-week view. Lower is a demo scenario of easing symptoms—not a
          diagnosis.
        </Text>
        <MiniTrend values={MOCK_SYMPTOM_TREND_14D} />
        <Text style={styles.axis}>Older ················ Newer</Text>
      </Card>

      {completed === 0 ? (
        <Card variant="muted" style={styles.emptyCard}>
          <EmptyState
            title={progressCopy.emptySessionsTitle}
            body={progressCopy.emptySessionsBody}
          />
        </Card>
      ) : null}

      <Card variant="muted" style={styles.quote}>
        <Text style={styles.encourage}>{progressCopy.footerNote}</Text>
      </Card>

      <PrimaryButton
        label="Reset prototype"
        variant="secondary"
        onPress={() => void resetPrototype()}
        style={styles.reset}
      />
      <Text style={styles.resetHint}>
        Clears this device and returns to onboarding.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  therapistCard: { marginBottom: spacing.lg },
  therapistTitle: { ...typography.label, marginBottom: spacing.xs },
  therapistBody: { ...typography.bodySmall, marginBottom: spacing.md, lineHeight: 22 },
  therapistBtn: { width: '100%' },
  sectionLabel: {
    ...typography.overline,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
  },
  sectionSpaced: { marginTop: spacing.lg },
  card: { marginBottom: spacing.md },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statLabel: { ...typography.caption, color: colors.textSecondary },
  statBig: { ...typography.stat, marginTop: 2 },
  statHint: { ...typography.bodySmall, marginTop: spacing.sm, lineHeight: 22 },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 48,
    marginTop: spacing.lg,
  },
  bar: {
    flex: 1,
    marginHorizontal: 2,
    backgroundColor: colors.primaryMuted,
    borderRadius: 4,
    minHeight: 10,
    opacity: 0.75,
  },
  axis: {
    ...typography.caption,
    marginTop: spacing.md,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  emptyCard: { marginBottom: spacing.md },
  quote: { marginBottom: spacing.lg },
  encourage: { ...typography.bodySmall, lineHeight: 23, textAlign: 'center' },
  reset: { width: '100%', marginTop: spacing.md },
  resetHint: {
    ...typography.caption,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xxl,
  },
});
