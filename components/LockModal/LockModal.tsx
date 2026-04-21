'use client';

import { useEffect, useRef } from 'react';
import { UNLOCK_URL } from '@/lib/constants';
import styles from './LockModal.module.css';

interface LockModalProps {
  bookTitle: string;
  isShortBook?: boolean;
  onClose: () => void;
}

export default function LockModal({ bookTitle, isShortBook = false, onClose }: LockModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape — but not on backdrop click (lock should feel intentional)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Focus trap
  useEffect(() => {
    modalRef.current?.focus();
  }, []);

  const heading = isShortBook
    ? 'Get the Full Reading Experience'
    : 'Continue Reading in Our App';

  const body = isShortBook
    ? `You've reached the end of the free preview of "${bookTitle}". Download our app to access the full book, unlock more titles, and enjoy the complete reading experience.`
    : `You've reached the end of your free preview of "${bookTitle}". Download our app to continue reading from where you left off and unlock the full book.`;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lock-modal-title"
    >
      <div
        ref={modalRef}
        className={styles.modal}
        tabIndex={-1}
      >
        {/* Close button */}
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close preview"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Icon */}
        <div className={styles.iconWrap} aria-hidden="true">
          <div className={styles.iconRing}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <span className={styles.pill}>
            {isShortBook ? 'Preview complete' : 'Free preview ended'}
          </span>
          <h2 id="lock-modal-title" className={styles.title}>
            {heading}
          </h2>
          <p className={styles.subtitle}>{body}</p>
        </div>

        {/* Feature highlights */}
        <div className={styles.highlights}>
          <div className={styles.highlight}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Continue from exactly where you left off
          </div>
          <div className={styles.highlight}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Access the full book and entire library
          </div>
          <div className={styles.highlight}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Premium reading experience on any device
          </div>
        </div>

        {/* CTA Buttons */}
        <div className={styles.actions}>
          <a
            href={UNLOCK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryBtn}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
            Open Full App
          </a>
          <button onClick={onClose} className={styles.secondaryBtn}>
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
