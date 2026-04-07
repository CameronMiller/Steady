import { useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { StepDots } from '../components/StepDots';
import { ChipSelect } from '../components/ChipSelect';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { SectionHeader } from '../components/SectionHeader';
import { SymptomSliderRow } from '../components/SymptomSliderRow';
import { useApp } from '../context/AppContext';
import { TRIGGER_OPTIONS } from '../data/exercises';
import { disclaimers, onboardingCopy } from '../data/copy';
import type { SymptomScores, UserProfile } from '../types';
import { SYMPTOM_LABELS, type SymptomKey } from '../types';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';

const STEPS = 5;

const initialSymptoms: SymptomScores = {
  dizziness: 4,
  visualSensitivity: 4,
  brainFog: 4,
  balanceConfidence: 5,
};

const stepOverline = [
  '',
  onboardingCopy.stepBaseline,
  onboardingCopy.stepTriggers,
  onboardingCopy.stepSteadiness,
  onboardingCopy.stepDone,
];

export function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [symptoms, setSymptoms] = useState<SymptomScores>(initialSymptoms);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [steadiness, setSteadiness] = useState(3);

  const setSymptom = (key: SymptomKey, v: number) =>
    setSymptoms((s) => ({ ...s, [key]: v }));

  const toggleTrigger = (label: string) => {
    setTriggers((t) =>
      t.includes(label) ? t.filter((x) => x !== label) : [...t, label]
    );
  };

  const next = () => setStep((s) => Math.min(s + 1, STEPS - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const finish = async () => {
    const profile: UserProfile = {
      baselineSymptoms: symptoms,
      triggers,
      steadinessRating: steadiness,
    };
    await completeOnboarding(profile);
  };

  return (
    <Screen scroll contentBottomInset={spacing.xxl + spacing.md}>
      <StepDots total={STEPS} current={step} />

      {step === 0 && (
        <>
          <SectionHeader
            overline={todayKicker()}
            title="Welcome"
            subtitle={onboardingCopy.welcomeLead}
          />
          <Text style={styles.body}>{onboardingCopy.welcomeBody}</Text>
        </>
      )}

      {step === 1 && (
        <>
          <SectionHeader
            overline={stepOverline[1]}
            title="Lately, on average"
            subtitle="Rough guesses are fine. This only shapes your experience in the app."
          />
          {(Object.keys(SYMPTOM_LABELS) as SymptomKey[]).map((key) => (
            <SymptomSliderRow
              key={key}
              label={SYMPTOM_LABELS[key]}
              value={symptoms[key]}
              onChange={(v) => setSymptom(key, v)}
              invertScaleCopy={key === 'balanceConfidence'}
              hint={
                key === 'balanceConfidence'
                  ? 'Higher = steadier or more confident on your feet lately.'
                  : undefined
              }
            />
          ))}
        </>
      )}

      {step === 2 && (
        <>
          <SectionHeader
            overline={stepOverline[2]}
            title="Places or situations"
            subtitle="Tap what tends to cost you extra energy. Skip if you would rather not say."
          />
          <ChipSelect
            options={TRIGGER_OPTIONS}
            selected={triggers}
            onToggle={toggleTrigger}
          />
        </>
      )}

      {step === 3 && (
        <>
          <SectionHeader
            overline={stepOverline[3]}
            title="Overall steadiness"
            subtitle="Thinking about the last week or two—not just today."
          />
          <View style={styles.steadyRow}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable
                key={n}
                onPress={() => setSteadiness(n)}
                style={({ pressed }) => [
                  styles.steadyChip,
                  steadiness === n && styles.steadyChipOn,
                  pressed && styles.steadyPressed,
                ]}
              >
                <Text
                  style={[
                    styles.steadyNum,
                    steadiness === n && styles.steadyNumOn,
                  ]}
                >
                  {n}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.captionHint}>
            1 · harder days · 5 · steadier days
          </Text>
        </>
      )}

      {step === 4 && (
        <>
          <SectionHeader
            overline={stepOverline[4]}
            title="You are all set"
            subtitle={disclaimers.short}
          />
          <Text style={styles.body}>{onboardingCopy.finishBody}</Text>
        </>
      )}

      <View style={styles.footer}>
        {step > 0 ? (
          <PrimaryButton
            label={onboardingCopy.ctaBack}
            variant="ghost"
            onPress={back}
            style={styles.backBtn}
          />
        ) : null}
        {step < STEPS - 1 ? (
          <PrimaryButton
            label={onboardingCopy.ctaContinue}
            onPress={next}
            style={styles.cta}
          />
        ) : (
          <PrimaryButton
            label={onboardingCopy.ctaStart}
            onPress={finish}
            style={styles.cta}
          />
        )}
      </View>
    </Screen>
  );
}

function todayKicker() {
  return 'Steady';
}

const styles = StyleSheet.create({
  body: {
    ...typography.bodySmall,
    marginBottom: spacing.lg,
    lineHeight: 24,
    color: colors.text,
  },
  steadyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  steadyChip: {
    flex: 1,
    marginHorizontal: 3,
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  steadyChipOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  steadyPressed: { opacity: 0.92 },
  steadyNum: { ...typography.subtitle, color: colors.text },
  steadyNumOn: { color: colors.textInverse },
  captionHint: { ...typography.caption, marginTop: spacing.md },
  footer: { marginTop: spacing.xl, gap: spacing.sm },
  cta: { width: '100%' },
  backBtn: { alignSelf: 'flex-start' },
});
