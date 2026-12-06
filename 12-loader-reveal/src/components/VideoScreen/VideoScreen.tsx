'use client';

import CodePanel from '../CodePanel/CodePanel';
import LandingPage from '../LandingPage/LandingPage';
import Loader from '../Loader/Loader';
import { LOADER_MARKUP_LINES, RING_STYLE_LINES } from './codeSnippets';
import { STAGE, useVideoStage } from './useVideoStage';
import styles from './VideoScreen.module.scss';

export default function VideoScreen() {
  const stage = useVideoStage();
  const isInstant = stage === 0;

  return (
    <section className={styles.screen} data-reset={stage === 0}>
      <div className={styles.blob} aria-hidden="true" />
      <LandingPage isRevealed={stage >= STAGE.pageRevealed} isInstant={isInstant} />

      <Loader
        phase={stage >= STAGE.logoShown ? 'done' : 'spinning'}
        isGone={stage >= STAGE.pageRevealed}
        isInstant={isInstant}
      />

      <div className={styles.panels}>
        <div className={styles.slot} data-visible={stage >= STAGE.markupShown}>
          <CodePanel fileName="Loader.tsx" language="tsx" lines={LOADER_MARKUP_LINES} />
        </div>
        <div className={styles.slot} data-visible={stage >= STAGE.stylesShown}>
          <CodePanel fileName="Ring.module.scss" language="scss" lines={RING_STYLE_LINES} />
        </div>
      </div>
    </section>
  );
}
