'use client';

import { useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { getBookBySlug } from '@/data/books';
import ReaderToolbar from '@/components/ReaderToolbar/ReaderToolbar';
import LockModal from '@/components/LockModal/LockModal';
import { useReaderState } from '@/lib/useReaderState';
import styles from './reader.module.css';

const PDFViewer = dynamic(() => import('@/components/PDFViewer/PDFViewer'), {
  ssr: false,
  loading: () => (
    <div className={styles.initialLoad}>
      <div className={styles.loadSpinner} />
      <p>Opening book…</p>
    </div>
  ),
});

export default function ReaderPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const book = getBookBySlug(slug);

  if (!book) notFound();

  const {
    currentPage, totalPages, scale,
    startPage, maxReadablePage, effectiveMax, isShortBook,
    isLocked, showLockModal, setShowLockModal,
    setTotalPages,
    goNext, goPrev, goToPage,
    zoomIn, zoomOut,
  } = useReaderState(book, slug);

  // Keyboard navigation — all routed through goToPage so lock logic applies
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goToPage(currentPage - 1);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToPage(currentPage + 1);
      if (e.key === '+' || e.key === '=') zoomIn();
      if (e.key === '-') zoomOut();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentPage, goToPage, zoomIn, zoomOut]);

  return (
    <div className={styles.reader}>
      <ReaderToolbar
        book={book}
        currentPage={currentPage}
        totalPages={totalPages}
        startPage={startPage}
        maxReadablePage={maxReadablePage}
        effectiveMax={effectiveMax}
        isLocked={isLocked}
        scale={scale}
        onPrevPage={goPrev}
        onNextPage={goNext}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onShowLock={() => setShowLockModal(true)}
      />

      {/* PDF content — blurred when the lock modal is active */}
      <div className={`${styles.pdfWrap} ${isLocked ? styles.pdfLocked : ''}`}>
        <PDFViewer
          pdfUrl={`/api/pdf/${slug}`}
          currentPage={currentPage}
          scale={scale}
          onTotalPages={setTotalPages}
        />
      </div>

      {showLockModal && (
        <LockModal
          bookTitle={book.title}
          isShortBook={isShortBook}
          onClose={() => setShowLockModal(false)}
        />
      )}
    </div>
  );
}
