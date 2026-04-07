import { useNavigation } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { LinearProgress } from '../components/LinearProgress';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { TextButton } from '../components/TextButton';
import { useApp } from '../context/AppContext';
import { guidedCopy } from '../data/copy';
import type { RootStackNav } from '../navigation/types';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';

export function GuidedSessionScreen() {
  const navigation = useNavigation<RootStackNav>();
  const { activeSessionPlan, badDayMode, clearSessionDraft } = useApp();
  const [index, setIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const exercise = activeSessionPlan[index];
  const total = activeSessionPlan.length;

  const duration = useMemo(() => {
    if (!exercise) return 0;
    return badDayMode
      ? exercise.lightDurationSeconds ?? exercise.durationSeconds
      : exercise.durationSeconds;
  }, [exercise, badDayMode]);

  useEffect(() => {
    if (!exercise) return;
    setSecondsLeft(duration);
  }, [exercise, duration]);

  useEffect(() => {
    if (!exercise || secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(id);
  }, [exercise, secondsLeft]);

  const exit = () => {
    clearSessionDraft();
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  if (!exercise || total === 0) {
    return (
      <Screen scroll>
        <View style={styles.emptyWrap}>
          <EmptyState
            title={guidedCopy.emptyTitle}
            body={guidedCopy.emptyBody}
          />
          <View style={styles.emptyBtn}>
            <PrimaryButton label={guidedCopy.emptyCta} onPress={exit} />
          </View>
        </View>
      </Screen>
    );
  }

  const next = () => {
    if (index < total - 1) {
      setIndex((i) => i + 1);
    } else {
      navigation.navigate('PostSessionCheckIn');
    }
  };

  const back = () => {
    if (index > 0) setIndex((i) => i - 1);
  };

  const skipTimer = () => setSecondsLeft(0);

  return (
    <Screen topInset="compact">
      <View style={styles.topBar}>
        <TextButton label={guidedCopy.exit} onPress={exit} />
        <Text style={styles.stepPill}>
          Exercise {index + 1} of {total}
        </Text>
      </View>
      <LinearProgress stepIndex={index} total={total} />
      <View style={styles.spacerSm} />

      <Text style={styles.name}>{exercise.name}</Text>
      <Text style={styles.instructions}>{exercise.instructions}</Text>

      <Card style={styles.timerCard}>
        <Text style={styles.timerEyebrow}>{guidedCopy.timerEyebrow}</Text>
        <Text style={styles.timerValue}>
          {secondsLeft > 0
            ? `${secondsLeft}s`
            : guidedCopy.timerReady}
        </Text>
        {secondsLeft > 0 ? (
          <TextButton label={guidedCopy.skipTimer} onPress={skipTimer} />
        ) : null}
      </Card>

      <View style={styles.footer}>
        {index > 0 ? (
          <PrimaryButton
            label={guidedCopy.next}
            variant="secondary"
            onPress={back}
            style={styles.footerBtn}
          />
        ) : (
          <View style={styles.footerBtn} />
        )}
        <PrimaryButton
          label={index < total - 1 ? guidedCopy.nextExercise : guidedCopy.finish}
          onPress={next}
          style={styles.footerBtn}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyWrap: { flex: 1, justifyContent: 'center', paddingVertical: spacing.xl },
  emptyBtn: { width: '100%', marginTop: spacing.lg },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  stepPill: {
    ...typography.caption,
    color: colors.textSecondary,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: 999,
    overflow: 'hidden',
  },
  spacerSm: { height: spacing.md },
  name: { ...typography.title, marginBottom: spacing.md },
  instructions: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 26,
  },
  timerCard: {
    marginBottom: spacing.xl,
  },
  timerEyebrow: { ...typography.overline, color: colors.textTertiary },
  timerValue: {
    ...typography.titleSmall,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    color: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    marginTop: 'auto',
    marginHorizontal: -spacing.xxs,
  },
  footerBtn: { flex: 1, marginHorizontal: spacing.xxs },
});
