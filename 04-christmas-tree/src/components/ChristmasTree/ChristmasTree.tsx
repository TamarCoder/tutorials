import TreeGarland from './TreeGarland';
import TreeGifts from './TreeGifts';
import TreeLights from './TreeLights';
import TreeStar from './TreeStar';
import TreeTier, { TIERS } from './TreeTier';
import styles from './ChristmasTree.module.scss';

type ChristmasTreeProps = {
  isBuilt: boolean;
  isLit: boolean;
  isResetting: boolean;
  onToggleLights: () => void;
};

export default function ChristmasTree({
  isBuilt,
  isLit,
  isResetting,
  onToggleLights,
}: ChristmasTreeProps) {
  return (
    <div
      className={styles.tree}
      data-built={isBuilt}
      data-lit={isLit}
      data-instant={isResetting}
    >
      <svg className={styles.paints} aria-hidden="true">
        <defs>
          <linearGradient id="tier-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.54 0.15 155)" />
            <stop offset="1" stopColor="oklch(0.3 0.09 162)" />
          </linearGradient>
          <linearGradient id="tier-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="white" stopOpacity="0.16" />
            <stop offset="0.5" stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="black" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="trunk-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="oklch(0.42 0.08 50)" />
            <stop offset="1" stopColor="oklch(0.28 0.06 45)" />
          </linearGradient>
        </defs>
      </svg>
      {TIERS.map((name, order) => (
        <TreeTier key={name} name={name} order={order} />
      ))}
      <TreeGarland isBuilt={isBuilt} />
      <TreeLights isBuilt={isBuilt} isLit={isLit} />
      <TreeGifts isBuilt={isBuilt} />
      <TreeStar isBuilt={isBuilt} isPressed={isLit} onPress={onToggleLights} />
    </div>
  );
}
