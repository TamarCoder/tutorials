// Shown on screen. Keep these lines the same as the real files.
export const TIER_MARKUP_LINES = [
  '{TIERS.map((name, order) => (',
  '  <TreeTier key={name} name={name} order={order} />',
  '))}',
] as const;

export const DROP_STYLE_LINES = [
  '.tier {',
  '  transform: translateY(px(-560));',
  '  transition: transform 0.8s $ease-spring;',
  '  transition-delay: calc(var(--order) * 0.3s);',
  '}',
] as const;
