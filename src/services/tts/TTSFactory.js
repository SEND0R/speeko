import { WebSpeechTTS } from './WebSpeechTTS';

// Currently we only have WebSpeech API fully implemented.
// Piper can be added as another strategy.
export class TTSFactory {
  static getEngine() {
    // For now, return WebSpeechTTS directly
    return new WebSpeechTTS();
  }
}
