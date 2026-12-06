import LikeButton from '../LikeButton/LikeButton';
import LikeCount from './LikeCount';
import styles from './PostCard.module.scss';

type PostCardProps = {
  isLiked: boolean;
  isResetting: boolean;
  onToggle: () => void;
};

export default function PostCard({ isLiked, isResetting, onToggle }: PostCardProps) {
  return (
    <article className={styles.card} data-instant={isResetting}>
      <header className={styles.header}>
        <span className={styles.avatar} />
        <span className={styles.name}>studio.motion</span>
      </header>
      <div className={styles.art}>
        <span className={styles.sun} />
        <span className={styles.wave} />
      </div>
      <footer className={styles.footer}>
        <LikeButton isLiked={isLiked} onToggle={onToggle} />
        <div className={styles.meta}>
          <LikeCount isLiked={isLiked} />
          <span className={styles.label}>likes</span>
        </div>
      </footer>
    </article>
  );
}
