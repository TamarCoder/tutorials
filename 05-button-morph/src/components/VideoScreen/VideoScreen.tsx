'use client';

import { useEffect, useRef } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import SignupCard from '../SignupCard/SignupCard';
import { BUTTON_MARKUP_LINES, MORPH_STYLE_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { useSubmitFlow } from './useSubmitFlow';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits, bottom right, before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const buttonTarget = useCursorTarget(screenRef);
  const { phase, press, reset } = useSubmitFlow();

  useEffect(() => {
    if (stage === 0) reset();
    if (stage === STAGE.buttonPressed) press();
  }, [stage]);

  const isPlaying = stage >= STAGE.cursorMoves;
  const isOnButton = isPlaying && stage < STAGE.cursorLeaves;
  const cursor = isOnButton && buttonTarget ? buttonTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Button <em>morph</em>
      </h1>

      <div className={styles.cardArea}>
        <SignupCard phase={phase} isResetting={stage === 0} onPress={press} />
      </div>

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="SubmitButton.tsx" language="tsx" lines={BUTTON_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="SubmitButton.module.scss" language="scss" lines={MORPH_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={isPlaying} isVisible />
    </section>
  );
}
