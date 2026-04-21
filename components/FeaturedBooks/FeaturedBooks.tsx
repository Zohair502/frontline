'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/lib/types';
import { truncate } from '@/lib/utils';
import styles from './FeaturedBooks.module.css';

interface CoverProps {
  book: Book;
  className?: string;
}

function BookCover({ book, className }: CoverProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasRealCover = !!book.coverImage && !imgFailed;

  return (
    <div className={`${styles.cover} ${className ?? ''}`}>
      {hasRealCover ? (
        <Image
          src={book.coverImage!}
          alt={book.coverAlt || book.title}
          fill
          className={styles.coverImg}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 30vw"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className={styles.coverFallback} style={{ background: book.coverGradient }}>
          <div className={styles.fallbackInner}>
            <p className={styles.fallbackTitle}>{book.title}</p>
            <div className={styles.fallbackLine} />
            <p className={styles.fallbackAuthor}>{book.author}</p>
          </div>
        </div>
      )}
      <div className={styles.coverSpine} />
    </div>
  );
}

interface FeaturedBooksProps {
  books: Book[];
}

export default function FeaturedBooks({ books }: FeaturedBooksProps) {
  const [featured, ...rest] = books.slice(0, 4);
  if (!featured) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <p className={styles.sectionLabel}>Editor&apos;s Pick</p>
            <h2 className={styles.sectionTitle}>Featured Books</h2>
          </div>
          <Link href="/books" className={styles.viewAll}>
            View full library
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        {/* Grid: hero card + side cards */}
        <div className={styles.grid}>
          {/* Hero */}
          <Link href={`/read/${featured.slug}`} className={styles.hero}>
            <BookCover book={featured} className={styles.heroCover} />
            <div className={styles.heroBody}>
              <span className={styles.heroGenre} style={{ color: featured.accentColor }}>
                {featured.genre}
              </span>
              <h3 className={styles.heroTitle}>{featured.title}</h3>
              <p className={styles.heroAuthor}>by {featured.author}</p>
              <p className={styles.heroDesc}>{truncate(featured.description, 130)}</p>
              <span className={styles.heroCta}>
                Read Preview
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </Link>

          {/* Side cards */}
          <div className={styles.sideStack}>
            {rest.map((book) => (
              <Link key={book.id} href={`/read/${book.slug}`} className={styles.sideCard}>
                <BookCover book={book} className={styles.sideCover} />
                <div className={styles.sideBody}>
                  <span className={styles.sideGenre} style={{ color: book.accentColor }}>
                    {book.genre}
                  </span>
                  <h4 className={styles.sideTitle}>{book.title}</h4>
                  <p className={styles.sideAuthor}>by {book.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
