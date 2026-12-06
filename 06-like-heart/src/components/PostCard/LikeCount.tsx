import styles from './LikeCount.module.scss';

type LikeCountProps = {
  isLiked: boolean;
};

// Two numbers in a tall strip. A like slides the strip up one line.
export default function LikeCount({ isLiked }: LikeCountProps) {
  return (
    <span className={styles.window}>
      <span className={styles.reel} data-liked={isLiked}>
        <span>1,284</span>
        <span>1,285</span>
      </span>
    </span>
  );
}
