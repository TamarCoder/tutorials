import styles from './HoverButton.module.scss';

type HoverButtonProps = {
  // Lets the video show the hover look without a real mouse.
  isHovered?: boolean;
};

export default function HoverButton({ isHovered = false }: HoverButtonProps) {
  return (
    <button type="button" className={styles.cta} data-hover={isHovered}>
      <span>Get started</span>
      <span className={styles.arrow}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
