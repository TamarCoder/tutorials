'use client';

import { useEffect, useRef, useState } from 'react';
import ChristmasTree from '../ChristmasTree/ChristmasTree';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import Snow from '../Snow/Snow';
import { DROP_STYLE_LINES, TIER_MARKUP_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits, bottom right, before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const starTarget = useCursorTarget(screenRef);
  const [isLit, setIsLit] = useState(false);

  useEffect(() => {
    if (stage === 0) setIsLit(false);
    if (stage === STAGE.lightsOn) setIsLit(true);
  }, [stage]);

  const isPlaying = stage >= STAGE.cursorMoves;
  const cursor = isPlaying && starTarget ? starTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <Snow />
      <h1 className={styles.title}>
        Christmas <em>tree</em>
      </h1>

      <div className={styles.treeArea}>
        <ChristmasTree
          isBuilt={stage >= STAGE.treeBuilds}
          isLit={isLit}
          isResetting={stage === 0}
          onToggleLights={() => setIsLit((lit) => !lit)}
        />
      </div>

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="ChristmasTree.tsx" language="tsx" lines={TIER_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="ChristmasTree.module.scss" language="scss" lines={DROP_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={isPlaying} isVisible />
    </section>
  );
}
