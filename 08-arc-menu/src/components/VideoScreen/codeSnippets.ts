// Shown on screen. Keep these lines the same as the real files.
export const TRIGGER_MARKUP_LINES = [
  '<button',
  '  type="button"',
  '  className={styles.trigger}',
  '  data-open={isOpen}',
  '  onClick={onToggle}',
  '>',
] as const;

export const ITEM_STYLE_LINES = [
  '.item {',
  '  transform: translate(0, 0) scale(0.3);',
  '  transition: transform 0.6s $ease-spring;',
  '  transition-delay: calc(var(--i) * 60ms);',
  '}',
] as const;
