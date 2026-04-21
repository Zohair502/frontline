import Link from 'next/link';
import { APP_URL } from '@/lib/constants';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Ambient background orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.orb3} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.content}>
          {/* Badge */}
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Premium History Books
          </div>

          {/* Heading */}
          <h1 className={styles.heading}>
            Discover &amp; Read
            <br />
            <span className={styles.headingGradient}>World-Class Books</span>
          </h1>

          {/* Subheading */}
          <p className={styles.subheading}>
            Quality history books, free to start. New titles added regularly
            so there&apos;s always something worth reading.
          </p>

          {/* CTAs */}
          <div className={styles.ctas}>
            <Link href="/books" className={styles.ctaPrimary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              Browse Library
            </Link>
            <Link href="/books" className={styles.ctaSecondary}>
              Start Reading Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          {/* App download widget */}
          <div className={styles.appWidget}>
            <div className={styles.appWidgetIcon} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            </div>
            <div className={styles.appWidgetText}>
              <p className={styles.appWidgetTitle}>Get the Full Reading App</p>
              <p className={styles.appWidgetSub}>
                Unlock more pages, buy access, and continue reading in the main app.
              </p>
            </div>
            <a
              href={APP_URL}
              className={styles.appWidgetBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download App
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>

        {/* Visual right panel */}
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.bookStack}>
            {[
              { gradient: 'linear-gradient(145deg,#667eea,#764ba2)', rotate: '-8deg', z: 1 },
              { gradient: 'linear-gradient(145deg,#1a1a2e,#0f3460)', rotate: '-2deg', z: 2 },
              { gradient: 'linear-gradient(145deg,#8B0000,#c94b4b)', rotate: '4deg', z: 3 },
            ].map((book, i) => (
              <div
                key={i}
                className={styles.bookCard}
                style={{
                  background: book.gradient,
                  transform: `rotate(${book.rotate})`,
                  zIndex: book.z,
                }}
              >
                <div className={styles.bookLines}>
                  <div className={styles.bookLine} />
                  <div className={styles.bookLine} />
                  <div className={styles.bookLineShort} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
