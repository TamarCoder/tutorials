import SunMoonIcon from './SunMoonIcon';
import styles from './ThemeToggle.module.scss';
import type { Theme } from './useThemeSwitch';

type ThemeToggleProps = {
  theme: Theme;
  onToggle: (origin: Element) => void;
};

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      className={styles.track}
      data-theme={theme}
      onClick={(event) => onToggle(event.currentTarget)}
      aria-label="Switch theme"
      data-cursor-target
    >
      <span className={styles.knob}>
        <SunMoonIcon />
      </span>
    </button>
  );
}
