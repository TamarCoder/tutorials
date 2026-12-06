import type { CSSProperties } from 'react';
import styles from './LandingPage.module.scss';
import TopBar from './TopBar';

type LandingPageProps = { isRevealed: boolean; isInstant: boolean };

const order = (index: number) => ({ '--i': index }) as CSSProperties;

export default function LandingPage({ isRevealed, isInstant }: LandingPageProps) {
  return (
    <div className={styles.page} data-revealed={isRevealed} data-instant={isInstant}>
      <header className={styles.bar} style={order(0)}>
        <TopBar />
      </header>
      <h1 className={styles.headline} style={order(1)}>
        Everything loads <em>beautifully.</em>
      </h1>
      <p className={styles.text} style={order(2)}>
        A calm start for every visit. Your page is ready, and it feels fast.
      </p>
      <div className={styles.actions} style={order(3)}>
        <span className={styles.primary}>Get started</span>
        <span className={styles.ghost}>Learn more</span>
      </div>
    </div>
  );
}
