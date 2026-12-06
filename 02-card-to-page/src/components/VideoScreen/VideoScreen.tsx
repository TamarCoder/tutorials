'use client';

import { useEffect, useRef } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import DetailPage from '../DetailPage/DetailPage';
import FakeCursor from '../FakeCursor/FakeCursor';
import TravelCard, { type CardPose } from '../TravelCard/TravelCard';
import { MORPH_STYLE_LINES, OPEN_CARD_LINES } from './codeSnippets';
import { useCardTransition } from './useCardTransition';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits, bottom right, before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

// After the page opens, the card goes back to its resting tilt.
function pickPose(stage: number): CardPose {
  if (stage >= STAGE.pageOpen) return 'idle';
  if (stage >= STAGE.cardPressed) return 'flat';
  return stage >= STAGE.cardLeans ? 'lean' : 'idle';
}

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const cardTarget = useCursorTarget(screenRef);
  const { isOpen, openCard, closeCard, resetCard } = useCardTransition();

  useEffect(() => {
    if (stage === 0) resetCard();
    if (stage === STAGE.pageOpen) openCard();
  }, [stage]);

  const isPlaying = stage >= STAGE.cursorMoves;
  const cursor = isPlaying && cardTarget ? cardTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Card <em>to page</em>
      </h1>

      <div className={styles.cardArea}>
        {!isOpen && <TravelCard pose={pickPose(stage)} onOpen={openCard} />}
      </div>

      {isOpen && <DetailPage onClose={closeCard} />}

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={isOpen && stage >= STAGE.markupShown}>
          <CodePanel fileName="useCardTransition.ts" language="tsx" lines={OPEN_CARD_LINES} />
        </div>
        <div className={styles.slot} data-visible={isOpen && stage >= STAGE.stylesShown}>
          <CodePanel fileName="globals.scss" language="scss" lines={MORPH_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor
        x={cursor.x}
        y={cursor.y}
        isAnimated={isPlaying}
        isVisible={stage < STAGE.pageOpen}
      />
    </section>
  );
}
