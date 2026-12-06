import styles from './Ring.module.scss';

export type Phase = 'spinning' | 'done';

export default function Ring({ phase }: { phase: Phase }) {
  return (
    <div className={styles.wrap} data-phase={phase}>
      <svg className={styles.spinner} viewBox="0 0 100 100" aria-hidden="true">
        <circle
          className={styles.ring}
          data-phase={phase}
          cx="50"
          cy="50"
          r="46"
        />
      </svg>
    </div>
  );
}
