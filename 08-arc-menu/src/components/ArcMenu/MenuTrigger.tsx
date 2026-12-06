import styles from './MenuTrigger.module.scss';

type MenuTriggerProps = { isOpen: boolean; onToggle: () => void };

export default function MenuTrigger({ isOpen, onToggle }: MenuTriggerProps) {
  return (
    <button
      type="button"
      className={styles.trigger}
      data-open={isOpen}
      onClick={onToggle}
      aria-label="Open menu"
      data-cursor-target
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    </button>
  );
}
