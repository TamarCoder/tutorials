import type { ReactNode } from 'react';
import ActivityCard from './ActivityCard';
import styles from './FakeApp.module.scss';

export default function FakeApp({ toggle }: { toggle: ReactNode }) {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <span className={styles.avatar} />
        <div className={styles.hello}>
          <p>Good morning, Mia</p>
          <small>Tuesday</small>
        </div>
        {toggle}
      </header>
      <ActivityCard />
    </div>
  );
}
