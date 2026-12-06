import type { PointerEvent } from 'react';

// Stores the pointer position, as a percent of the element.
export function moveGlow(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (event.clientX - box.x) / box.width;
  el.style.setProperty('--mx', `${x * 100}%`);
  const y = (event.clientY - box.top) / box.height;
  el.style.setProperty('--my', `${y * 100}%`);
}
