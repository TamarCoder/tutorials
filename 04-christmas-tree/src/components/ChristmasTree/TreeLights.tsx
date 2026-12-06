import type { CSSProperties } from 'react';
import { SWAGS, findPointOnSwag } from './garland';
import styles from './TreeLights.module.scss';

// Bulbs hang from the garland. A longer swag holds more of them.
const BULBS_PER_SWAG = [2, 3, 3, 4, 5];

const BULB_SPOTS = SWAGS.flatMap((swag, row) =>
  Array.from({ length: BULBS_PER_SWAG[row] }, (_, slot) => {
    const [x, y] = findPointOnSwag(swag, (slot + 1) / (BULBS_PER_SWAG[row] + 1));
    return [x, y + 2.6] as const;
  }),
);

const BULB_COLORS = ['berry', 'gold', 'frost'] as const;

function placeBulb([x, y]: readonly [number, number], index: number): CSSProperties {
  return { left: `${x}%`, top: `${y}%`, '--i': index } as CSSProperties;
}

type TreeLightsProps = {
  isBuilt: boolean;
  isLit: boolean;
};

export default function TreeLights({ isBuilt, isLit }: TreeLightsProps) {
  return (
    <>
      {BULB_SPOTS.map((spot, index) => (
        <span
          key={index}
          className={`${styles.bulb} ${styles[BULB_COLORS[index % 3]]}`}
          style={placeBulb(spot, index)}
          data-built={isBuilt}
          data-lit={isLit}
        />
      ))}
    </>
  );
}
