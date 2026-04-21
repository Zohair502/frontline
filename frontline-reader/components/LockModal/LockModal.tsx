'use client';

import { useEffect, useRef } from 'react';
import styles from './LockModal.module.css';

interface LockModalProps {
  bookTitle: string;
  isShortBook?: boolean;
  onClose: () => void;
}

export default function LockModal({ bookTitle, onClose }: LockModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    modalRef.current?.focus();
  }, []);

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lock-modal-title"
    >
      <div ref={modalRef} className={styles.modal} tabIndex={-1}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close dialog"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className={styles.iconWrap} aria-hidden="true">
          <div className={styles.iconRing}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
        </div>

        <div className={styles.content}>
          <span className={styles.pill}>Reading app</span>
          <h2 id="lock-modal-title" className={styles.title}>
            Frontline Reader
          </h2>
          <p className={styles.subtitle}>
            {bookTitle} is ready to read in the full app experience.
          </p>
        </div>

        <div className={styles.highlights}>
          <div className={styles.highlight}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Continue right where you left off
          </div>
          <div className={styles.highlight}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Keep the library on your device
          </div>
          <div className={styles.highlight}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Installable on supported mobile and desktop browsers
          </div>
        </div>

        <div className={styles.actions}>
          <button onClick={onClose} className={styles.primaryBtn}>
            Continue Reading
          </button>
        </div>
      </div>
    </div>
  );
}
