import styles from './GlowField.module.scss';

// A light behind the page. It reads --mx and --my from the screen.
export default function GlowField() {
  return <div className={styles.glow} aria-hidden="true" />;
}
