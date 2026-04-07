import { useNavigation } from '@react-navigation/native';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { TextButton } from '../components/TextButton';
import { ALL_EXERCISES } from '../data/exercises';
import {
  MOCK_THERAPIST_ADHERENCE,
  MOCK_THERAPIST_BURDEN_7D,
  MOCK_THERAPIST_DAY_LABELS,
  MOCK_THERAPIST_PATIENT,
  MOCK_THERAPIST_PLAN,
} from '../data/mockTherapistDashboard';
import { therapistDemoCopy } from '../data/therapistDemoCopy';
import type { RootStackNav } from '../navigation/types';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

function BurdenMiniChart({ values }: { values: readonly number[] }) {
  const bars = useMemo(() => {
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    return values.map((v, i) => ({
      key: i,
      h: 12 + ((v - min) / range) * 36,
      label: MOCK_THERAPIST_DAY_LABELS[i] ?? '',
    }));
  }, [values]);

  return (
    <View style={styles.chartWrap}>
      <View style={styles.chartRow}>
        {bars.map((b) => (
          <View key={b.key} style={styles.chartCell}>
            <View style={[styles.chartBar, { height: b.h }]} />
            <Text style={styles.chartLab}>{b.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function TherapistDashboardScreen() {
  const navigation = useNavigation<RootStackNav>();

  const planExercises = useMemo(
    () =>
      MOCK_THERAPIST_PLAN.exerciseIds
        .map((id) => ALL_EXERCISES.find((e) => e.id === id))
        .filter(Boolean) as typeof ALL_EXERCISES,
    []
  );

  return (
    <Screen topInset="compact">
      <View style={styles.topRow}>
        <TextButton label="Close" onPress={() => navigation.goBack()} />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.kicker}>{therapistDemoCopy.screenKicker}</Text>
        <Text style={styles.title}>{therapistDemoCopy.screenTitle}</Text>
        <Text style={styles.screenSub}>{therapistDemoCopy.screenSubtitle}</Text>

        <View style={styles.demoBanner}>
          <Text style={styles.demoBannerText}>{therapistDemoCopy.demoBanner}</Text>
        </View>

        <Card style={styles.card}>
          <Text style={styles.eyebrow}>{therapistDemoCopy.patientEyebrow}</Text>
          <View style={styles.patientRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{MOCK_THERAPIST_PATIENT.initials}</Text>
            </View>
            <View style={styles.patientMeta}>
              <Text style={styles.patientName}>
                {MOCK_THERAPIST_PATIENT.displayName}
              </Text>
              <Text style={styles.patientLine}>
                {MOCK_THERAPIST_PATIENT.contextLine}
              </Text>
              <Text style={styles.patientHint}>
                Program start (demo): {MOCK_THERAPIST_PATIENT.programStart}
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.eyebrow}>{therapistDemoCopy.adherenceEyebrow}</Text>
          <View style={styles.adherenceGrid}>
            <View style={styles.adherenceCell}>
              <Text style={styles.statBig}>
                {MOCK_THERAPIST_ADHERENCE.sessionsLast7Days}
                <Text style={styles.statSuffix}>
                  {' / '}
                  {MOCK_THERAPIST_ADHERENCE.targetPerWeek}
                </Text>
              </Text>
              <Text style={styles.statLab}>
                {therapistDemoCopy.adherenceSessionsThisWeek} ·{' '}
                {therapistDemoCopy.adherenceTarget}
              </Text>
            </View>
            <View style={styles.adherenceDivider} />
            <View style={styles.adherenceCell}>
              <Text style={styles.statBig}>{MOCK_THERAPIST_ADHERENCE.streakDays}</Text>
              <Text style={styles.statLab}>{therapistDemoCopy.adherenceStreak}</Text>
            </View>
            <View style={styles.adherenceDivider} />
            <View style={styles.adherenceCell}>
              <Text style={styles.statBig}>
                {Math.round(MOCK_THERAPIST_ADHERENCE.completionRate * 100)}%
              </Text>
              <Text style={styles.statLab}>{therapistDemoCopy.adherenceRate}</Text>
            </View>
          </View>
          <Text style={styles.stripLabel}>{therapistDemoCopy.weekStripLabel}</Text>
          <View style={styles.weekStrip}>
            {MOCK_THERAPIST_ADHERENCE.weekDots.map((on, i) => (
              <View key={i} style={styles.weekCell}>
                <View style={[styles.weekDot, on && styles.weekDotOn]} />
                <Text style={styles.weekDay}>
                  {MOCK_THERAPIST_DAY_LABELS[i] ?? ''}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.weekDot, styles.weekDotOn]} />
              <Text style={styles.legendText}>
                {therapistDemoCopy.weekStripLegendOn}
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View style={styles.weekDot} />
              <Text style={styles.legendText}>
                {therapistDemoCopy.weekStripLegendOff}
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.eyebrow}>{therapistDemoCopy.symptomsEyebrow}</Text>
          <Text style={styles.cardBody}>{therapistDemoCopy.symptomsSub}</Text>
          <BurdenMiniChart values={MOCK_THERAPIST_BURDEN_7D} />
          <Text style={styles.axis}>{therapistDemoCopy.symptomsAxis}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.eyebrow}>{therapistDemoCopy.planEyebrow}</Text>
          <View style={styles.planPillRow}>
            <View style={styles.planPill}>
              <Text style={styles.planPillText}>{MOCK_THERAPIST_PLAN.label}</Text>
            </View>
            <View style={styles.planPillMuted}>
              <Text style={styles.planPillMutedText}>
                {therapistDemoCopy.planVariantStandard}
              </Text>
            </View>
          </View>
          <Text style={styles.planNote}>{MOCK_THERAPIST_PLAN.clinicianNote}</Text>
          <View style={styles.planList}>
            {planExercises.map((ex, i) => (
              <View key={ex.id} style={styles.planRow}>
                <Text style={styles.planIdx}>{i + 1}</Text>
                <View style={styles.planRowText}>
                  <Text style={styles.planName}>{ex.name}</Text>
                  <Text style={styles.planDur}>
                    ~{Math.round(ex.durationSeconds / 60)} min · standard ·{' '}
                    {Math.round((ex.lightDurationSeconds ?? ex.durationSeconds) / 60)}{' '}
                    min easier
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        <Card variant="muted" style={styles.card}>
          <Text style={styles.eyebrow}>{therapistDemoCopy.flagsEyebrow}</Text>
          {MOCK_THERAPIST_ADHERENCE.notes.map((n) => (
            <Text key={n} style={styles.flagLine}>
              · {n}
            </Text>
          ))}
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { marginBottom: spacing.sm },
  scroll: { paddingBottom: spacing.xxl },
  kicker: { ...typography.overline, marginBottom: spacing.xs },
  title: { ...typography.title },
  screenSub: {
    ...typography.bodySmall,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  demoBanner: {
    backgroundColor: colors.surfaceTint,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  demoBannerText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  card: { marginBottom: spacing.md },
  eyebrow: { ...typography.overline, color: colors.textTertiary, marginBottom: spacing.sm },
  patientRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primaryWash,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    ...typography.subtitle,
    color: colors.primary,
    fontWeight: '700',
  },
  patientMeta: { flex: 1 },
  patientName: { ...typography.subtitle },
  patientLine: { ...typography.bodySmall, marginTop: 4 },
  patientHint: { ...typography.caption, marginTop: 6 },
  adherenceGrid: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: spacing.lg,
  },
  adherenceCell: { flex: 1 },
  adherenceDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: colors.borderSubtle,
    marginHorizontal: spacing.sm,
  },
  statBig: {
    ...typography.stat,
    fontSize: 22,
    lineHeight: 28,
  },
  statSuffix: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textTertiary,
  },
  statLab: { ...typography.caption, marginTop: 4, lineHeight: 16 },
  stripLabel: { ...typography.caption, marginBottom: spacing.sm },
  weekStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  weekCell: { alignItems: 'center', flex: 1 },
  weekDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border,
    marginBottom: 6,
  },
  weekDotOn: { backgroundColor: colors.primary },
  weekDay: { ...typography.caption, fontSize: 10 },
  legendRow: { flexDirection: 'row', flexWrap: 'wrap' },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.lg,
    marginBottom: spacing.xs,
  },
  legendText: { ...typography.caption, marginLeft: spacing.xs },
  cardBody: {
    ...typography.bodySmall,
    marginBottom: spacing.md,
    lineHeight: 22,
  },
  chartWrap: { marginTop: spacing.xs },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 52,
  },
  chartCell: { flex: 1, alignItems: 'center', marginHorizontal: 2 },
  chartBar: {
    width: '70%',
    maxWidth: 14,
    backgroundColor: colors.primaryMuted,
    borderRadius: 4,
    minHeight: 12,
    opacity: 0.85,
  },
  chartLab: { ...typography.caption, marginTop: 6, fontSize: 10 },
  axis: {
    ...typography.caption,
    marginTop: spacing.sm,
    textAlign: 'right',
  },
  planPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
    marginHorizontal: -spacing.xxs,
  },
  planPill: {
    backgroundColor: colors.primaryWash,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    margin: spacing.xxs,
  },
  planPillText: { ...typography.caption, color: colors.primary, fontWeight: '700' },
  planPillMuted: {
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    margin: spacing.xxs,
  },
  planPillMutedText: { ...typography.caption, color: colors.textSecondary },
  planNote: { ...typography.bodySmall, marginBottom: spacing.md, lineHeight: 22 },
  planList: { borderTopWidth: 1, borderTopColor: colors.borderSubtle, paddingTop: spacing.md },
  planRow: { flexDirection: 'row', marginBottom: spacing.md },
  planIdx: {
    ...typography.caption,
    width: 22,
    color: colors.primaryMuted,
    fontWeight: '700',
    marginTop: 2,
  },
  planRowText: { flex: 1 },
  planName: { ...typography.body, fontWeight: '600' },
  planDur: { ...typography.caption, marginTop: 2 },
  flagLine: { ...typography.bodySmall, marginBottom: spacing.xs, lineHeight: 22 },
});
