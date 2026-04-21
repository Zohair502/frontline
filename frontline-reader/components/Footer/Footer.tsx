import Link from 'next/link';
import Image from 'next/image';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <Image src="/logo.jpg" alt={SITE_NAME} width={32} height={32} className={styles.logoImg} />
              </span>
              <span className={styles.logoText}>{SITE_NAME}</span>
            </Link>
            <p className={styles.tagline}>{SITE_TAGLINE}</p>
            <p className={styles.description}>
              Install the reading app and keep your library with you across
              devices.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Platform</h4>
              <Link href="/" className={styles.link}>Home</Link>
              <Link href="/books" className={styles.link}>Library</Link>
            </div>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Genres</h4>
              <Link href="/books?genre=Military" className={styles.link}>Military</Link>
              <Link href="/books?genre=History" className={styles.link}>History</Link>
              <Link href="/books?genre=Philosophy" className={styles.link}>Philosophy</Link>
              <Link href="/books?genre=Memoir" className={styles.link}>Memoir</Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {year} {SITE_NAME}. All rights reserved.
          </p>
          <p className={styles.disclaimer}>
            Built for a focused reading experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
