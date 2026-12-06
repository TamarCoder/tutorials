// Shown on screen. Keep these lines the same as the real files.
export const SWITCH_LINES = [
  'document.startViewTransition(() => {',
  '  flushSync(() => setTheme(next));',
  '});',
] as const;

export const REVEAL_STYLE_LINES = [
  '::view-transition-new(root) {',
  '  animation: reveal 1s $ease-out-expo;',
  '}',
  '@keyframes reveal {',
  '  from { clip-path: circle(0 at var(--at)); }',
  '  to { clip-path: circle(var(--r) at var(--at)); }',
  '}',
] as const;
