import styles from './TreeStar.module.scss';
import { buildStarPolygon } from './starShape';

const STAR_POLYGON = buildStarPolygon();

type TreeStarProps = {
  isBuilt: boolean;
  isPressed: boolean;
  onPress: () => void;
};

// The slot holds the glow. The button holds the star shape.
export default function TreeStar({ isBuilt, isPressed, onPress }: TreeStarProps) {
  return (
    <span className={styles.slot} data-built={isBuilt}>
      <button
        type="button"
        className={styles.star}
        style={{ clipPath: STAR_POLYGON }}
        data-pressed={isPressed}
        onClick={onPress}
        aria-label="Light the tree"
        data-cursor-target
      />
    </span>
  );
}
