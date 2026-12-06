import DuneArt from '../DuneArt/DuneArt';
import styles from './TravelCard.module.scss';

export type CardPose = 'idle' | 'lean' | 'flat';

type TravelCardProps = {
  pose: CardPose;
  onOpen: () => void;
};

// The button tilts in 3D. Its slab sits behind the face to give thickness.
export default function TravelCard({ pose, onOpen }: TravelCardProps) {
  return (
    <button
      type="button"
      className={styles.tilt}
      data-pose={pose}
      data-cursor-target
      onClick={onOpen}
    >
      <span className={styles.slab} />
      <span className={styles.face} data-vt="card">
        <span className={styles.art}>
          <DuneArt />
          <span className={styles.chip}>Sahara · 6 days</span>
        </span>
        <span className={styles.info}>
          <span className={styles.name} data-vt="title">Golden Hour</span>
          <span className={styles.note}>Quiet dunes, warm light</span>
        </span>
      </span>
    </button>
  );
}
