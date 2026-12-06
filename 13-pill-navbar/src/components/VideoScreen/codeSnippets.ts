// Shown on screen. Keep these lines the same as the real files.
export const LINK_MARKUP_LINES = [
  '<a',
  '  href={`#${item.label.toLowerCase()}`}',
  '  className={styles.link}',
  '  data-active={index === active}',
  '  onPointerEnter={() => onSelect(index)}',
] as const;

export const SLIDER_STYLE_LINES = [
  '.slider {',
  '  grid-area: 1 / 1;',
  '  transform: translateX(calc(var(--active) * 100%));',
  '  transition: transform 0.5s $ease-spring;',
  '}',
] as const;
