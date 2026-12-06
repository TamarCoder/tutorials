import styles from './CelestialOrb.module.scss';

// A big sun that becomes a moon. It is only decoration.
export default function CelestialOrb() {
  return <div className={styles.orb} aria-hidden="true" />;
}
