'use client';

import { useRef } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import HoverButton from '../HoverButton/HoverButton';
import { BUTTON_MARKUP_LINES, HOVER_STYLE_LINES } from './codeSnippets';
import { useButtonTarget, type Point } from './useButtonTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits, bottom right, before it starts moving.
const CURSOR_START: Point = { x: 88, y: 82 };

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const buttonTarget = useButtonTarget(screenRef);

  const isPlaying = stage >= STAGE.cursorMoves;
  const cursor = isPlaying && buttonTarget ? buttonTarget : CURSOR_START;

  return (
    <section
      ref={screenRef}
      className={styles.screen}
      data-reset={stage === 0}
    >
      <header className={styles.header}>
        <h1 className={styles.title}>
          Glow button <em>on hover</em>
        </h1>
      </header>

      <div className={styles.buttonArea}>
        <HoverButton isHovered={stage >= STAGE.buttonHovered} />
      </div>

      <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
        <CodePanel
          fileName="HoverButton.tsx"
          language="tsx"
          lines={BUTTON_MARKUP_LINES}
        />
      </div>
      <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
        <CodePanel
          fileName="HoverButton.module.scss"
          language="scss"
          lines={HOVER_STYLE_LINES}
        />
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={isPlaying} />
    </section>
  );
}
