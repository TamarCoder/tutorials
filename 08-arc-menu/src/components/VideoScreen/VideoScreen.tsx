'use client';

import { useRef } from 'react';
import ArcMenu from '../ArcMenu/ArcMenu';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import { ITEM_STYLE_LINES, TRIGGER_MARKUP_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };
// The heart sits one arc radius (300 of 1920 canvas px) above the button.
const HEART_RISE = (300 / 1920) * 100;
const HEART_INDEX = 2;

function pickCursor(stage: number, button: Point | null): Point {
  if (!button || stage < STAGE.cursorMoves || stage >= STAGE.markupShown) return CURSOR_START;
  if (stage < STAGE.cursorToItem) return button;
  return { x: button.x, y: button.y - HEART_RISE };
}

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const buttonTarget = useCursorTarget(screenRef);

  const isOpen = stage >= STAGE.menuOpens;
  const activeIndex = stage >= STAGE.itemActive ? HEART_INDEX : null;
  const cursor = pickCursor(stage, buttonTarget);

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Arc <em>menu</em>
      </h1>

      <div className={styles.menuArea}>
        <ArcMenu isOpen={isOpen} activeIndex={activeIndex} onToggle={() => undefined} />
      </div>

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="MenuTrigger.tsx" language="tsx" lines={TRIGGER_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="ArcMenu.module.scss" language="scss" lines={ITEM_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={stage >= STAGE.cursorMoves} isVisible />
    </section>
  );
}
