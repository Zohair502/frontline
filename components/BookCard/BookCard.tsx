'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/lib/types';
import { truncate } from '@/lib/utils';
import styles from './BookCard.module.css';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasRealCover = !!book.coverImage && !imgFailed;

  return (
    <article className={styles.card}>
      {/* ── Cover ─────────────────────────────────────────── */}
      <Link
        href={`/read/${book.slug}`}
        className={styles.coverLink}
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className={styles.coverWrap}>
          {hasRealCover ? (
            <Image
              src={book.coverImage!}
              alt={book.coverAlt || book.title}
              fill
              className={styles.coverImg}
              sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 22vw"
              onError={() => setImgFailed(true)}
            />
          ) : (
            /* Editorial gradient fallback — looks like a real book cover */
            <div
              className={styles.coverFallback}
              style={{ background: book.coverGradient }}
            >
              <div className={styles.fallbackTexture} />
              <div className={styles.fallbackTop}>
                <div className={styles.fallbackTopLine} />
                <div className={styles.fallbackTopLine} style={{ width: '50%' }} />
              </div>
              <div className={styles.fallbackCenter}>
                <span className={styles.fallbackGenre}>{book.genre}</span>
              </div>
              <div className={styles.fallbackBottom}>
                <div className={styles.fallbackDivider} />
                <p className={styles.fallbackTitle}>{book.title}</p>
                <p className={styles.fallbackAuthor}>{book.author}</p>
              </div>
            </div>
          )}
          {/* Spine shadow — makes it feel like a real book */}
          <div className={styles.spine} />
          {/* Bottom page-edge effect */}
          <div className={styles.pageEdge} />
        </div>
      </Link>

      {/* ── Body ──────────────────────────────────────────── */}
      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span
            className={styles.genre}
            style={{ color: book.accentColor }}
          >
            {book.genre}
          </span>
          <span className={styles.year}>{book.publishedYear}</span>
        </div>

        <h3 className={styles.title}>
          <Link href={`/read/${book.slug}`} className={styles.titleLink}>
            {book.title}
          </Link>
        </h3>

        <p className={styles.author}>by {book.author}</p>

        <p className={styles.description}>{truncate(book.description, 95)}</p>

        <Link href={`/read/${book.slug}`} className={styles.readBtn}>
          Read Preview
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
