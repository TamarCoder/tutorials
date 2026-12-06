'use client';

import { useEffect, useRef } from 'react';
import CodePanel from '../CodePanel/CodePanel';
import FakeCursor from '../FakeCursor/FakeCursor';
import FeatureGrid from '../FeatureGrid/FeatureGrid';
import GlowField from '../GlowField/GlowField';
import { moveGlow } from '../GlowField/moveGlow';
import { CURSOR_PATH } from './cursorPath';
import { GLOW_STYLE_LINES, MOVE_GLOW_LINES } from './codeSnippets';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

export default function VideoScreen() {
  const screenRef = useRef<HTMLElement>(null);
  const stage = useVideoStage();
  const cursor = CURSOR_PATH[stage];
  const isPlaying = stage >= STAGE.firstCard;

  // The scripted cursor moves the light, like a real pointer would.
  useEffect(() => {
    screenRef.current?.style.setProperty('--mx', `${cursor.x}%`);
    screenRef.current?.style.setProperty('--my', `${cursor.y}%`);
  }, [cursor.x, cursor.y]);

  return (
    <section
      ref={screenRef}
      className={styles.screen}
      data-reset={stage === 0}
      data-scripted={isPlaying}
      onPointerMove={moveGlow}
    >
      <GlowField />

      <h1 className={styles.title}>
        Mouse <em>glow</em>
      </h1>

      <FeatureGrid />

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="moveGlow.ts" language="tsx" lines={MOVE_GLOW_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="GlowField.module.scss" language="scss" lines={GLOW_STYLE_LINES} />
        </div>
      </div>

      <FakeCursor x={cursor.x} y={cursor.y} isAnimated={isPlaying} isVisible />
    </section>
  );
}
