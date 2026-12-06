'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Phase } from '../SubmitButton/SubmitButton';

const LOADING_MS = 1800;

// idle -> loading -> done. Pressing a finished button starts over.
export function useSubmitFlow() {
  const [phase, setPhase] = useState<Phase>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const reset = useCallback(() => {
    clearTimeout(timer.current);
    setPhase('idle');
  }, []);

  const press = useCallback(() => {
    if (phase === 'loading') return;
    if (phase === 'done') return reset();
    setPhase('loading');
    timer.current = setTimeout(() => setPhase('done'), LOADING_MS);
  }, [phase, reset]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { phase, press, reset };
}
