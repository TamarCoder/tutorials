import type { CSSProperties } from 'react';
import styles from './Snow.module.scss';

const FLAKE_COUNT = 26;

// Fixed numbers, so the server and the browser draw the same flakes.
function describeFlake(index: number): CSSProperties {
  return {
    left: `${(index * 37) % 100}%`,
    width: `${6 + (index % 4) * 3}px`,
    animationDuration: `${8 + (index % 5) * 2}s`,
    animationDelay: `${-((index * 7) % 13)}s`,
    opacity: 0.35 + (index % 4) * 0.15,
  };
}

export default function Snow() {
  return (
    <div className={styles.snow} aria-hidden="true">
      {Array.from({ length: FLAKE_COUNT }, (_, index) => (
        <span key={index} className={styles.flake} style={describeFlake(index)} />
      ))}
    </div>
  );
}
