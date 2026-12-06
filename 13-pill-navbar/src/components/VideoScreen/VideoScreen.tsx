'use client';

import { useEffect, useRef, useState } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import PillNav from '../PillNav/PillNav';
import { LINK_MARKUP_LINES, SLIDER_STYLE_LINES } from './codeSnippets';
import type { Point } from './cursorPoint';
import { useCursorTargets } from './useCursorTargets';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

const CURSOR_START: Point = { x: 88, y: 86 };
// Below the code panels, so the arrow does not hide any code.
const CURSOR_REST: Point = { x: 90, y: 96 };
const EXPLORE = 1;
const PROFILE = 3;

function pickCursor(stage: number, targets: Point[]): Point {
  if (stage < STAGE.cursorToExplore || targets.length === 0) return CURSOR_START;
  if (stage >= STAGE.markupShown) return CURSOR_REST;
  return stage < STAGE.cursorToProfile ? targets[EXPLORE] : targets[PROFILE];
}

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const { stage, isPlaying } = useVideoStage();
  const targets = useCursorTargets(screenRef);
  const [active, setActive] = useState(0);
  const cursor = pickCursor(stage, targets);

  // The scripted cursor "hovers" the links. A real mouse does the same.
  useEffect(() => {
    if (stage === 0) setActive(0);
    if (stage === STAGE.exploreHovered) setActive(EXPLORE);
    if (stage === STAGE.profileHovered) setActive(PROFILE);
  }, [stage]);

  return (
    <section ref={screenRef} className={styles.screen} data-reset={stage === 0}>
      <h1 className={styles.title}>
        Pill <em>navbar</em>
      </h1>

      <PillNav active={active} onSelect={setActive} />

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="PillNav.tsx" language="tsx" lines={LINK_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="PillNav.module.scss" language="scss" lines={SLIDER_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={stage >= STAGE.cursorToExplore} isVisible={isPlaying} />
    </section>
  );
}
