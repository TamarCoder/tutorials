'use client';

import { useLayoutEffect, useState, type RefObject } from 'react';
import type { Point } from './cursorPoint';

// Finds every nav item, as a percent of the screen, in page order.
export function useCursorTargets(screenRef: RefObject<HTMLElement | null>) {
  const [targets, setTargets] = useState<Point[]>([]);

  useLayoutEffect(() => {
    const measure = () => {
      const screen = screenRef.current;
      if (!screen) return;
      const screenBox = screen.getBoundingClientRect();
      const boxes = [...screen.querySelectorAll('[data-cursor-target]')];
      setTargets(
        boxes.map((element) => {
          const box = element.getBoundingClientRect();
          return {
            x: ((box.left + box.width / 2 - screenBox.left) / screenBox.width) * 100,
            y: ((box.top + box.height / 2 - screenBox.top) / screenBox.height) * 100,
          };
        }),
      );
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [screenRef]);

  return targets;
}
