import faceStyles from './FlipCard.module.scss';
import styles from './CardBack.module.scss';

export default function CardBack() {
  return (
    <span className={`${faceStyles.surface} ${faceStyles.side} ${faceStyles.back} ${styles.paint}`}>
      <span className={styles.stripe} />
      <span className={styles.perks}>
        <span>✓ Early access</span>
        <span>✓ Free shipping</span>
        <span>✓ Priority support</span>
      </span>
    </span>
  );
}
