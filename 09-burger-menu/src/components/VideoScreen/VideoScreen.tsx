'use client';

import { useRef } from 'react';
import BurgerMenu from '../BurgerMenu/BurgerMenu';
import CodePanel from '../CodePanel/CodePanel';
import FakePage from '../FakePage/FakePage';
import FakeCursor from '../FakeCursor/FakeCursor';
import { BURGER_MARKUP_LINES, OVERLAY_STYLE_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const buttonTarget = useCursorTarget(screenRef);

  const isOpen = stage >= STAGE.menuOpens;
  const isOnButton = stage >= STAGE.cursorMoves && stage < STAGE.markupShown;
  const cursor = isOnButton && buttonTarget ? buttonTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Burger <em>menu</em>
      </h1>

      <FakePage />

      <BurgerMenu isOpen={isOpen} onToggle={() => undefined} />

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="BurgerButton.tsx" language="tsx" lines={BURGER_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="MenuOverlay.module.scss" language="scss" lines={OVERLAY_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={stage >= STAGE.cursorMoves} isVisible />
    </section>
  );
}
