export type SymptomKey =
  | 'dizziness'
  | 'visualSensitivity'
  | 'brainFog'
  | 'balanceConfidence';

/** 0–10 scale. Balance confidence: higher = steadier / more confident. */
export type SymptomScores = Record<SymptomKey, number>;

export interface UserProfile {
  baselineSymptoms: SymptomScores;
  triggers: string[];
  /** 1–5 self-rating of overall steadiness lately */
  steadinessRating: number;
}

export interface Exercise {
  id: string;
  name: string;
  instructions: string;
  durationSeconds: number;
  lightDurationSeconds?: number;
}

export interface SessionLog {
  id: string;
  dateIso: string;
  pre: SymptomScores;
  post: SymptomScores;
  badDayMode: boolean;
  exerciseIds: string[];
}

export const SYMPTOM_LABELS: Record<SymptomKey, string> = {
  dizziness: 'Dizziness',
  visualSensitivity: 'Visual sensitivity',
  brainFog: 'Brain fog',
  balanceConfidence: 'Balance confidence',
};
