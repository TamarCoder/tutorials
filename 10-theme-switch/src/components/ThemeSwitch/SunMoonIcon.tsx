import { RAYS } from './rays';
import styles from './SunMoonIcon.module.scss';

export default function SunMoonIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <mask id="moon-cut">
        <rect width="24" height="24" fill="white" />
        <circle className={styles.cut} cx="24" cy="4" r="5.5" fill="black" />
      </mask>
      <circle cx="12" cy="12" r="6.5" fill="currentColor" mask="url(#moon-cut)" />
      <g className={styles.rays} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {RAYS.map((ray, index) => (
          <line key={index} x1={ray.from.x} y1={ray.from.y} x2={ray.to.x} y2={ray.to.y} />
        ))}
      </g>
    </svg>
  );
}
