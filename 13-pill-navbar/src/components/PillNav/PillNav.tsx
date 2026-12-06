import type { CSSProperties } from 'react';
import { NAV_ITEMS } from './items';
import NavIcon from './NavIcon';
import styles from './PillNav.module.scss';

type PillNavProps = {
  active: number;
  onSelect: (index: number) => void;
};

export default function PillNav({ active, onSelect }: PillNavProps) {
  return (
    <nav
      className={styles.nav}
      style={{ '--active': active } as CSSProperties}
    >
      <span className={styles.slider}>
        <i className={styles.face} />
      </span>
      {NAV_ITEMS.map((item, index) => (
        <a
          key={item.label}
          href={`#${item.label.toLowerCase()}`}
          className={styles.link}
          data-active={index === active}
          onPointerEnter={() => onSelect(index)}
          onClick={(event) => event.preventDefault()}
          style={{ gridColumn: index + 1 }}
          data-cursor-target
        >
          <NavIcon name={item.icon} />
          {item.label}
        </a>
      ))}
    </nav>
  );
}
