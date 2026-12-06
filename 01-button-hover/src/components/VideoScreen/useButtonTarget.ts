'use client';

import { useLayoutEffect, useState, type RefObject } from 'react';

export type Point = { x: number; y: number };

// Finds where the button is, as a percent of the screen.
// The cursor aims at the right side of the button, near the arrow.
export function useButtonTarget(screenRef: RefObject<HTMLElement | null>) {
  const [target, setTarget] = useState<Point | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const screen = screenRef.current;
      const button = screen?.querySelector('button');
      if (!screen || !button) return;

      const screenBox = screen.getBoundingClientRect();
      const buttonBox = button.getBoundingClientRect();
      setTarget({
        x: ((buttonBox.left + buttonBox.width * 0.62 - screenBox.left) / screenBox.width) * 100,
        y: ((buttonBox.top + buttonBox.height * 0.55 - screenBox.top) / screenBox.height) * 100,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [screenRef]);

  return target;
}
