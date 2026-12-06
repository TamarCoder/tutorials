'use client';

import { useEffect, useState } from 'react';

// Which part of the video is playing.
export const STAGE = {
  cursorMoves: 1,
  menuOpens: 2,
  cursorToItem: 3,
  itemActive: 4,
  markupShown: 5,
  stylesShown: 6,
} as const;

// Milliseconds from the start of the video to each stage.
const STAGE_START_MS = [900, 2900, 4700, 6300, 7000, 9200];

// Plays on load. Press R to play it again.
export function useVideoStage() {
  const [stage, setStage] = useState(0);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    setStage(0);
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

  return stage;
}
