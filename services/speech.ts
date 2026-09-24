import * as Speech from 'expo-speech';

export interface SpeakOptions {
  slow?: boolean;
  rate?: number;
  pitch?: number;
  onDone?: () => void;
  onError?: (error: any) => void;
}

export async function speakWord(text: string, options: SpeakOptions = {}): Promise<void> {
  try {
    const isSpeaking = await Speech.isSpeakingAsync();
    if (isSpeaking) {
      await Speech.stop();
    }

    const rate = options.slow ? 0.6 : (options.rate || 0.9);
    
    Speech.speak(text, {
      language: 'en-US',
      pitch: options.pitch || 1.0,
      rate,
      onDone: options.onDone,
      onError: options.onError,
    });
  } catch (err) {
    console.warn('Speech playback error:', err);
  }
}

export async function stopSpeech(): Promise<void> {
  try {
    await Speech.stop();
  } catch (err) {
    console.warn('Speech stop error:', err);
  }
}
