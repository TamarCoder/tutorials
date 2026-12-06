import DuneArt from '../DuneArt/DuneArt';
import styles from './DetailPage.module.scss';

type DetailPageProps = {
  onClose: () => void;
};

export default function DetailPage({ onClose }: DetailPageProps) {
  return (
    <article className={styles.page} data-vt="card">
      <div className={styles.hero}>
        <DuneArt />
      </div>
      <button type="button" className={styles.back} onClick={onClose} aria-label="Back">
        ←
      </button>
      <h2 className={styles.title} data-vt="title">Golden Hour</h2>
      <p className={styles.lead}>
        Six slow days in the Sahara. Sunrise camps, quiet dunes, and tea
        under more stars than you can count.
      </p>
    </article>
  );
}
