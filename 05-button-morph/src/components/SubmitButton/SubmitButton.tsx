import styles from './SubmitButton.module.scss';

export type Phase = 'idle' | 'loading' | 'done';

type SubmitButtonProps = {
  phase: Phase;
  onPress: () => void;
};

// One button, three looks. The phase attribute picks the look in the styles.
export default function SubmitButton({ phase, onPress }: SubmitButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      data-phase={phase}
      onClick={onPress}
    >
      <span className={styles.label} data-cursor-target>Subscribe</span>
      <span className={styles.ring} />
      <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
      </svg>
    </button>
  );
}
