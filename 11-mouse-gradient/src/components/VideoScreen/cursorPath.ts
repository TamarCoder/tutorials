import type { Point } from './cursorPoint';

// Where the cursor is at each stage: the four cards, then a rest point below the panels.
export const CURSOR_START: Point = { x: 88, y: 86 };

export const CURSOR_PATH: readonly Point[] = [
  CURSOR_START,
  { x: 28, y: 26 },
  { x: 72, y: 26 },
  { x: 72, y: 42 },
  { x: 28, y: 42 },
  { x: 90, y: 96 },
  { x: 90, y: 96 },
];
