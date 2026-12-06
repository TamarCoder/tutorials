// Shown on screen. Keep these lines the same as the real files.
export const BUTTON_MARKUP_LINES = [
  '<button className={styles.cta}>',
  '  <span>Get started</span>',
  '  <span className={styles.arrow}>',
  '    <svg viewBox="0 0 24 24">…</svg>',
  '  </span>',
  '</button>',
] as const;

export const HOVER_STYLE_LINES = [
  '.cta:hover {',
  '  transform: scale(1.06);',
  '  animation: glow 1.8s ease-in-out infinite;',
  '}',
  '.cta:hover::after {',
  '  animation: ring 1.8s ease-out infinite;',
  '}',
] as const;
