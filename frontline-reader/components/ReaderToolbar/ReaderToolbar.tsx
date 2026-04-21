'use client';

import Link from 'next/link';
import { Book } from '@/lib/types';
import styles from './ReaderToolbar.module.css';

interface ReaderToolbarProps {
  book: Book;
  currentPage: number;
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onPageSubmit: (page: number) => void;
}

export default function ReaderToolbar({
  book,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  onPageSubmit,
}: ReaderToolbarProps) {
  const resolvedTotal = totalPages || currentPage;
  const atStart = currentPage <= 1;
  const atEnd = resolvedTotal > 0 && currentPage >= resolvedTotal;

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.inner}>
          <div className={styles.identity}>
            <Link href="/books" className={styles.backBtn} aria-label="Back to library">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </Link>
            <div className={styles.bookMeta}>
              <span className={styles.bookTitle}>{book.title}</span>
              <span className={styles.bookAuthor}>{book.author}</span>
            </div>
          </div>

          <div className={styles.navCluster}>
            <button className={styles.navBtn} onClick={onPrevPage} disabled={atStart} aria-label="Previous page">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <form
              className={styles.pageForm}
              onSubmit={(event) => {
                event.preventDefault();
                const input = new FormData(event.currentTarget).get('page');
                const target = typeof input === 'string' ? parseInt(input, 10) : currentPage;
                onPageSubmit(target);
              }}
            >
              <input
                key={currentPage}
                className={styles.pageInput}
                type="number"
                min={1}
                max={resolvedTotal}
                name="page"
                defaultValue={currentPage}
                aria-label="Jump to page"
              />
              <span className={styles.pageDivider}>/ {resolvedTotal}</span>
            </form>

            <button className={styles.navBtn} onClick={onNextPage} disabled={atEnd} aria-label="Next page">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.mobileNav}>
        <button className={styles.mobileNavBtn} onClick={onPrevPage} disabled={atStart}>Prev</button>
        <div className={styles.mobilePagePill}>{currentPage} / {resolvedTotal}</div>
        <button className={styles.mobileNavBtn} onClick={onNextPage} disabled={atEnd}>Next</button>
      </div>
    </>
  );
}
