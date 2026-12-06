'use client';

import { useEffect, useState, type ReactNode } from 'react';
import styles from './PhoneStage.module.scss';

// G = show safe zones, H = hide the helper text (clean view for recording).
export default function PhoneStage({ children }: { children: ReactNode }) {
  const [safeZones, setSafeZones] = useState(false);
  const [hud, setHud] = useState(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (key === 'g') setSafeZones((value) => !value);
      if (key === 'h') setHud((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className={styles.page}>
      <div className={`${styles.stage} ${hud ? styles.rounded : ''}`}>
        {children}
        {safeZones && <div className={styles.safe} aria-hidden="true" />}
      </div>
      {hud && (
        <p className={styles.hud}>
          1080 × 1920 · <kbd>G</kbd> safe zones · <kbd>H</kbd> hide this text ·{' '}
          <kbd>R</kbd> replay
        </p>
      )}
    </main>
  );
}
