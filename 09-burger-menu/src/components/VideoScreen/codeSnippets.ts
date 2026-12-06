// Shown on screen. Keep these lines the same as the real files.
export const BURGER_MARKUP_LINES = [
  '<button',
  '  className={styles.burger}',
  '  data-open={isOpen}',
  '  onClick={onToggle}',
  '  aria-label="Menu"',
  '>',
] as const;

export const OVERLAY_STYLE_LINES = [
  'clip-path: circle(0 at var(--origin));',
  'transition: clip-path 0.9s $ease-out-expo;',
  "&[data-open='true'] {",
  '  clip-path: circle(px(2400) at var(--origin));',
  '}',
] as const;
