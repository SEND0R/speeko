/**
 * Detects if text is English or Hindi
 */
export class LanguageDetector {
  static detect(text) {
    if (!text) return 'en';
    
    // Devanagari range: U+0900 to U+097F
    const hindiChars = text.match(/[\u0900-\u097F]/g);
    const totalChars = text.replace(/\s/g, '').length;
    
    if (hindiChars && totalChars > 0) {
      if ((hindiChars.length / totalChars) > 0.5) {
        return 'hi';
      }
    }
    return 'en';
  }
}
