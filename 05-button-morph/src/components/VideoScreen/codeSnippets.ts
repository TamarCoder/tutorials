// Shown on screen. Keep these lines the same as the real files.
export const BUTTON_MARKUP_LINES = [
  '<button',
  '  type="button"',
  '  className={styles.button}',
  '  data-phase={phase}',
  '  onClick={onPress}',
  '>',
] as const;

export const MORPH_STYLE_LINES = [
  ".button[data-phase='loading'] {",
  '  width: px(160);',
  '  border-radius: 50%;',
  '}',
] as const;
