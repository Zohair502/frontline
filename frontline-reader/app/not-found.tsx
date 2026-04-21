import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.text}>
          The book or page you&apos;re looking for doesn&apos;t exist or has
          been moved.
        </p>
        <div className={styles.actions}>
          <Link href="/books" className={styles.primary}>
            Browse Library
          </Link>
          <Link href="/" className={styles.secondary}>
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
