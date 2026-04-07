import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { ScreenHeader } from '../components/ScreenHeader';
import { SymptomSliderRow } from '../components/SymptomSliderRow';
import { useApp } from '../context/AppContext';
import { sessionEncouragement } from '../data/copy';
import type { SymptomKey, SymptomScores } from '../types';
import { SYMPTOM_LABELS } from '../types';
import { spacing } from '../theme';
import type { RootStackNav } from '../navigation/types';

export function PostSessionCheckInScreen() {
  const navigation = useNavigation<RootStackNav>();
  const { preSessionScores, completeSession } = useApp();
  const [scores, setScores] = useState<SymptomScores>(() => ({
    dizziness: preSessionScores?.dizziness ?? 3,
    visualSensitivity: preSessionScores?.visualSensitivity ?? 3,
    brainFog: preSessionScores?.brainFog ?? 3,
    balanceConfidence: preSessionScores?.balanceConfidence ?? 6,
  }));

  const setSymptom = (key: SymptomKey, v: number) =>
    setScores((s) => ({ ...s, [key]: v }));

  const submit = async () => {
    await completeSession(scores);
    navigation.navigate('SessionSummary');
  };

  return (
    <Screen scroll contentBottomInset={spacing.xxl + spacing.md}>
      <ScreenHeader
        title="After you move"
        subtitle={sessionEncouragement.postFace}
      />
      {(Object.keys(SYMPTOM_LABELS) as SymptomKey[]).map((key) => (
        <SymptomSliderRow
          key={key}
          label={SYMPTOM_LABELS[key]}
          value={scores[key]}
          onChange={(v) => setSymptom(key, v)}
          invertScaleCopy={key === 'balanceConfidence'}
          hint={
            key === 'balanceConfidence'
              ? 'Higher = feeling steadier now.'
              : undefined
          }
        />
      ))}
      <PrimaryButton label="Save check-in" onPress={submit} />
    </Screen>
  );
}
