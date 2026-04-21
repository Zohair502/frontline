'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ReaderFitMode } from '@/lib/types';
import styles from './PDFViewer.module.css';

interface PDFViewerProps {
  pdfUrl: string;
  currentPage: number;
  scale: number;
  fitMode: ReaderFitMode;
  onTotalPages: (total: number) => void;
  onDocumentLoad: (pdf: PDFRef) => void;
  onPageText: (page: number, text: string) => void;
}

interface PDFRef {
  numPages: number;
  getPage: (n: number) => Promise<PDFPageRef>;
}

interface PDFPageRef {
  getViewport: (opts: { scale: number }) => { width: number; height: number };
  getTextContent: () => Promise<{ items: Array<{ str?: string }> }>;
  render: (ctx: object) => { promise: Promise<void>; cancel: () => void };
}

export default function PDFViewer({
  pdfUrl,
  currentPage,
  scale,
  fitMode,
  onTotalPages,
  onDocumentLoad,
  onPageText,
}: PDFViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageStageRef = useRef<HTMLDivElement>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);
  const pdfRef = useRef<PDFRef | null>(null);
  const [loading, setLoading] = useState(true);
  const [renderLoading, setRenderLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadPDF = async () => {
      try {
        setLoading(true);
        setError(null);
        pdfRef.current = null;

        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

        const doc = await pdfjs.getDocument({
          url: pdfUrl,
          cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/cmaps/',
          cMapPacked: true,
        }).promise;

        if (cancelled) return;

        pdfRef.current = doc as unknown as PDFRef;
        onTotalPages((doc as unknown as PDFRef).numPages);
        onDocumentLoad(doc as unknown as PDFRef);
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error('PDF load error:', err);
          setError('Failed to load the PDF. Please try again.');
          setLoading(false);
        }
      }
    };

    loadPDF();
    return () => {
      cancelled = true;
    };
  }, [onDocumentLoad, onTotalPages, pdfUrl]);

  const renderPage = useCallback(async () => {
    const pdf = pdfRef.current;
    const canvas = canvasRef.current;
    const pageStage = pageStageRef.current;
    if (!pdf || !canvas || !pageStage) return;

    if (renderTaskRef.current) {
      try {
        renderTaskRef.current.cancel();
      } catch {}
      renderTaskRef.current = null;
    }

    setRenderLoading(true);

    try {
      const page = await pdf.getPage(currentPage);
      const baseViewport = page.getViewport({ scale: 1 });
      const availableWidth = Math.max(320, pageStage.parentElement?.clientWidth ?? pageStage.clientWidth ?? baseViewport.width);
      const renderScale =
        fitMode === 'width'
          ? availableWidth / baseViewport.width
          : scale;
      const viewport = page.getViewport({ scale: renderScale });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const textContent = await page.getTextContent();
      const task = page.render({ canvasContext: ctx, viewport });
      renderTaskRef.current = task;
      await task.promise;

      renderTaskRef.current = null;
      const pageText = textContent.items.map((item) => item.str || '').join(' ').replace(/\s+/g, ' ').trim();
      onPageText(currentPage, pageText);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'RenderingCancelledException') return;
      console.error('PDF render error:', err);
    } finally {
      setRenderLoading(false);
    }
  }, [currentPage, fitMode, onPageText, scale]);

  useEffect(() => {
    if (!loading && !error) {
      renderPage();
    }
  }, [loading, error, renderPage]);

  if (error) {
    return (
      <div className={styles.errorState}>
        <span className={styles.errorIcon}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </span>
        <h3 className={styles.errorTitle}>Failed to load PDF</h3>
        <p className={styles.errorText}>{error}</p>
        <button className={styles.retryBtn} onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={styles.viewerWrap}>
      {loading && (
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <p className={styles.loadingText}>Loading book...</p>
        </div>
      )}

      <div className={`${styles.canvasWrap} ${loading ? styles.hidden : ''} ${fitMode === 'width' ? styles.fitWidth : ''}`}>
        {renderLoading && (
          <div className={styles.pageLoader}>
            <div className={styles.spinnerSmall} />
          </div>
        )}

        <div ref={pageStageRef} className={`${styles.pageStage} ${fitMode === 'width' ? styles.pageStageFitWidth : ''}`}>
          <canvas
            ref={canvasRef}
            className={styles.canvas}
            aria-label={`Page ${currentPage}`}
            role="img"
          />
        </div>
      </div>
    </div>
  );
}
