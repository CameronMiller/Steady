/** Product microcopy — warm, precise, clinician-grounded (not diagnostic). */

export const disclaimers = {
  short:
    'Steady supports your routine between visits. It is not a medical device, does not diagnose, and does not replace your clinician.',
};

export const sessionEncouragement = {
  preFace:
    'A 30-second snapshot before you move. Over time, this helps you see patterns—not to score today.',
  postFace:
    'Check in after you finish. There is no pass or fail; we are building a kinder picture together.',
  badDayIntro:
    'Your numbers suggest today might feel heavier. A shorter, softer session still counts—and is a smart choice.',
  badDayConfirm: 'Use easier plan',
  standardPlan: 'Keep my usual plan',
};

export const missedFollowUp = {
  title: 'We missed you yesterday',
  subtitle: 'Life happens. What felt most true?',
  options: [
    { id: 'forgot', label: 'I forgot' },
    { id: 'symptomatic', label: 'I felt too off' },
    { id: 'busy', label: 'I ran out of time' },
    { id: 'unsure', label: 'I was not sure what to do' },
  ] as const,
  responses: {
    forgot:
      'That is normal. Pick up when you can—no need to push harder to “catch up.”',
    symptomatic:
      'Your body gets a vote. If you are still rough today, Easier plan shortens everything.',
    busy:
      'Even a few minutes count. We will keep the next session light when you open the app.',
    unsure:
      'We will guide you one step at a time. Start session whenever you want a clear path.',
  },
  badDayCta: 'Turn on easier plan for today',
};

export const progressCopy = {
  headline: 'Progress',
  sub: 'Single days bounce. Trends tell a clearer story—use them with your care team if helpful.',
  sectionOverview: 'Overview',
  sectionTrend: 'How you have been feeling',
  emptySessionsTitle: 'No sessions logged yet',
  emptySessionsBody:
    'Complete a session from Today and a simple timeline will grow here on your device.',
  footerNote:
    'One score rarely tells the whole story. Bring patterns to your clinician when they help the conversation.',
  therapistDemoTitle: 'For collaborators',
  therapistDemoBody:
    'Open a mock clinician view: adherence, trends, and home plan — all sample data for demos.',
  therapistDemoCta: 'Clinician demo view',
};

export const sessionSummary = {
  improved:
    'Some people feel a little different right after movement—not always “better” immediately, and that is okay.',
  steady:
    'Showing up regularly matters more than any one number. Keep going at the pace that fits.',
  tougher:
    'Hard days happen. They do not erase progress. Rest and smaller steps are still part of rehab.',
  title: 'Session complete',
  clinicianCardTitle: 'For your next visit',
  clinicianCardBody:
    'Notes stay on this device in the prototype. Later, you could export a short summary for your clinician—not for diagnosing, just for context.',
  cta: 'Back to Today',
};

export const onboardingCopy = {
  welcomeLead:
    'A quiet place to keep vestibular rehab on track between appointments—with your clinician still in charge of care.',
  welcomeBody:
    'We will ask a few light questions once so Today feels personal. Nothing here replaces medical advice.',
  stepBaseline: 'Step 1 of 4',
  stepTriggers: 'Step 2 of 4',
  stepSteadiness: 'Step 3 of 4',
  stepDone: 'Step 4 of 4',
  finishBody:
    'Open Today when you have a few minutes. Quick check-ins bookend each session so progress feels visible, not stressful.',
  ctaContinue: 'Continue',
  ctaStart: 'Go to Today',
  ctaBack: 'Back',
};

export const todayCopy = {
  kicker: 'Steady',
  title: 'Today',
  subtitle: 'Small session, your timing.',
  sessionEyebrow: 'Planned session',
  sessionTitleFull: 'Balance & gaze',
  sessionTitleLight: 'Gentle movement',
  startCta: 'Start session',
  checkinsEyebrow: 'Check-ins',
  checkinsFresh:
    'Before and after each session, a quick tap-in. Patterns emerge over weeks, not single scores.',
  checkinsReturning:
    'Your last pre-session is saved. We will refresh when you start again.',
  rhythmEyebrow: 'This week',
  rhythmStreak: 'day streak',
  rhythmCompletion: 'plan kept',
  missedEyebrow: 'Yesterday',
  missedTitle: 'No session logged',
  missedBody: 'Tap if you want a kind check-in—totally optional.',
  missedCta: 'How are you doing?',
  triggersLabel: 'You mentioned',
};

export const guidedCopy = {
  exit: 'Exit',
  timerEyebrow: 'Timer',
  /** Shown before the user starts the countdown */
  timerIdleHint:
    'Read the instructions above. Start the timer when you are ready—nothing begins until you tap.',
  timerPlanned: 'Planned duration',
  startTimer: 'Start timer',
  timerReady: 'Timer done—move on whenever you are ready',
  skipTimer: 'Skip timer',
  back: 'Back',
  finish: 'Finish',
  nextExercise: 'Next exercise',
  emptyTitle: 'Nothing to show yet',
  emptyBody: 'Go back to Today and start a session—we will load your exercises there.',
  emptyCta: 'Return to Today',
};

export const preSessionCopy = {
  title: 'Before you move',
  suggestTitle: 'Easier plan?',
  badDayNote: 'Easier plan is on—fewer moves, shorter holds.',
};
