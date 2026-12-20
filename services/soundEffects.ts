import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const SOUND_WRONG = require('../assets/sounds/wrong.mp3');
const SOUND_CORRECT = require('../assets/sounds/correct.mp3');
const SOUND_FAIL = require('../assets/sounds/faild.mp3');

let wrongPlayer: any = null;
let correctPlayer: any = null;
let failPlayer: any = null;
let audioModeConfigured = false;

async function ensureAudioMode() {
  if (audioModeConfigured) return;
  try {
    if (setAudioModeAsync) {
      await setAudioModeAsync({
        playsInSilentMode: true,
      });
    }
    audioModeConfigured = true;
  } catch (e) {
    // Non-fatal fallback
  }
}

/**
 * Plays the correct sound when a word is learned / passed via "I Know This".
 */
export async function playPassWordSound(): Promise<void> {
  return playCorrectQuestionSound();
}

/**
 * Plays a gentle error sound when a question is answered incorrectly.
 */
export async function playWrongQuestionSound(): Promise<void> {
  try {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
    await ensureAudioMode();
    if (!wrongPlayer) {
      wrongPlayer = createAudioPlayer(SOUND_WRONG);
    }
    await wrongPlayer.seekTo(0);
    wrongPlayer.play();
  } catch (err) {
    console.warn('Failed to play wrong sound:', err);
  }
}

/**
 * Plays a bright ding when a question is answered correctly.
 */
export async function playCorrectQuestionSound(): Promise<void> {
  try {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
    await ensureAudioMode();
    if (!correctPlayer) {
      correctPlayer = createAudioPlayer(SOUND_CORRECT);
    }
    await correctPlayer.seekTo(0);
    correctPlayer.play();
  } catch (err) {
    console.warn('Failed to play correct sound:', err);
  }
}

/**
 * Plays the failure sound when failing the whole test.
 */
export async function playFailTestSound(): Promise<void> {
  try {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
    await ensureAudioMode();
    if (!failPlayer) {
      failPlayer = createAudioPlayer(SOUND_FAIL);
    }
    await failPlayer.seekTo(0);
    failPlayer.play();
  } catch (err) {
    console.warn('Failed to play fail test sound:', err);
  }
}

