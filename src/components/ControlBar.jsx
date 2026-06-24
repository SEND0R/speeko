/**
 * @file ControlBar.jsx
 * @description Playback controls — Play/Pause, Stop, Skip, Speed, Progress.
 */
import React, { useContext } from 'react';
import { Play, Pause, Square, SkipBack, SkipForward, Loader } from 'lucide-react';
import { TTSContext } from '../contexts/TTSContext';

export const ControlBar = () => {
  const {
    text,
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
  } = useContext(TTSContext);

  const total = lines.length;
  const current = total > 0 ? currentIndex + 1 : 0;
  const progress = total > 0 ? (current / total) * 100 : 0;

  const handlePlay = () => {
    // Compile text if it's the first play or if it changed?
    // Let's just always load the text when playing if not playing and at 0.
    // Actually, App.jsx handles compilation on text submit? No, the requirement says
    // "Hitting the global 'Play' button at the bottom bar should immediately compile the text and start streaming audio."
    if (currentIndex <= 0 && !isPlaying) {
       loadText(text);
       setTimeout(() => play(0), 50);
    } else {
       play(currentIndex >= 0 ? currentIndex : 0);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-2 max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div
        className="w-full flex items-center gap-2 text-xs"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span>{current} / {total}</span>
        <div
          className="flex-1 h-2 rounded-full overflow-hidden relative"
          style={{ backgroundColor: 'var(--border)' }}
        >
          <div
            className="absolute top-0 left-0 h-full transition-all duration-300"
            style={{ width: `${progress}%`, backgroundColor: 'var(--primary)' }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={skipBackward}
          className="p-2 transition-colors hover:opacity-70"
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Skip backward"
          disabled={!text.trim()}
        >
          <SkipBack className="w-6 h-6" />
        </button>

        {isLoading ? (
          <button
            className="p-3 text-white rounded-full"
            style={{ backgroundColor: 'var(--primary)' }}
            aria-label="Loading"
            disabled
          >
            <Loader className="w-8 h-8 animate-spin" />
          </button>
        ) : isPlaying ? (
          <button
            onClick={pause}
            className="p-3 text-white rounded-full hover:scale-105 transition-transform"
            style={{ backgroundColor: 'var(--primary)' }}
            aria-label="Pause"
          >
            <Pause className="w-8 h-8 fill-current" />
          </button>
        ) : (
          <button
            onClick={handlePlay}
            className="p-3 text-white rounded-full hover:scale-105 transition-transform"
            style={{ backgroundColor: 'var(--primary)' }}
            aria-label="Play"
            disabled={!text.trim()}
          >
            <Play className="w-8 h-8 fill-current ml-1" />
          </button>
        )}

        <button
          onClick={stop}
          className="p-2 transition-colors hover:opacity-70"
          style={{ color: 'var(--danger)' }}
          aria-label="Stop"
          disabled={!text.trim()}
        >
          <Square className="w-6 h-6 fill-current" />
        </button>

        <button
          onClick={skipForward}
          className="p-2 transition-colors hover:opacity-70"
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Skip forward"
          disabled={!text.trim()}
        >
          <SkipForward className="w-6 h-6" />
        </button>

        <button
          onClick={cycleSpeed}
          className="ml-4 px-3 py-1 rounded font-mono text-sm transition-colors hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
          }}
        >
          {speed.toFixed(1)}x
        </button>
      </div>
    </div>
  );
};

