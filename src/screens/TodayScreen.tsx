import {
  CompositeNavigationProp,
  useNavigation,
} from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { BadDayBanner } from '../components/BadDayBanner';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { ScreenHeader } from '../components/ScreenHeader';
import { DemoTag } from '../components/DemoTag';
import { useApp } from '../context/AppContext';
import { MOCK_COMPLETION_RATE, MOCK_STREAK_DAYS } from '../data/mockProgress';
import { todayCopy } from '../data/copy';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../navigation/types';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

type TodayNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Today'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function TodayScreen() {
  const navigation = useNavigation<TodayNav>();
  const {
    profile,
    todaysExercises,
    badDayMode,
    showMissedFollowUp,
    sessionLogs,
  } = useApp();

  const hasLoggedBefore = sessionLogs.length > 0;
  const checkinBody = hasLoggedBefore
    ? todayCopy.checkinsReturning
    : todayCopy.checkinsFresh;

  const estMinutes = Math.round(
    todaysExercises.reduce(
      (acc, e) =>
        acc +
        (badDayMode ? e.lightDurationSeconds ?? e.durationSeconds : e.durationSeconds),
      0
    ) / 60
  );

  return (
    <Screen scroll>
      <ScreenHeader
        kicker={todayCopy.kicker}
        title={todayCopy.title}
        subtitle={todayCopy.subtitle}
      />

      {badDayMode ? (
        <BadDayBanner message="Shorter moves and softer timing—your rhythm still moves forward." />
      ) : null}

      {showMissedFollowUp ? (
        <Pressable
          onPress={() => navigation.navigate('MissedFollowUp')}
          style={({ pressed }) => [
            styles.missedCard,
            pressed && styles.missedPressed,
          ]}
        >
          <Text style={styles.missedEyebrow}>{todayCopy.missedEyebrow}</Text>
          <Text style={styles.missedTitle}>{todayCopy.missedTitle}</Text>
          <Text style={styles.missedBody}>{todayCopy.missedBody}</Text>
          <Text style={styles.missedCta}>{todayCopy.missedCta}</Text>
        </Pressable>
      ) : null}

      <Card style={styles.sessionCard}>
        <View style={styles.sessionAccent} />
        <View style={styles.sessionInner}>
          <Text style={styles.cardEyebrow}>{todayCopy.sessionEyebrow}</Text>
          <Text style={styles.cardTitle}>
            {badDayMode ? todayCopy.sessionTitleLight : todayCopy.sessionTitleFull}
          </Text>
          <Text style={styles.cardMeta}>
            {todaysExercises.length} exercises · ~{estMinutes} min
          </Text>
          <View style={styles.exerciseList}>
            {todaysExercises.map((e, i) => (
              <View key={e.id} style={styles.exRow}>
                <Text style={styles.exIndex}>{i + 1}</Text>
                <Text style={styles.exName}>{e.name}</Text>
              </View>
            ))}
          </View>
          <PrimaryButton
            label={todayCopy.startCta}
            onPress={() => navigation.navigate('PreSessionCheckIn')}
            style={styles.startBtn}
          />
        </View>
      </Card>

      <Card variant="muted" style={styles.snippet}>
        <Text style={styles.snippetEyebrow}>{todayCopy.checkinsEyebrow}</Text>
        <Text style={styles.snippetBody}>{checkinBody}</Text>
        {profile?.triggers?.length ? (
          <View style={styles.triggerBlock}>
            <Text style={styles.triggerLabel}>{todayCopy.triggersLabel}</Text>
            <Text style={styles.triggerList}>
              {profile.triggers.slice(0, 4).join(' · ')}
              {profile.triggers.length > 4 ? '…' : ''}
            </Text>
          </View>
        ) : null}
      </Card>

      <Card variant="muted" style={styles.snippet}>
        <View style={styles.rhythmHead}>
          <Text style={styles.snippetEyebrow}>{todayCopy.rhythmEyebrow}</Text>
          <DemoTag label="Sample" />
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statCell}>
            <Text style={styles.statNum}>{MOCK_STREAK_DAYS}</Text>
            <Text style={styles.statLab}>
              {todayCopy.rhythmStreak} · sample
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCell}>
            <Text style={styles.statNum}>
              {Math.round(MOCK_COMPLETION_RATE * 100)}%
            </Text>
            <Text style={styles.statLab}>
              {todayCopy.rhythmCompletion} · sample
            </Text>
          </View>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  missedCard: {
    backgroundColor: colors.accentRoseSoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    marginBottom: spacing.lg,
  },
  missedPressed: { opacity: 0.94 },
  missedEyebrow: { ...typography.overline, color: colors.accentRose, marginBottom: spacing.xxs },
  missedTitle: { ...typography.subtitle, color: colors.text },
  missedBody: { ...typography.bodySmall, marginTop: spacing.xs, lineHeight: 22 },
  missedCta: {
    ...typography.label,
    color: colors.primary,
    marginTop: spacing.md,
    fontSize: 15,
  },
  sessionCard: {
    marginBottom: spacing.lg,
    flexDirection: 'row',
    padding: 0,
    overflow: 'hidden',
  },
  sessionAccent: {
    width: 5,
    backgroundColor: colors.primary,
    opacity: 0.85,
  },
  sessionInner: {
    flex: 1,
    padding: spacing.lg,
  },
  cardEyebrow: { ...typography.overline, color: colors.textTertiary },
  cardTitle: { ...typography.title, marginTop: spacing.xs },
  cardMeta: { ...typography.bodySmall, marginTop: spacing.xs, color: colors.textSecondary },
  exerciseList: { marginTop: spacing.lg, marginBottom: spacing.lg },
  exRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  exIndex: {
    ...typography.caption,
    width: 24,
    color: colors.primaryMuted,
    fontWeight: '700',
  },
  exName: { ...typography.body, flex: 1 },
  startBtn: { width: '100%' },
  snippet: { marginBottom: spacing.lg },
  snippetEyebrow: { ...typography.overline, color: colors.textTertiary, marginBottom: spacing.xs },
  snippetBody: { ...typography.bodySmall, lineHeight: 22 },
  triggerBlock: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  triggerLabel: { ...typography.caption, color: colors.textTertiary, marginBottom: 4 },
  triggerList: { ...typography.bodySmall, color: colors.text },
  rhythmHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statCell: { flex: 1 },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.borderSubtle,
    marginHorizontal: spacing.md,
  },
  statNum: { ...typography.stat, fontSize: 26, lineHeight: 32 },
  statLab: { ...typography.caption, marginTop: 4, color: colors.textSecondary },
});
