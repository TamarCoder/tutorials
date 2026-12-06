import faceStyles from './FlipCard.module.scss';
import styles from './CardFront.module.scss';

type CardFrontProps = {
  isLit: boolean;
};

export default function CardFront({ isLit }: CardFrontProps) {
  return (
    <span
      className={`${faceStyles.surface} ${faceStyles.side} ${styles.front}`}
      data-lit={isLit}
    >
      <span className={styles.shine} />
      <span className={styles.brand}>VERDE</span>
      <span className={styles.chip} />
      <span className={styles.number}>•••• •••• •••• 2026</span>
      <span className={styles.holder}>Member since 2026</span>
    </span>
  );
}
