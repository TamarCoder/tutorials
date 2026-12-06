import CardBack from './CardBack';
import CardFront from './CardFront';
import styles from './FlipCard.module.scss';

export type CardPose = 'idle' | 'lean' | 'press';

type FlipCardProps = {
  pose: CardPose;
  isFlipped: boolean;
  isResetting: boolean;
  onFlip: () => void;
};

// Two sides in one 3D box. The back side is turned half a circle,
// so it shows when the box turns.
export default function FlipCard({ pose, isFlipped, isResetting, onFlip }: FlipCardProps) {
  return (
    <button
      type="button"
      className={styles.scene}
      data-flipped={isFlipped}
      onClick={onFlip}
    >
      <span
        className={styles.card}
        data-pose={pose}
        data-instant={isResetting}
        data-cursor-target
      >
        <CardFront isLit={pose !== 'idle'} />
        <CardBack />
      </span>
    </button>
  );
}
