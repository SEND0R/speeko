/**
 * @file TextProcessor.js
 * @description Core text processing service for Speeko.
 *
 * CHANGE: No longer reformats text. Splits by lines (newlines) only,
 * preserving the original formatting exactly as the user pasted it.
 * Empty lines are kept as empty strings so vertical spacing is preserved
 * in the display.
 */

export class TextProcessor {
  /**
   * Splits raw text into an array of lines.
   * Each line is preserved exactly as-is — no whitespace normalization,
   * no sentence detection, no re-flowing.
   *
   * @param {string} text - Raw input text
   * @returns {string[]} Array of line strings (may include empty strings
   *   for blank lines)
   */
  static splitIntoLines(text) {
    if (!text || !text.trim()) return [];

    // Split on newline characters. This preserves the exact formatting
    // the user typed or that was extracted from the file.
    const lines = text.split(/\r?\n/);

    // If the entire text is just whitespace we already returned [].
    // But if the last element is an empty trailing newline, keep it
    // so the user sees the full document structure.
    return lines;
  }
}
