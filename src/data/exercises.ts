import type { Exercise } from '../types';

/** Placeholder vestibular-style exercises — replace with clinician-approved content later. */
export const ALL_EXERCISES: Exercise[] = [
  {
    id: 'gaze-stab',
    name: 'Gaze stabilization',
    instructions:
      'Hold a target at eye level. Move your head slowly side to side while keeping the target clear. Stop if you feel uneasy—smaller movements are fine.',
    durationSeconds: 60,
    lightDurationSeconds: 30,
  },
  {
    id: 'head-turns',
    name: 'Head turns',
    instructions:
      'Stand with feet comfortable width. Turn your head left and right at a steady, gentle pace. Use a fixed point in the room to anchor your eyes when helpful.',
    durationSeconds: 45,
    lightDurationSeconds: 25,
  },
  {
    id: 'standing-balance',
    name: 'Standing balance',
    instructions:
      'Stand near support if needed. Feel your feet grounded. Shift weight slowly foot to foot, or hold a soft stance for a few breaths.',
    durationSeconds: 60,
    lightDurationSeconds: 35,
  },
  {
    id: 'visual-motion',
    name: 'Visual motion exposure',
    instructions:
      'Watch calm horizontal motion on a screen from a comfortable distance—or slowly scan a patterned wall. Keep it mild; you should stay in control.',
    durationSeconds: 45,
    lightDurationSeconds: 25,
  },
];

export const TRIGGER_OPTIONS = [
  'Grocery stores',
  'Crowds',
  'Screen use',
  'Driving',
  'Busy visual environments',
  'Poor sleep',
] as const;
