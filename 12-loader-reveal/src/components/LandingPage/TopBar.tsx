import Logo from '../Logo/Logo';
import styles from './TopBar.module.scss';

export default function TopBar() {
  return (
    <>
      <span className={styles.brand}>
        <i className={styles.brandLogo}>
          <Logo isDark />
        </i>
        nova
      </span>
      <span className={styles.pill}>Menu</span>
    </>
  );
}
