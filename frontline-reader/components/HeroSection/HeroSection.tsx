import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.orb3} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Installable Reading App
          </div>

          <h1 className={styles.heading}>
            Discover &amp; Read
            <br />
            <span className={styles.headingGradient}>World-Class Books</span>
          </h1>

          <p className={styles.subheading}>
            A premium reading experience with full-library access, immersive
            reading, and a home-screen install on supported devices.
          </p>

          <div className={styles.ctas}>
            <Link href="/books" className={styles.ctaPrimary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              Browse Library
            </Link>
            <Link href="/books" className={styles.ctaSecondary}>
              Start Reading
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

        </div>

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
