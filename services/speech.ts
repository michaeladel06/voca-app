import { Platform } from 'react-native';
import * as Speech from 'expo-speech';
import { createAudioPlayer, setAudioModeAsync, AudioPlayer } from 'expo-audio';

export interface SpeakOptions {
  slow?: boolean;
  rate?: number;
  pitch?: number;
  onDone?: () => void;
  onError?: (error: any) => void;
}

let activePlayer: AudioPlayer | null = null;
let activeSubscription: { remove: () => void } | null = null;
let audioModeSet = false;
let bestVoiceIdentifier: string | undefined = undefined;
let voiceSearchDone = false;

async function ensureAudioMode() {
  if (audioModeSet) return;
  try {
    if (setAudioModeAsync) {
      await setAudioModeAsync({
        playsInSilentMode: true,
        interruptionMode: 'mixWithOthers',
      });
    }
    audioModeSet = true;
  } catch {
    // Non-fatal
  }
}

async function findBestEnhancedVoice(): Promise<string | undefined> {
  if (voiceSearchDone) return bestVoiceIdentifier;
  voiceSearchDone = true;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    if (!voices || voices.length === 0) return undefined;

    // Look for enhanced / premium US English voices first
    const englishVoices = voices.filter(
      (v) => v.language && (v.language.startsWith('en-US') || v.language.startsWith('en_US') || v.language.startsWith('en'))
    );

    const enhanced = englishVoices.find(
      (v) =>
        (v.quality && String(v.quality).toLowerCase() === 'enhanced') ||
        (v.quality && String(v.quality).toLowerCase() === 'premium') ||
        v.name.includes('Enhanced') ||
        v.name.includes('Natural') ||
        v.name.includes('Online') ||
        v.name.includes('Google') ||
        v.name.includes('Siri') ||
        v.name.includes('Ava')
    );

    if (enhanced) {
      bestVoiceIdentifier = enhanced.identifier;
      return bestVoiceIdentifier;
    }

    const standardUS = englishVoices.find((v) => v.language.includes('US') || v.language.includes('us'));
    bestVoiceIdentifier = standardUS?.identifier || englishVoices[0]?.identifier;
    return bestVoiceIdentifier;
  } catch {
    return undefined;
  }
}

/**
 * Fallback to device synthesizer with enhanced voice configuration
 */
async function fallbackSpeech(text: string, options: SpeakOptions): Promise<void> {
  try {
    const voiceId = await findBestEnhancedVoice();
    const rate = options.slow ? 0.65 : (options.rate || 0.92);

    Speech.speak(text, {
      language: 'en-US',
      voice: voiceId,
      pitch: options.pitch || 1.0,
      rate,
      onDone: options.onDone,
      onError: options.onError,
    });
  } catch (err) {
    console.warn('Speech playback error:', err);
    options.onError?.(err);
  }
}

/**
 * Speaks text using the high-fidelity natural Google speech stream on mobile devices,
 * and high-quality browser synthesis on web, with automatic fallback when offline.
 */
export async function speakWord(text: string, options: SpeakOptions = {}): Promise<void> {
  const cleanText = text.trim();
  if (!cleanText) return;

  // On Web, use browser speech synthesis directly to prevent CORS restrictions
  if (Platform.OS === 'web') {
    await stopSpeech();
    return fallbackSpeech(cleanText, options);
  }

  // On Mobile (Android / iOS): Stream Google natural high-fidelity voice
  try {
    await stopSpeech();
    await ensureAudioMode();

    const streamUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(cleanText)}`;
    const player = createAudioPlayer({ uri: streamUrl });
    activePlayer = player;

    if (options.slow) {
      player.setPlaybackRate(0.75);
    }

    let finished = false;

    if (player.addListener) {
      activeSubscription = player.addListener('playbackStatusUpdate', (status: any) => {
        if (!status) return;

        if (status.didJustFinish && !finished) {
          finished = true;
          activeSubscription?.remove();
          activeSubscription = null;
          options.onDone?.();
        } else if (status.error && !finished) {
          finished = true;
          activeSubscription?.remove();
          activeSubscription = null;
          fallbackSpeech(cleanText, options);
        }
      });
    }

    player.play();
  } catch (err) {
    console.warn('Natural voice stream failed, falling back to device voice:', err);
    await fallbackSpeech(cleanText, options);
  }
}

export async function stopSpeech(): Promise<void> {
  try {
    if (activeSubscription) {
      activeSubscription.remove();
      activeSubscription = null;
    }
    if (activePlayer) {
      try {
        activePlayer.pause();
      } catch {
        // Player may already be stopped
      }
      activePlayer = null;
    }

    const isSpeaking = await Speech.isSpeakingAsync();
    if (isSpeaking) {
      await Speech.stop();
    }
  } catch (err) {
    console.warn('Speech stop error:', err);
  }
}
