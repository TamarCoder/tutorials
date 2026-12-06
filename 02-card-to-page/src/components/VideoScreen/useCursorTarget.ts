'use client';

import { useLayoutEffect, useState, type RefObject } from 'react';

export type Point = { x: number; y: number };

// Finds the card, as a percent of the screen.
// The cursor aims at the lower right of the card.
export function useCursorTarget(screenRef: RefObject<HTMLElement | null>) {
  const [target, setTarget] = useState<Point | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const screen = screenRef.current;
      const card = screen?.querySelector('[data-cursor-target]');
      if (!screen || !card) return;

      const screenBox = screen.getBoundingClientRect();
      const cardBox = card.getBoundingClientRect();
      setTarget({
        x: ((cardBox.left + cardBox.width * 0.72 - screenBox.left) / screenBox.width) * 100,
        y: ((cardBox.top + cardBox.height * 0.64 - screenBox.top) / screenBox.height) * 100,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [screenRef]);

  return target;
}
