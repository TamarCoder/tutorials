'use client';

import { useEffect, useState } from 'react';

// Which part of the video is playing.
export const STAGE = {
  cursorToExplore: 1,
  exploreHovered: 2,
  cursorToProfile: 3,
  profileHovered: 4,
  markupShown: 5,
  stylesShown: 6,
} as const;

// Milliseconds from the start of the video to each stage.
const STAGE_START_MS = [900, 2800, 3700, 5600, 6800, 8800];

// Idle until you press R, so the nav answers your own mouse first.
export function useVideoStage() {
  const [stage, setStage] = useState(0);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    setStage(0);
    if (playCount === 0) return;
    const timers = STAGE_START_MS.map((ms, index) =>
      setTimeout(() => setStage(index + 1), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [playCount]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'r') setPlayCount((count) => count + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return { stage, isPlaying: playCount > 0 };
}
