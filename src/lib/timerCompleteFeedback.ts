import {
  Audio,
  InterruptionModeAndroid,
  InterruptionModeIOS,
} from 'expo-av';
import * as Haptics from 'expo-haptics';
import { Platform, Vibration } from 'react-native';

const CHIME = require('../../assets/sounds/timer-complete.wav');

/**
 * Best-effort silent / ringer detection. Returns null if unavailable (e.g. web, Expo Go).
 */
async function isSilentOrVibrateOnly(): Promise<boolean | null> {
  if (Platform.OS === 'web') return null;
  try {
    const vm = await import('react-native-volume-manager');
    if (Platform.OS === 'android') {
      const silent = await vm.isAndroidDeviceSilent();
      if (silent === null) return null;
      return silent === true;
    }
    if (Platform.OS === 'ios') {
      return await new Promise<boolean | null>((resolve) => {
        let settled = false;
        const sub = vm.addSilentListener((e: { isMuted: boolean }) => {
          if (settled) return;
          settled = true;
          sub.remove();
          resolve(e.isMuted);
        });
        setTimeout(() => {
          if (settled) return;
          settled = true;
          try {
            sub.remove();
          } catch {
            /* noop */
          }
          resolve(null);
        }, 650);
      });
    }
  } catch {
    return null;
  }
  return null;
}

/** Short, subtle vibration-style feedback (native: motor; iOS: haptic). */
async function playSilentFeedback(): Promise<void> {
  if (Platform.OS === 'ios') {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await new Promise((r) => setTimeout(r, 55));
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    return;
  }
  if (Platform.OS === 'android') {
    Vibration.cancel?.();
    Vibration.vibrate(110);
  }
}

/** Single pleasant chime; respects system silent / ringer when OS allows. */
async function playAudibleChime(): Promise<void> {
  await Audio.setAudioModeAsync({
    playsInSilentModeIOS: false,
    allowsRecordingIOS: false,
    staysActiveInBackground: false,
    playThroughEarpieceAndroid: false,
    shouldDuckAndroid: true,
    interruptionModeIOS: InterruptionModeIOS.DuckOthers,
    interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
  });

  const { sound } = await Audio.Sound.createAsync(CHIME, {
    shouldPlay: false,
    volume: 0.72,
    isLooping: false,
  });

  await sound.playAsync();

  sound.setOnPlaybackStatusUpdate((status) => {
    if (
      status.isLoaded &&
      'didJustFinish' in status &&
      status.didJustFinish
    ) {
      sound.unloadAsync().catch(() => {});
    }
  });
}

/**
 * When a session timer finishes: vibrate/haptic if silent / vibrate-only; otherwise a one-shot chime.
 * Unknown iOS state defaults to haptic-only (avoids surprise audio). Unknown Android tries chime.
 */
export async function playTimerCompleteFeedback(): Promise<void> {
  if (Platform.OS === 'web') return;

  const silent = await isSilentOrVibrateOnly();

  if (silent === true) {
    await playSilentFeedback();
    return;
  }

  if (silent === false) {
    try {
      await playAudibleChime();
    } catch {
      await playSilentFeedback();
    }
    return;
  }

  if (Platform.OS === 'ios') {
    await playSilentFeedback();
    return;
  }

  try {
    await playAudibleChime();
  } catch {
    await Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Success
    );
  }
}
