import styles from './TreeGifts.module.scss';

type TreeGiftsProps = {
  isBuilt: boolean;
};

export default function TreeGifts({ isBuilt }: TreeGiftsProps) {
  return (
    <>
      <span className={`${styles.gift} ${styles.big}`} data-built={isBuilt} />
      <span className={`${styles.gift} ${styles.small}`} data-built={isBuilt} />
    </>
  );
}
