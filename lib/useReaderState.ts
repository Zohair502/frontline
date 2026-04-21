'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Book } from './types';
import { FREE_PAGE_LIMIT } from './constants';
import { getReadingProgress, saveReadingProgress } from './utils';

export interface ReaderState {
  currentPage: number;
  totalPages: number;
  scale: number;
  startPage: number;
  maxReadablePage: number;
  previewLength: number;
  // True when the PDF is shorter than the preview window (short book)
  isShortBook: boolean;
  // The actual last page a user can read (min of preview limit and actual PDF length)
  effectiveMax: number;
  // Whether the lock overlay should be active
  isLocked: boolean;
  showLockModal: boolean;
  setShowLockModal: (v: boolean) => void;
  setTotalPages: (n: number) => void;
  goToPage: (page: number) => void;
  goNext: () => void;
  goPrev: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
}

export function useReaderState(book: Book, slug: string): ReaderState {
  // ── Preview bounds ────────────────────────────────────────────────────────
  const startPage = Math.max(1, book.previewStartPage ?? 1);
  const previewLength = Math.max(1, book.previewPageLimit ?? FREE_PAGE_LIMIT);
  const maxReadablePage = startPage + previewLength - 1;

  // ── State ─────────────────────────────────────────────────────────────────
  const [currentPage, setCurrentPage] = useState(startPage);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.2);
  const [showLockModal, setShowLockModal] = useState(false);

  const autoLockTimer = useRef<ReturnType<typeof setTimeout>>();

  // ── Derived ───────────────────────────────────────────────────────────────
  // Short book: fewer pages than the preview window → lock at actual last page
  const isShortBook = totalPages > 0 && totalPages <= previewLength;
  const effectiveMax = isShortBook ? totalPages : maxReadablePage;

  // ── Restore saved progress (clamped to preview window) ───────────────────
  useEffect(() => {
    if (!slug) return;
    const saved = getReadingProgress(slug);
    if (saved >= startPage && saved <= maxReadablePage) {
      setCurrentPage(saved);
    } else {
      setCurrentPage(startPage);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // ── Auto-lock when PDF finishes loading ───────────────────────────────────
  // Handles: resume on a locked page, direct URL nav to page >15, short books
  useEffect(() => {
    if (totalPages === 0) return;

    const max = totalPages <= previewLength ? totalPages : maxReadablePage;
    if (currentPage >= max) {
      // Small delay so the page frame renders before the modal appears
      autoLockTimer.current = setTimeout(() => setShowLockModal(true), 600);
    }

    return () => clearTimeout(autoLockTimer.current);
  // Only re-run when totalPages becomes known — not on every page change
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalPages]);

  // ── Navigation ────────────────────────────────────────────────────────────
  const goToPage = useCallback(
    (page: number) => {
      // Below start → snap silently
      if (page < startPage) {
        setCurrentPage(startPage);
        return;
      }

      // Above the hard preview cap → lock without advancing
      if (page > maxReadablePage) {
        setShowLockModal(true);
        return;
      }

      // Beyond actual PDF length
      if (totalPages > 0 && page > totalPages) return;

      setCurrentPage(page);
      saveReadingProgress(slug, page);

      // Auto-lock when the user arrives at the last free page:
      //   Long book → page 15 (or whatever maxReadablePage is)
      //   Short book → actual last page
      clearTimeout(autoLockTimer.current);
      const max = totalPages > 0 && totalPages <= previewLength ? totalPages : maxReadablePage;
      if (page >= max && totalPages > 0) {
        autoLockTimer.current = setTimeout(() => setShowLockModal(true), 800);
      }
    },
    [slug, startPage, maxReadablePage, previewLength, totalPages]
  );

  const goNext = useCallback(() => goToPage(currentPage + 1), [currentPage, goToPage]);
  const goPrev = useCallback(() => goToPage(currentPage - 1), [currentPage, goToPage]);

  const zoomIn  = useCallback(() => setScale((s) => Math.min(+(s + 0.2).toFixed(1), 3)), []);
  const zoomOut = useCallback(() => setScale((s) => Math.max(+(s - 0.2).toFixed(1), 0.5)), []);

  return {
    currentPage,
    totalPages,
    scale,
    startPage,
    maxReadablePage,
    previewLength,
    isShortBook,
    effectiveMax,
    isLocked: showLockModal,
    showLockModal,
    setShowLockModal,
    setTotalPages,
    goToPage,
    goNext,
    goPrev,
    zoomIn,
    zoomOut,
  };
}
