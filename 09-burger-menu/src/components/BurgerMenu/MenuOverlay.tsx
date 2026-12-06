import type { CSSProperties } from 'react';
import { MENU_LINKS } from './links';
import styles from './MenuOverlay.module.scss';

export default function MenuOverlay({ isOpen }: { isOpen: boolean }) {
  return (
    <nav className={styles.overlay} data-open={isOpen} aria-hidden={!isOpen}>
      <ul className={styles.links}>
        {MENU_LINKS.map((label, index) => (
          <li key={label} className={styles.link} style={{ '--i': index } as CSSProperties}>
            <span className={styles.number}>0{index + 1}</span>
            <span className={styles.text}>{label}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
