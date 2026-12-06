'use client';

import { useEffect, useRef, useState } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import PostCard from '../PostCard/PostCard';
import { BUTTON_MARKUP_LINES, POP_STYLE_LINES } from './codeSnippets';
import { useCursorTarget, type Point } from './useCursorTarget';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

// Where the cursor waits, bottom right, before it starts moving.
const CURSOR_START: Point = { x: 88, y: 86 };

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const heartTarget = useCursorTarget(screenRef);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (stage === 0) setIsLiked(false);
    if (stage === STAGE.heartPressed) setIsLiked(true);
  }, [stage]);

  const isPlaying = stage >= STAGE.cursorMoves;
  const isOnHeart = isPlaying && stage < STAGE.cursorLeaves;
  const cursor = isOnHeart && heartTarget ? heartTarget : CURSOR_START;

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Like <em>heart</em>
      </h1>

      <div className={styles.cardArea}>
        <PostCard
          isLiked={isLiked}
          isResetting={stage === 0}
          onToggle={() => setIsLiked((liked) => !liked)}
        />
      </div>

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="LikeButton.tsx" language="tsx" lines={BUTTON_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="LikeButton.module.scss" language="scss" lines={POP_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={isPlaying} isVisible />
    </section>
  );
}
