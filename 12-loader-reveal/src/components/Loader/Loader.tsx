import Logo from '../Logo/Logo';
import styles from './Loader.module.scss';
import Ring, { type Phase } from './Ring';

type LoaderProps = { phase: Phase; isGone: boolean; isInstant: boolean };

export default function Loader({ phase, isGone, isInstant }: LoaderProps) {
  return (
    <div
      className={styles.loader}
      data-phase={phase}
      data-gone={isGone}
      data-instant={isInstant}
    >
      <div className={styles.mark}>
        <Ring phase={phase} />
        <div className={styles.logo}>
          <Logo />
        </div>
        <p className={styles.name}>nova</p>
      </div>
    </div>
  );
}
