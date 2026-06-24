/**
 * @file TTSContext.jsx
 * @description Central context for all TTS playback state.
 *
 * Uses a "generation" counter to prevent race conditions:
 * every action (play/pause/stop/skip) bumps generationRef,
 * and the async play loop exits if its captured generation
 * no longer matches the current one.
 *
 * CHANGE: Now uses TextProcessor.splitIntoLines() (line-by-line)
 * instead of splitIntoSentences(). Empty lines are skipped during
 * TTS playback but still kept in the array for display fidelity.
 */
import React, { createContext, useState, useRef, useCallback } from 'react';
import { TTSFactory } from '../services/tts/TTSFactory';
import { TextProcessor } from '../services/TextProcessor';
import { LanguageDetector } from '../services/LanguageDetector';

export const TTSContext = createContext();

export const TTSProvider = ({ children }) => {
  // "lines" holds the text split by newlines — preserving original formatting
  const [text, setText] = useState('');
  const [lines, setLines] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [speed, setSpeed] = useState(1);

  const engineRef = useRef(TTSFactory.getEngine());

  // Generation counter — bumped on every play/pause/stop/skip.
  const generationRef = useRef(0);

  // Ref-mirrors so async closures always read the latest values.
  const speedRef = useRef(1);
  const linesRef = useRef([]);
  const currentIndexRef = useRef(-1);

  /* ---------- helpers ---------- */

  /** Stop the TTS engine and invalidate any running play loop */
  const cancelCurrentPlayback = useCallback(() => {
    generationRef.current++;
    engineRef.current.stop();
  }, []);

  /** Sync the currentIndex ref whenever state changes */
  const updateIndex = useCallback((idx) => {
    currentIndexRef.current = idx;
    setCurrentIndex(idx);
  }, []);

  /* ---------- public API ---------- */

  /** Load new text — splits into lines and resets playback */
  const loadText = useCallback((newText) => {
    cancelCurrentPlayback();
    setText(newText);
    const split = TextProcessor.splitIntoLines(newText);
    setLines(split);
    linesRef.current = split;
    updateIndex(0);
    setIsPlaying(false);
    setIsLoading(false);
  }, [cancelCurrentPlayback, updateIndex]);

  /**
   * Start (or resume) reading from `startIndex`.
   * Empty lines are skipped (no TTS) but the highlight still
   * moves through them briefly so the user sees progress.
   */
  const play = useCallback(async (startIndex) => {
    const allLines = linesRef.current;
    if (allLines.length === 0) return;

    // Clamp
    const idx = Math.max(0, Math.min(startIndex, allLines.length - 1));

    // Kill any existing loop, then start a NEW generation
    cancelCurrentPlayback();
    const myGen = generationRef.current;

    setIsPlaying(true);
    updateIndex(idx);

    for (let i = idx; i < allLines.length; i++) {
      // Bail out if another action bumped the generation
      if (generationRef.current !== myGen) return;

      updateIndex(i);

      const line = allLines[i].trim();

      // Skip truly empty lines — just pause briefly so the
      // highlight visibly moves past them.
      if (line.length === 0) {
        await new Promise((r) => setTimeout(r, 150));
        continue;
      }

      const lang = LanguageDetector.detect(line);
      const rate = speedRef.current;

      setIsLoading(true);
      const result = await engineRef.current.speak(line, lang, rate, () => {
        setIsLoading(false);
      });
      setIsLoading(false); // fallback

      // After await — check generation again
      if (generationRef.current !== myGen) return;
      if (result === 'cancelled') return;
    }

    // Finished all lines naturally
    if (generationRef.current === myGen) {
      setIsPlaying(false);
      updateIndex(0);
    }
  }, [cancelCurrentPlayback, updateIndex]);

  /** Pause — stops speech, keeps current position */
  const pause = useCallback(() => {
    cancelCurrentPlayback();
    setIsPlaying(false);
  }, [cancelCurrentPlayback]);

  /** Stop — resets to beginning */
  const stop = useCallback(() => {
    cancelCurrentPlayback();
    setIsPlaying(false);
    setIsLoading(false);
    updateIndex(0);
  }, [cancelCurrentPlayback, updateIndex]);

  /** Skip forward one line; if playing, restart playback from there */
  const skipForward = useCallback(() => {
    const allLines = linesRef.current;
    if (allLines.length === 0) return;

    const next = Math.min(currentIndexRef.current + 1, allLines.length - 1);
    cancelCurrentPlayback();
    updateIndex(next);

    // Re-start playback from the new index if we were playing
    // (use setTimeout so the cancelCurrentPlayback generation bump
    // has already taken effect before play() reads it)
    setIsPlaying((wasPlaying) => {
      if (wasPlaying) {
        setTimeout(() => play(next), 0);
      }
      return wasPlaying;
    });
  }, [cancelCurrentPlayback, updateIndex, play]);

  /** Skip backward one line */
  const skipBackward = useCallback(() => {
    const allLines = linesRef.current;
    if (allLines.length === 0) return;

    const prev = Math.max(currentIndexRef.current - 1, 0);
    cancelCurrentPlayback();
    updateIndex(prev);

    setIsPlaying((wasPlaying) => {
      if (wasPlaying) {
        setTimeout(() => play(prev), 0);
      }
      return wasPlaying;
    });
  }, [cancelCurrentPlayback, updateIndex, play]);

  /** Cycle through speed options */
  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => {
      const speeds = [0.5, 1, 1.5, 2, 3];
      const idx = speeds.indexOf(prev);
      const next = speeds[(idx + 1) % speeds.length];
      speedRef.current = next;
      return next;
    });
  }, []);

  return (
    <TTSContext.Provider value={{
      text,
      setText,
      loadText,
      lines,
      currentIndex,
      isPlaying,
      isLoading,
      play,
      pause,
      stop,
      skipForward,
      skipBackward,
      speed,
      cycleSpeed,
    }}>
      {children}
    </TTSContext.Provider>
  );
};
