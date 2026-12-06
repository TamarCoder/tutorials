// Shown on screen. Keep these lines the same as the real files.
export const MOVE_GLOW_LINES = [
  'const box = el.getBoundingClientRect();',
  'const x = (event.clientX - box.x) / box.width;',
  "el.style.setProperty('--mx', `${x * 100}%`);",
] as const;

export const GLOW_STYLE_LINES = [
  'background: radial-gradient(',
  '  circle px(700) at var(--mx) var(--my),',
  '  oklch(0.92 0.17 98 / 0.7),',
  '  oklch(0.7 0.2 45 / 0.3) 30%,',
  '  transparent 100%',
  ');',
] as const;
