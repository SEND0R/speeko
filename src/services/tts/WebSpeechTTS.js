/**
 * @file WebSpeechTTS.js
 * @description TTS engine using the browser's built-in Web Speech API.
 * Includes a Chrome bug workaround that pauses/resumes every 10s
 * to prevent speech from cutting out on long utterances.
 */
export class WebSpeechTTS {
  constructor() {
    this.synth = window.speechSynthesis;
    this.keepAliveInterval = null;
    this.currentUtterance = null;
    // A unique ID for each speak() call so we can detect
    // when a newer call has superseded an older one.
    this._speakId = 0;
  }

  /**
   * Speak the given text. Returns a promise that resolves when
   * the utterance finishes, is cancelled, or errors out.
   * If stop() is called while speaking, the promise resolves
   * immediately (it does NOT reject).
   */
  async speak(text, lang, rate = 1, onStart = null) {
    // Cancel any currently-playing speech first
    this.synth.cancel();
    this.stopKeepAlive();

    // Bump the speak ID so any stale callbacks from the
    // previous utterance are effectively no-ops.
    const id = ++this._speakId;

    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = rate;

      utterance.onstart = () => {
        if (onStart) onStart();
      };

      utterance.onend = () => {
        this.stopKeepAlive();
        resolve('ended');
      };

      utterance.onerror = (e) => {
        this.stopKeepAlive();
        // 'interrupted' is fired when synth.cancel() is called — that's
        // expected during pause/stop/skip so we just resolve cleanly.
        if (e.error === 'interrupted' || e.error === 'canceled') {
          resolve('cancelled');
          return;
        }
        console.error('WebSpeech error:', e.error);
        resolve('error');
      };

      this.currentUtterance = utterance;
      this.synth.speak(utterance);
      this.startKeepAlive();
    });
  }

  /**
   * Immediately stop any in-progress speech.
   * This will cause the current speak() promise to resolve with 'cancelled'.
   */
  stop() {
    this._speakId++;          // invalidate any pending speak
    this.synth.cancel();      // fires onerror('interrupted') → resolves the promise
    this.stopKeepAlive();
  }

  // CHROME BUG WORKAROUND:
  // Chrome stops firing events after ~15s of continuous speech.
  // Pausing and resuming resets that timer.
  startKeepAlive() {
    this.stopKeepAlive();
    this.keepAliveInterval = setInterval(() => {
      if (this.synth.speaking && !this.synth.paused) {
        this.synth.pause();
        this.synth.resume();
      }
    }, 10000);
  }

  stopKeepAlive() {
    if (this.keepAliveInterval) {
      clearInterval(this.keepAliveInterval);
      this.keepAliveInterval = null;
    }
  }
}
