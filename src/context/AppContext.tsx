import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ALL_EXERCISES } from '../data/exercises';
import type { Exercise, SessionLog, SymptomScores, UserProfile } from '../types';

const STORAGE_ONBOARDING = '@steady/onboarding_complete';
const STORAGE_PROFILE = '@steady/profile';
const STORAGE_LOGS = '@steady/session_logs';
const STORAGE_MISSED = '@steady/show_missed_prompt';

const defaultScores = (): SymptomScores => ({
  dizziness: 4,
  visualSensitivity: 4,
  brainFog: 4,
  balanceConfidence: 5,
});

function averageScore(s: SymptomScores): number {
  const v =
    (s.dizziness +
      s.visualSensitivity +
      s.brainFog +
      (10 - s.balanceConfidence)) /
    4;
  return v;
}

/** Suggest gentler plan when burden feels elevated (prototype heuristic). */
export function shouldSuggestBadDayMode(scores: SymptomScores): boolean {
  return averageScore(scores) >= 5.25;
}

type AppContextValue = {
  isHydrated: boolean;
  onboardingComplete: boolean;
  profile: UserProfile | null;
  /** Completed session history (local only). */
  sessionLogs: SessionLog[];
  /** Exercises for the in-progress session (set when pre-check-in completes). */
  activeSessionPlan: Exercise[];
  badDayMode: boolean;
  preSessionScores: SymptomScores | null;
  postSessionScores: SymptomScores | null;
  /** Demo: show “missed yesterday” until user completes follow-up. */
  showMissedFollowUp: boolean;
  /** Today’s plan preview (respects Bad Day Mode for UI). */
  todaysExercises: Exercise[];
  completeOnboarding: (profile: UserProfile) => Promise<void>;
  dismissMissedFollowUp: () => void;
  setBadDayModeForToday: (value: boolean) => void;
  beginSessionWithPreScores: (scores: SymptomScores) => void;
  /** Locks in pre-session scores and builds today’s exercise list. Pass useBadDay to avoid stale state after a choice. */
  finalizePreSessionCheckIn: (
    scores: SymptomScores,
    options?: { useBadDay?: boolean }
  ) => void;
  setActivePlan: (exercises: Exercise[]) => void;
  completeSession: (post: SymptomScores) => Promise<void>;
  clearSessionDraft: () => void;
  resetPrototype: () => Promise<void>;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [sessionLogs, setSessionLogs] = useState<SessionLog[]>([]);
  const [activeSessionPlan, setActiveSessionPlan] = useState<Exercise[]>([]);
  const [badDayMode, setBadDayMode] = useState(false);
  const [preSessionScores, setPreSessionScores] = useState<SymptomScores | null>(
    null
  );
  const [postSessionScores, setPostSessionScores] = useState<SymptomScores | null>(
    null
  );
  const [showMissedFollowUp, setShowMissedFollowUp] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [ob, prof, logs, missed] = await Promise.all([
          AsyncStorage.getItem(STORAGE_ONBOARDING),
          AsyncStorage.getItem(STORAGE_PROFILE),
          AsyncStorage.getItem(STORAGE_LOGS),
          AsyncStorage.getItem(STORAGE_MISSED),
        ]);
        if (cancelled) return;
        setOnboardingComplete(ob === '1');
        if (prof) setProfile(JSON.parse(prof) as UserProfile);
        if (logs) setSessionLogs(JSON.parse(logs) as SessionLog[]);
        if (missed === '1') setShowMissedFollowUp(true);
        if (missed === '0') setShowMissedFollowUp(false);
      } finally {
        if (!cancelled) setIsHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const todaysExercises = useMemo(() => {
    const list = badDayMode ? ALL_EXERCISES.slice(0, 2) : ALL_EXERCISES;
    return list;
  }, [badDayMode]);

  const completeOnboarding = useCallback(async (p: UserProfile) => {
    setProfile(p);
    setOnboardingComplete(true);
    await AsyncStorage.multiSet([
      [STORAGE_ONBOARDING, '1'],
      [STORAGE_PROFILE, JSON.stringify(p)],
      [STORAGE_MISSED, '1'],
    ]);
    setShowMissedFollowUp(true);
  }, []);

  const dismissMissedFollowUp = useCallback(() => {
    setShowMissedFollowUp(false);
    void AsyncStorage.setItem(STORAGE_MISSED, '0');
  }, []);

  const setBadDayModeForToday = useCallback((value: boolean) => {
    setBadDayMode(value);
  }, []);

  const beginSessionWithPreScores = useCallback((scores: SymptomScores) => {
    setPreSessionScores(scores);
  }, []);

  const finalizePreSessionCheckIn = useCallback(
    (scores: SymptomScores, options?: { useBadDay?: boolean }) => {
      const useBad =
        options?.useBadDay !== undefined ? options.useBadDay : badDayMode;
      setPreSessionScores(scores);
      if (options?.useBadDay !== undefined) {
        setBadDayMode(options.useBadDay);
      }
      const plan = useBad ? ALL_EXERCISES.slice(0, 2) : [...ALL_EXERCISES];
      setActiveSessionPlan(plan);
    },
    [badDayMode]
  );

  const clearSessionDraft = useCallback(() => {
    setPreSessionScores(null);
    setPostSessionScores(null);
    setActiveSessionPlan([]);
  }, []);

  const completeSession = useCallback(
    async (post: SymptomScores) => {
      setPostSessionScores(post);
      const pre = preSessionScores ?? defaultScores();
      const log: SessionLog = {
        id: `${Date.now()}`,
        dateIso: new Date().toISOString(),
        pre,
        post,
        badDayMode,
        exerciseIds: activeSessionPlan.map((e) => e.id),
      };
      const next = [log, ...sessionLogs].slice(0, 60);
      setSessionLogs(next);
      await AsyncStorage.setItem(STORAGE_LOGS, JSON.stringify(next));
    },
    [preSessionScores, badDayMode, activeSessionPlan, sessionLogs]
  );

  const resetPrototype = useCallback(async () => {
    await AsyncStorage.multiRemove([
      STORAGE_ONBOARDING,
      STORAGE_PROFILE,
      STORAGE_LOGS,
      STORAGE_MISSED,
    ]);
    setOnboardingComplete(false);
    setProfile(null);
    setSessionLogs([]);
    setActiveSessionPlan([]);
    setBadDayMode(false);
    setPreSessionScores(null);
    setPostSessionScores(null);
    setShowMissedFollowUp(true);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      isHydrated,
      onboardingComplete,
      profile,
      sessionLogs,
      activeSessionPlan,
      badDayMode,
      preSessionScores,
      postSessionScores,
      showMissedFollowUp,
      todaysExercises,
      completeOnboarding,
      dismissMissedFollowUp,
      setBadDayModeForToday,
      beginSessionWithPreScores,
      finalizePreSessionCheckIn,
      setActivePlan: setActiveSessionPlan,
      completeSession,
      clearSessionDraft,
      resetPrototype,
    }),
    [
      isHydrated,
      onboardingComplete,
      profile,
      sessionLogs,
      activeSessionPlan,
      badDayMode,
      preSessionScores,
      postSessionScores,
      showMissedFollowUp,
      todaysExercises,
      completeOnboarding,
      dismissMissedFollowUp,
      setBadDayModeForToday,
      beginSessionWithPreScores,
      finalizePreSessionCheckIn,
      completeSession,
      clearSessionDraft,
      resetPrototype,
    ]
  );


  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
