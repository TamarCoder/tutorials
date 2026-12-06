import FakeFooter from './FakeFooter';
import styles from './FakePage.module.scss';

const WORKS = ['Brand', 'Web', 'App'] as const;

export default function FakePage() {
  return (
    <div className={styles.page} aria-hidden="true">
      <span className={styles.chip}>
        <i className={styles.dot} />
        Open for new projects
      </span>
      <p className={styles.headline}>
        We build <em>calm</em>, fast websites.
      </p>
      <div className={styles.actions}>
        <span className={styles.primary}>See our work</span>
        <span className={styles.ghost}>Say hello</span>
      </div>
      <div className={styles.works}>
        {WORKS.map((name) => (
          <figure key={name} className={styles.work} data-art={name}>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <FakeFooter />
    </div>
  );
}
