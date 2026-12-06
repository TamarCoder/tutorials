'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';

const canMorph = () => 'startViewTransition' in document;

// Opens and closes the page. Browsers without the API just swap at once.
export function useCardTransition() {
  const [isOpen, setIsOpen] = useState(false);

  function openCard() {
    document.startViewTransition(() => {
      flushSync(() => setIsOpen(true));
    });
  }

  function closeCard() {
    document.startViewTransition(() => {
      flushSync(() => setIsOpen(false));
    });
  }

  return {
    isOpen,
    openCard: () => (canMorph() ? openCard() : setIsOpen(true)),
    closeCard: () => (canMorph() ? closeCard() : setIsOpen(false)),
    resetCard: () => setIsOpen(false),
  };
}
