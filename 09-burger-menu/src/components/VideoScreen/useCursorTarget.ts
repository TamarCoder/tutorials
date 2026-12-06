'use client';

import { useLayoutEffect, useState, type RefObject } from 'react';

export type Point = { x: number; y: number };

// Finds the burger button, as a percent of the screen.
// The cursor aims at its middle.
export function useCursorTarget(screenRef: RefObject<HTMLElement | null>) {
  const [target, setTarget] = useState<Point | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const screen = screenRef.current;
      const element = screen?.querySelector('[data-cursor-target]');
      if (!screen || !element) return;

      const screenBox = screen.getBoundingClientRect();
      const targetBox = element.getBoundingClientRect();
      setTarget({
        x: ((targetBox.left + targetBox.width * 0.5 - screenBox.left) / screenBox.width) * 100,
        y: ((targetBox.top + targetBox.height * 0.5 - screenBox.top) / screenBox.height) * 100,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [screenRef]);

  return target;
}
