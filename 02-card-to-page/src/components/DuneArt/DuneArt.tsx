import styles from './DuneArt.module.scss';

// A landscape made only from CSS shapes. It fills its parent.
export default function DuneArt() {
  return (
    <div className={styles.art} data-vt="art">
      <span className={styles.sun} />
      <span className={`${styles.dune} ${styles.far}`} />
      <span className={`${styles.dune} ${styles.mid}`} />
      <span className={`${styles.dune} ${styles.near}`} />
    </div>
  );
}
