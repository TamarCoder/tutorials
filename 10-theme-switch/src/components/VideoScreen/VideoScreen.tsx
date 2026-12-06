'use client';

import { useEffect, useRef } from 'react';
import CelestialOrb from '../CelestialOrb/CelestialOrb';
import CodePanel from '../CodePanel/CodePanel';
import FakeApp from '../FakeApp/FakeApp';
import FakeCursor from '../FakeCursor/FakeCursor';
import ThemeToggle from '../ThemeSwitch/ThemeToggle';
import { useThemeSwitch } from '../ThemeSwitch/useThemeSwitch';
import { REVEAL_STYLE_LINES, SWITCH_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const toggleTarget = useCursorTarget(screenRef);
  const { theme, switchTheme } = useThemeSwitch();

  useEffect(() => {
    if (stage === 0) switchTheme('light', null);
    if (stage === STAGE.themeSwitches) {
      switchTheme('dark', screenRef.current?.querySelector('[data-cursor-target]') ?? null);
    }
  }, [stage, switchTheme]);

  const isOnToggle = stage >= STAGE.cursorMoves && stage < STAGE.markupShown;
  const cursor = isOnToggle && toggleTarget ? toggleTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Dark <em>mode</em>
      </h1>

      <CelestialOrb />

      <FakeApp
        toggle={
          <ThemeToggle
            theme={theme}
            onToggle={(origin) => switchTheme(theme === 'dark' ? 'light' : 'dark', origin)}
          />
        }
      />

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="useThemeSwitch.ts" language="tsx" lines={SWITCH_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="globals.scss" language="scss" lines={REVEAL_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={stage >= STAGE.cursorMoves} isVisible />
    </section>
  );
}
