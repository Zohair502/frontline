'use client';

import Link from 'next/link';
import { Book } from '@/lib/types';
import styles from './ReaderToolbar.module.css';

interface ReaderToolbarProps {
  book: Book;
  currentPage: number;
  totalPages: number;
  startPage: number;
  maxReadablePage: number;
  effectiveMax: number;
  isLocked: boolean;
  scale: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onShowLock: () => void;
}

export default function ReaderToolbar({
  book,
  currentPage,
  totalPages,
  startPage,
  maxReadablePage,
  effectiveMax,
  isLocked,
  scale,
  onPrevPage,
  onNextPage,
  onZoomIn,
  onZoomOut,
  onShowLock,
}: ReaderToolbarProps) {
  // Progress within the preview window only
  const previewLength = maxReadablePage - startPage + 1;
  const progress = ((currentPage - startPage) / previewLength) * 100;

  const atStart = currentPage <= startPage;
  const atEnd   = currentPage >= effectiveMax;

  // Displayed page count — effectiveMax accounts for short books
  const displayMax = effectiveMax;

  return (
    <>
      {/* ── Top toolbar ──────────────────────────────────────────────── */}
      <div className={styles.toolbar}>
        {/* Progress bar */}
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
          />
        </div>

        <div className={styles.inner}>
          {/* Left: back + book info */}
          <div className={styles.left}>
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

          {/* Center: desktop navigation (hidden on mobile) */}
          <div className={styles.center}>
            <button
              className={styles.navBtn}
              onClick={onPrevPage}
              disabled={atStart}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className={styles.pageInfo}>
              <span className={styles.currentPage}>{currentPage}</span>
              <span className={styles.pageDivider}>/</span>
              <span className={styles.totalPages}>{displayMax}</span>
              {isLocked && (
                <span className={styles.lockedBadge} title="Full book locked">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </span>
              )}
            </div>

            <button
              className={`${styles.navBtn} ${atEnd ? styles.navBtnLock : ''}`}
              onClick={atEnd ? onShowLock : onNextPage}
              aria-label={atEnd ? 'Continue in app' : 'Next page'}
              title={atEnd ? 'Free preview limit reached' : undefined}
            >
              {atEnd ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              )}
            </button>
          </div>

          {/* Right: zoom */}
          <div className={styles.right}>
            <button className={styles.zoomBtn} onClick={onZoomOut} disabled={scale <= 0.5} aria-label="Zoom out">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>
            <span className={styles.zoomLevel}>{Math.round(scale * 100)}%</span>
            <button className={styles.zoomBtn} onClick={onZoomIn} disabled={scale >= 3} aria-label="Zoom in">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>
          </div>
        </div>

        {/* Preview range label */}
        <div className={styles.previewBadge}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          Preview pages: {startPage}–{displayMax}
        </div>
      </div>

      {/* ── Mobile bottom navigation ─────────────────────────────────── */}
      <div className={styles.mobileNav}>
        <button
          className={styles.mobileNavBtn}
          onClick={onPrevPage}
          disabled={atStart}
          aria-label="Previous page"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>Prev</span>
        </button>

        <div className={styles.mobilePagePill}>
          <span className={styles.mobileCurrentPage}>{currentPage}</span>
          <span className={styles.mobileDivider}>/</span>
          <span className={styles.mobileTotalPages}>{displayMax}</span>
        </div>

        <button
          className={`${styles.mobileNavBtn} ${atEnd ? styles.mobileNavBtnLock : ''}`}
          onClick={atEnd ? onShowLock : onNextPage}
          aria-label={atEnd ? 'Continue in app' : 'Next page'}
        >
          <span>{atEnd ? 'Unlock' : 'Next'}</span>
          {atEnd ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
