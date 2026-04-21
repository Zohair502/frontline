import styles from './SkeletonLoader.module.css';

export function BookCardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.cover} />
      <div className={styles.body}>
        <div className={styles.meta}>
          <div className={`${styles.block} ${styles.blockSmall}`} />
          <div className={`${styles.block} ${styles.blockTiny}`} />
        </div>
        <div className={`${styles.block} ${styles.blockTitle}`} />
        <div className={`${styles.block} ${styles.blockAuthor}`} />
        <div className={`${styles.block} ${styles.blockFull}`} />
        <div className={`${styles.block} ${styles.blockThreeQuarter}`} />
      </div>
    </div>
  );
}

export function BookGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <BookCardSkeleton key={i} />
      ))}
    </>
  );
}
