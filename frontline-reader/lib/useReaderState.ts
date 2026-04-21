'use client';

import { useState, useEffect, useCallback } from 'react';
import { Book } from './types';
import { getReadingProgress, saveReadingProgress } from './utils';

export interface ReaderState {
  currentPage: number;
  totalPages: number;
  scale: number;
  startPage: number;
  maxReadablePage: number;
  previewLength: number;
  isShortBook: boolean;
  effectiveMax: number;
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
  const startPage = Math.max(1, book.previewStartPage ?? 1);
  const [currentPage, setCurrentPage] = useState(startPage);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.2);
  const [showLockModal, setShowLockModal] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const saved = getReadingProgress(slug);
    setCurrentPage(Math.max(startPage, saved));
  }, [slug, startPage]);

  const goToPage = useCallback(
    (page: number) => {
      if (page < startPage) {
        setCurrentPage(startPage);
        return;
      }

      if (totalPages > 0 && page > totalPages) {
        return;
      }

      setCurrentPage(page);
      saveReadingProgress(slug, page);
    },
    [slug, startPage, totalPages]
  );

  const goNext = useCallback(() => goToPage(currentPage + 1), [currentPage, goToPage]);
  const goPrev = useCallback(() => goToPage(currentPage - 1), [currentPage, goToPage]);
  const zoomIn = useCallback(() => setScale((s) => Math.min(+(s + 0.2).toFixed(1), 3)), []);
  const zoomOut = useCallback(() => setScale((s) => Math.max(+(s - 0.2).toFixed(1), 0.5)), []);

  return {
    currentPage,
    totalPages,
    scale,
    startPage,
    maxReadablePage: 0,
    previewLength: 0,
    isShortBook: false,
    effectiveMax: totalPages || startPage,
    isLocked: false,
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
