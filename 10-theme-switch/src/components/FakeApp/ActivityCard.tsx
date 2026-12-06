import styles from './FakeApp.module.scss';

const BARS = [38, 62, 46, 84, 58, 100, 72] as const;
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

export default function ActivityCard() {
  return (
    <section className={styles.card}>
      <div className={styles.top}>
        <p className={styles.label}>Weekly activity</p>
        <span className={styles.chip}>+8%</span>
      </div>
      <p className={styles.big}>12.4k</p>
      <div className={styles.bars}>
        {BARS.map((height, index) => (
          <span key={index} className={styles.bar} style={{ height: `${height}%` }}>
            <i>{DAYS[index]}</i>
          </span>
        ))}
      </div>
    </section>
  );
}
