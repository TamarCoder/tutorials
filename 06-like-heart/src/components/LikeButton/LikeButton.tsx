import type { CSSProperties } from 'react';
import styles from './LikeButton.module.scss';

const SPARK_COUNT = 10;

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

type LikeButtonProps = {
  isLiked: boolean;
  onToggle: () => void;
};

// Sparks fly out in a circle. Each one gets its own angle.
export default function LikeButton({ isLiked, onToggle }: LikeButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      data-liked={isLiked}
      onClick={onToggle}
    >
      <span className={styles.ring} />
      {Array.from({ length: SPARK_COUNT }, (_, index) => (
        <span
          key={index}
          className={styles.spark}
          style={{ '--angle': `${index * (360 / SPARK_COUNT)}deg` } as CSSProperties}
        />
      ))}
      <svg className={styles.heart} viewBox="0 0 24 24" data-cursor-target aria-label="Like">
        <path d={HEART_PATH} />
      </svg>
    </button>
  );
}
