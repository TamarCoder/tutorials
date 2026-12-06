'use client';

import { useEffect, useState } from 'react';

// Which part of the video is playing.
export const STAGE = {
  cursorMoves: 1,
  cardLeans: 2,
  cardPressed: 3,
  cardFlips: 4,
  markupShown: 5,
  stylesShown: 6,
} as const;

// Milliseconds from the start of the video to each stage.
const STAGE_START_MS = [900, 2300, 3000, 3250, 5400, 7600];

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
