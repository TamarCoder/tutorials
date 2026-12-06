import type { CSSProperties } from 'react';
import { buildBoughPath } from './boughPath';
import styles from './TreeTier.module.scss';

export const TIERS = ['trunk', 'bottom', 'low', 'mid', 'high', 'upper', 'top'] as const;
type TierName = (typeof TIERS)[number];

const BOUGH_PATH = buildBoughPath();
const TRUNK_PATH = 'M0 0H100V100H0Z';

type TreeTierProps = {
  name: TierName;
  order: number;
};

export default function TreeTier({ name, order }: TreeTierProps) {
  const isTrunk = name === 'trunk';
  return (
    <svg
      className={`${styles.tier} ${styles[name]}`}
      style={{ '--order': order } as CSSProperties}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={isTrunk ? TRUNK_PATH : BOUGH_PATH} fill={`url(#${isTrunk ? 'trunk' : 'tier'}-fill)`} />
      {!isTrunk && <path d={BOUGH_PATH} fill="url(#tier-light)" />}
    </svg>
  );
}
