import { FEATURES } from './features';
import styles from './FeatureGrid.module.scss';

export default function FeatureGrid() {
  return (
    <div className={styles.grid}>
      {FEATURES.map((feature) => (
        <article key={feature.number} className={styles.card}>
          <span className={styles.number}>{feature.number}</span>
          <h2 className={styles.name}>{feature.title}</h2>
          <p className={styles.text}>{feature.text}</p>
        </article>
      ))}
    </div>
  );
}
