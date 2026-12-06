// Shown on screen. Keep these lines the same as the real files.
export const LOADER_MARKUP_LINES = [
  '<div',
  '  className={styles.loader}',
  '  data-phase={phase}',
  '  data-gone={isGone}',
  '>',
] as const;

export const RING_STYLE_LINES = [
  '.ring {',
  '  stroke-dasharray: 70 219;',
  '  transition: stroke-dasharray 0.6s ease;',
  '}',
  ".ring[data-phase='done'] {",
  '  stroke-dasharray: 289 0;',
  '}',
] as const;
