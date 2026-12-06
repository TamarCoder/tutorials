import type { CSSProperties } from 'react';
import { findArcOffset } from './arc';
import styles from './ArcMenu.module.scss';
import { MENU_ITEMS } from './items';
import MenuIcon from './MenuIcon';
import MenuTrigger from './MenuTrigger';

type ArcMenuProps = {
  isOpen: boolean;
  activeIndex: number | null;
  onToggle: () => void;
};

export default function ArcMenu({ isOpen, activeIndex, onToggle }: ArcMenuProps) {
  return (
    <div className={styles.menu} data-open={isOpen}>
      <ul className={styles.list}>
        {MENU_ITEMS.map((item, index) => {
          const { x, y } = findArcOffset(index, MENU_ITEMS.length);
          return (
            <li
              key={item.label}
              className={styles.slot}
              style={{ '--x': x, '--y': y, '--i': index } as CSSProperties}
            >
              <div className={styles.item}>
                <button className={styles.bubble} data-active={index === activeIndex} aria-label={item.label}>
                  <MenuIcon name={item.icon} />
                </button>
                <span className={styles.label}>{item.label}</span>
              </div>
            </li>
          );
        })}
      </ul>
      <MenuTrigger isOpen={isOpen} onToggle={onToggle} />
    </div>
  );
}
