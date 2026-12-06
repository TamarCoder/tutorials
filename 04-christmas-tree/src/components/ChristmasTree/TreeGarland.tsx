import type { CSSProperties } from 'react';
import { SWAGS, buildSwagPath } from './garland';
import styles from './TreeGarland.module.scss';

type TreeGarlandProps = {
  isBuilt: boolean;
};

// Gold strings that draw themselves once the tree stands.
export default function TreeGarland({ isBuilt }: TreeGarlandProps) {
  return (
    <svg
      className={styles.garland}
      data-built={isBuilt}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {SWAGS.map((swag, index) => (
        <path
          key={index}
          d={buildSwagPath(swag)}
          pathLength={1}
          className={styles.swag}
          style={{ '--s': index } as CSSProperties}
        />
      ))}
    </svg>
  );
}
