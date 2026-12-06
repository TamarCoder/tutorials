// Shown on screen. Keep these lines the same as the real files.
export const BUTTON_MARKUP_LINES = [
  '<button',
  '  type="button"',
  '  className={styles.button}',
  '  data-liked={isLiked}',
  '  onClick={onToggle}',
  '>',
] as const;

export const POP_STYLE_LINES = [
  ".button[data-liked='true'] .heart {",
  '  fill: var(--crimson);',
  '  animation: pop 0.6s $ease-spring;',
  '}',
] as const;
