'use client';

import { useCallback, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { setCircleOrigin } from './circleOrigin';

export type Theme = 'light' | 'dark';

export function useThemeSwitch() {
  const [theme, setTheme] = useState<Theme>('light');

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Without an origin, or without the API, the theme changes at once.
  const switchTheme = useCallback((next: Theme, origin: Element | null) => {
    if (!origin || !('startViewTransition' in document)) {
      setTheme(next);
      return;
    }
    setCircleOrigin(origin);
    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
  }, []);

  return { theme, switchTheme };
}
