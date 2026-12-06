import styles from './BurgerButton.module.scss';

type BurgerButtonProps = { isOpen: boolean; onToggle: () => void };

export default function BurgerButton({ isOpen, onToggle }: BurgerButtonProps) {
  return (
    <button
      className={styles.burger}
      data-open={isOpen}
      onClick={onToggle}
      aria-label="Menu"
      data-cursor-target
    >
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.bar} />
    </button>
  );
}
