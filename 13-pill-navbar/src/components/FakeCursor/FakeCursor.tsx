import styles from './FakeCursor.module.scss';

type FakeCursorProps = {
  // Position as a percent of the screen. The arrow tip lands on this point.
  x: number;
  y: number;
  // When false the cursor jumps. Used to reset it before a replay.
  isAnimated: boolean;
  isVisible: boolean;
};

export default function FakeCursor({ x, y, isAnimated, isVisible }: FakeCursorProps) {
  return (
    <svg
      className={styles.cursor}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        opacity: isVisible ? 1 : 0,
        transition: isAnimated ? undefined : 'none',
      }}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M5 3v16.2l4.1-3.9 2.7 6.2 2.6-1.1-2.7-6.1 5.6-.2z"
        fill="white"
        stroke="oklch(0.2 0.05 265)"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
