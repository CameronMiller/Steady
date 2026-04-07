import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { ScreenHeader } from '../components/ScreenHeader';
import { SymptomSliderRow } from '../components/SymptomSliderRow';
import {
  shouldSuggestBadDayMode,
  useApp,
} from '../context/AppContext';
import { preSessionCopy, sessionEncouragement } from '../data/copy';
import type { SymptomScores, SymptomKey } from '../types';
import { SYMPTOM_LABELS } from '../types';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';
import type { RootStackNav } from '../navigation/types';

const defaultScores = (): SymptomScores => ({
  dizziness: 3,
  visualSensitivity: 3,
  brainFog: 3,
  balanceConfidence: 6,
});

export function PreSessionCheckInScreen() {
  const navigation = useNavigation<RootStackNav>();
  const { finalizePreSessionCheckIn, clearSessionDraft, badDayMode } = useApp();
  const [scores, setScores] = useState<SymptomScores>(defaultScores());
  const [showSuggestion, setShowSuggestion] = useState(false);

  const setSymptom = (key: SymptomKey, v: number) =>
    setScores((s) => ({ ...s, [key]: v }));

  const continuePressed = () => {
    if (shouldSuggestBadDayMode(scores) && !showSuggestion) {
      setShowSuggestion(true);
      return;
    }
    finalizePreSessionCheckIn(scores);
    navigation.navigate('GuidedSession');
  };

  const chooseGentler = () => {
    setShowSuggestion(false);
    finalizePreSessionCheckIn(scores, { useBadDay: true });
    navigation.navigate('GuidedSession');
  };

  const chooseUsual = () => {
    setShowSuggestion(false);
    finalizePreSessionCheckIn(scores, { useBadDay: false });
    navigation.navigate('GuidedSession');
  };

  const exit = () => {
    clearSessionDraft();
    navigation.goBack();
  };

  return (
    <Screen scroll contentBottomInset={spacing.xxl + spacing.md}>
      <ScreenHeader
        actionLabel="Close"
        onActionPress={exit}
        title={preSessionCopy.title}
        subtitle={sessionEncouragement.preFace}
      />

      {showSuggestion ? (
        <View style={styles.suggest}>
          <Text style={styles.suggestTitle}>{preSessionCopy.suggestTitle}</Text>
          <Text style={styles.suggestBody}>{sessionEncouragement.badDayIntro}</Text>
          <PrimaryButton
            label={sessionEncouragement.badDayConfirm}
            onPress={chooseGentler}
            style={styles.btn}
          />
          <PrimaryButton
            label={sessionEncouragement.standardPlan}
            variant="secondary"
            onPress={chooseUsual}
            style={styles.btn}
          />
        </View>
      ) : (
        <>
          {(Object.keys(SYMPTOM_LABELS) as SymptomKey[]).map((key) => (
            <SymptomSliderRow
              key={key}
              label={SYMPTOM_LABELS[key]}
              value={scores[key]}
              onChange={(v) => setSymptom(key, v)}
              invertScaleCopy={key === 'balanceConfidence'}
              hint={
                key === 'balanceConfidence'
                  ? 'Higher = feeling steadier right now.'
                  : undefined
              }
            />
          ))}
          {badDayMode ? (
            <View style={styles.notePill}>
              <Text style={styles.note}>{preSessionCopy.badDayNote}</Text>
            </View>
          ) : null}
          <PrimaryButton label="Continue" onPress={continuePressed} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  suggest: {
    backgroundColor: colors.primaryWash,
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    marginBottom: spacing.lg,
  },
  suggestTitle: { ...typography.titleSmall },
  suggestBody: {
    ...typography.bodySmall,
    marginVertical: spacing.md,
    lineHeight: 23,
    color: colors.text,
  },
  btn: { width: '100%', marginBottom: spacing.sm },
  notePill: {
    backgroundColor: colors.surfaceTint,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  note: { ...typography.caption, color: colors.primary, lineHeight: 20 },
});
