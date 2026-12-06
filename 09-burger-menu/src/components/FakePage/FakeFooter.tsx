import styles from './FakeFooter.module.scss';

const STATS = [
  { value: '120+', label: 'Projects' },
  { value: '8 yrs', label: 'Experience' },
  { value: '4.9', label: 'Rating' },
] as const;

export default function FakeFooter() {
  return (
    <>
      <dl className={styles.stats}>
        {STATS.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dt>{stat.value}</dt>
            <dd>{stat.label}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.feature}>
        <span className={styles.tag}>Case study</span>
        <p className={styles.featureTitle}>Northwind redesign</p>
      </div>
    </>
  );
}
