import SubmitButton, { type Phase } from '../SubmitButton/SubmitButton';
import styles from './SignupCard.module.scss';

type SignupCardProps = {
  phase: Phase;
  isResetting: boolean;
  onPress: () => void;
};

export default function SignupCard({ phase, isResetting, onPress }: SignupCardProps) {
  return (
    <div className={styles.card} data-instant={isResetting}>
      <p className={styles.kicker}>Newsletter</p>
      <h2 className={styles.heading}>Get the weekly drop</h2>
      <div className={styles.field}>hello@studio.dev</div>
      <div className={styles.action}>
        <SubmitButton phase={phase} onPress={onPress} />
      </div>
    </div>
  );
}
