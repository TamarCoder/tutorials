'use client';

import { useEffect, useRef, useState } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import FlipCard, { type CardPose } from '../FlipCard/FlipCard';
import { BACKFACE_STYLE_LINES, FLIP_MARKUP_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits, bottom right, before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

function pickPose(stage: number): CardPose {
  if (stage >= STAGE.cardFlips) return 'idle';
  if (stage >= STAGE.cardPressed) return 'press';
  return stage >= STAGE.cardLeans ? 'lean' : 'idle';
}

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const cardTarget = useCursorTarget(screenRef);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (stage === 0) setIsFlipped(false);
    if (stage === STAGE.cardFlips) setIsFlipped(true);
  }, [stage]);

  const isPlaying = stage >= STAGE.cursorMoves;
  const cursor = isPlaying && cardTarget ? cardTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Card <em>flip</em>
      </h1>

      <div className={styles.cardArea}>
        <FlipCard
          pose={pickPose(stage)}
          isFlipped={isFlipped}
          isResetting={stage === 0}
          onFlip={() => setIsFlipped((flipped) => !flipped)}
        />
      </div>

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="FlipCard.tsx" language="tsx" lines={FLIP_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="FlipCard.module.scss" language="scss" lines={BACKFACE_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={isPlaying} isVisible />
    </section>
  );
}
