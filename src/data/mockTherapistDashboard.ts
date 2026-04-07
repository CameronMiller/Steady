/**
 * Mock-only data for the therapist demo dashboard.
 * Not tied to real patients or PHI — for stakeholder demos only.
 */

export const MOCK_THERAPIST_PATIENT = {
  displayName: 'Alex M.',
  initials: 'AM',
  /** ISO date string — demo */
  programStart: '2026-01-12',
  contextLine: 'PPPD · home VRT program',
} as const;

/** High-level adherence (aggregated demo numbers). */
export const MOCK_THERAPIST_ADHERENCE = {
  /** Fraction of prescribed sessions completed (demo). */
  completionRate: 0.82,
  streakDays: 5,
  /** Sessions logged in the last rolling 7 days */
  sessionsLast7Days: 5,
  /** Target sessions per week in this demo scenario */
  targetPerWeek: 5,
  /** Mon–Sun, true = session logged that day (demo pattern) */
  weekDots: [true, false, true, true, true, false, true] as const,
  /** Short clinician-facing notes (mock) */
  notes: ['Easier plan used twice (patient-led)', 'No red flags in self-reports'],
} as const;

/** One row per day: average of symptom burden sliders (demo), oldest → newest. */
export const MOCK_THERAPIST_BURDEN_7D: readonly number[] = [
  5.4, 5.1, 5.6, 4.9, 4.7, 4.5, 4.2,
];

/** Labels aligned with MOCK_THERAPIST_BURDEN_7D (short day names). */
export const MOCK_THERAPIST_DAY_LABELS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
] as const;

/**
 * Current prescribed plan (demo) — mirrors app exercise list for narrative consistency.
 */
export const MOCK_THERAPIST_PLAN = {
  label: 'Standard home program',
  variant: 'standard' as const,
  /** Exercise ids matching ALL_EXERCISES */
  exerciseIds: ['gaze-stab', 'head-turns', 'standing-balance', 'visual-motion'] as const,
  clinicianNote:
    'Patient self-selects easier plan on higher-symptom days; shorter holds per protocol.',
} as const;
