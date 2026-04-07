import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { missedFollowUp } from '../data/copy';
import type { RootStackNav } from '../navigation/types';
import { colors, radius, spacing } from '../theme';
import { typography } from '../theme/typography';

type ReasonId = (typeof missedFollowUp.options)[number]['id'];

export function MissedFollowUpScreen() {
  const navigation = useNavigation<RootStackNav>();
  const { dismissMissedFollowUp, setBadDayModeForToday } = useApp();
  const [selected, setSelected] = useState<ReasonId | null>(null);

  const message = selected
    ? missedFollowUp.responses[selected]
    : missedFollowUp.subtitle;

  const close = () => navigation.goBack();

  const applyBadDay = () => {
    setBadDayModeForToday(true);
    dismissMissedFollowUp();
    navigation.goBack();
  };

  const justDismiss = () => {
    dismissMissedFollowUp();
    navigation.goBack();
  };

  return (
    <Pressable style={styles.backdrop} onPress={close}>
      <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
        <View style={styles.grabber} />
        <Text style={styles.title}>{missedFollowUp.title}</Text>
        <Text style={styles.sub}>{message}</Text>

        <View style={styles.options}>
          {missedFollowUp.options.map((opt) => (
            <Pressable
              key={opt.id}
              onPress={() => setSelected(opt.id)}
              style={({ pressed }) => [
                styles.opt,
                selected === opt.id && styles.optOn,
                pressed && styles.optPressed,
              ]}
            >
              <Text
                style={[styles.optLabel, selected === opt.id && styles.optLabelOn]}
              >
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Card variant="muted" style={styles.hint}>
          <Text style={styles.hintText}>
            Missing a day does not reset your progress. Small steps still count.
          </Text>
        </Card>

        <PrimaryButton
          label={missedFollowUp.badDayCta}
          onPress={applyBadDay}
          style={styles.btn}
        />
        <PrimaryButton
          label="Back to Today"
          variant="secondary"
          onPress={justDismiss}
          style={styles.btn}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.canvas,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
    borderTopWidth: 1,
    borderColor: colors.borderSubtle,
  },
  grabber: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.lg,
  },
  title: { ...typography.title },
  sub: {
    ...typography.bodySmall,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    lineHeight: 23,
  },
  options: { marginBottom: spacing.md },
  opt: {
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginBottom: spacing.sm,
  },
  optOn: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryWash,
  },
  optPressed: { opacity: 0.94 },
  optLabel: { ...typography.body, fontSize: 16 },
  optLabelOn: { fontWeight: '600', color: colors.primary },
  hint: { marginBottom: spacing.lg },
  hintText: { ...typography.bodySmall, textAlign: 'center', lineHeight: 22 },
  btn: { width: '100%', marginBottom: spacing.sm },
});
