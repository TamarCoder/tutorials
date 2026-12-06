// Shown on screen. Keep these lines the same as the real files.
export const FLIP_MARKUP_LINES = [
  '<button',
  '  type="button"',
  '  className={styles.scene}',
  '  data-flipped={isFlipped}',
  '  onClick={onFlip}',
  '>',
] as const;

export const BACKFACE_STYLE_LINES = [
  '.side {',
  '  backface-visibility: hidden;',
  '}',
  '',
  '.back {',
  '  transform: rotateY(180deg);',
  '}',
] as const;
