// Shown on screen. Keep these lines the same as the real files.
export const OPEN_CARD_LINES = [
  'function openCard() {',
  '  document.startViewTransition(() => {',
  '    flushSync(() => setIsOpen(true));',
  '  });',
  '}',
] as const;

export const MORPH_STYLE_LINES = [
  "[data-vt='card'] {",
  '  view-transition-name: card;',
  '}',
  '',
  '::view-transition-group(card) {',
  '  animation-duration: 0.9s;',
  '}',
] as const;
