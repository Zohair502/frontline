'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { getBookBySlug } from '@/data/books';
import ReaderToolbar from '@/components/ReaderToolbar/ReaderToolbar';
import { useReaderState } from '@/lib/useReaderState';
import {
  createId,
  getReaderPrefs,
  getReaderState,
  saveReaderPrefs,
  saveReaderState,
} from '@/lib/utils';
import {
  ReaderBookmark,
  ReaderFitMode,
  ReaderSearchResult,
  ReaderTheme,
} from '@/lib/types';
import styles from './reader.module.css';

interface PDFRef {
  numPages: number;
  getPage: (page: number) => Promise<{
    getTextContent: () => Promise<{ items: Array<{ str?: string }> }>;
  }>;
}

const PDFViewer = dynamic(() => import('@/components/PDFViewer/PDFViewer'), {
  ssr: false,
  loading: () => (
    <div className={styles.initialLoad}>
      <div className={styles.loadSpinner} />
      <p>Opening book...</p>
    </div>
  ),
});

export default function ReaderPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const book = getBookBySlug(slug);
  const readerRef = useRef<HTMLDivElement>(null);
  const pdfDocRef = useRef<PDFRef | null>(null);
  const pageTextsRef = useRef<Record<number, string>>({});

  if (!book) notFound();

  const {
    currentPage,
    totalPages,
    scale,
    setTotalPages,
    goNext,
    goPrev,
    goToPage,
    zoomIn,
    zoomOut,
  } = useReaderState(book, slug);

  const [bookmarks, setBookmarks] = useState<ReaderBookmark[]>([]);
  const [panelOpen, setPanelOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<ReaderSearchResult[]>([]);
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('paper');
  const [fitMode, setFitMode] = useState<ReaderFitMode>('page');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(true);

  useEffect(() => {
    const savedState = getReaderState(slug);
    const savedPrefs = getReaderPrefs(slug);
    setBookmarks(savedState.bookmarks);
    setReaderTheme(savedPrefs.theme);
    setFitMode(savedPrefs.fitMode);
  }, [slug]);

  useEffect(() => {
    saveReaderState(slug, { bookmarks });
  }, [bookmarks, slug]);

  useEffect(() => {
    saveReaderPrefs(slug, { theme: readerTheme, fitMode });
  }, [fitMode, readerTheme, slug]);

  useEffect(() => {
    const handleFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreen);
    return () => document.removeEventListener('fullscreenchange', handleFullscreen);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goToPage(currentPage - 1);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToPage(currentPage + 1);
      if (e.key === '+' || e.key === '=') zoomIn();
      if (e.key === '-') zoomOut();
      if (e.key.toLowerCase() === 'f') {
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentPage, goToPage, zoomIn, zoomOut]);

  const toggleFullscreen = async () => {
    const root = readerRef.current;
    if (!root) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await root.requestFullscreen();
  };

  const addBookmark = () => {
    if (bookmarks.some((bookmark) => bookmark.page === currentPage)) return;
    setBookmarks((prev) => [
      { id: createId('bookmark'), page: currentPage, createdAt: Date.now() },
      ...prev,
    ]);
  };

  const removeBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
  };

  const ensureSearchIndex = async () => {
    if (!pdfDocRef.current) return;
    if (Object.keys(pageTextsRef.current).length >= pdfDocRef.current.numPages) return;

    setSearchLoading(true);
    try {
      for (let pageNumber = 1; pageNumber <= pdfDocRef.current.numPages; pageNumber += 1) {
        if (pageTextsRef.current[pageNumber]) continue;
        const page = await pdfDocRef.current.getPage(pageNumber);
        const textContent = await page.getTextContent();
        pageTextsRef.current[pageNumber] = textContent.items
          .map((item) => item.str || '')
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
      }
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    const runSearch = async () => {
      const query = searchQuery.trim().toLowerCase();
      if (!query) {
        setSearchResults([]);
        return;
      }

      await ensureSearchIndex();
      const results: ReaderSearchResult[] = [];
      Object.entries(pageTextsRef.current).forEach(([page, text]) => {
        const lower = text.toLowerCase();
        const index = lower.indexOf(query);
        if (index === -1) return;
        const start = Math.max(0, index - 45);
        const end = Math.min(text.length, index + query.length + 85);
        results.push({
          page: Number(page),
          text,
          snippet: `${start > 0 ? '...' : ''}${text.slice(start, end).trim()}${end < text.length ? '...' : ''}`,
        });
      });
      setSearchResults(results.slice(0, 50));
    };

    void runSearch();
  }, [searchQuery]);

  const sortedBookmarks = useMemo(
    () => [...bookmarks].sort((a, b) => a.page - b.page),
    [bookmarks]
  );

  return (
    <div
      ref={readerRef}
      className={`${styles.reader} ${panelOpen ? styles.withPanel : ''}`}
      data-reader-theme={readerTheme}
    >
      <ReaderToolbar
        book={book}
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevPage={goPrev}
        onNextPage={goNext}
        onPageSubmit={(page) => goToPage(page)}
      />

      <div className={styles.readerBody}>
        <div className={styles.pdfWrap}>
          <PDFViewer
            pdfUrl={`/api/pdf/${slug}`}
            currentPage={currentPage}
            scale={scale}
            fitMode={fitMode}
            onTotalPages={setTotalPages}
            onDocumentLoad={(pdf) => {
              pdfDocRef.current = pdf;
            }}
            onPageText={(page, text) => {
              pageTextsRef.current[page] = text;
            }}
          />
        </div>

        <div className={`${styles.toolsDock} ${toolsOpen ? styles.toolsDockOpen : ''}`}>
          <button
            className={styles.toolsToggle}
            onClick={() => setToolsOpen((open) => !open)}
            aria-label="Toggle reader tools"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              {toolsOpen ? <polyline points="18 15 12 9 6 15" /> : <polyline points="6 9 12 15 18 9" />}
            </svg>
          </button>

          {toolsOpen && (
            <div className={styles.toolsMenu}>
              <button className={styles.toolBtn} onClick={addBookmark}>Bookmark page</button>
              <button className={styles.toolBtn} onClick={() => setPanelOpen((open) => !open)}>
                {panelOpen ? 'Hide sidebar' : 'Show sidebar'}
              </button>
              <button className={styles.toolBtn} onClick={toggleFullscreen}>
                {isFullscreen ? 'Exit full screen' : 'Full screen'}
              </button>

              <div className={styles.toolGroup}>
                <label className={styles.toolLabel}>Search</label>
                <input
                  className={styles.toolInput}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search this book"
                />
                {searchQuery.trim() && (
                  <div className={styles.searchResults}>
                    {searchLoading ? (
                      <div className={styles.searchEmpty}>Searching...</div>
                    ) : searchResults.length > 0 ? (
                      searchResults.slice(0, 8).map((result) => (
                        <button
                          key={`${result.page}-${result.snippet}`}
                          className={styles.searchResultBtn}
                          onClick={() => goToPage(result.page)}
                        >
                          <span className={styles.searchResultPage}>Page {result.page}</span>
                          <span className={styles.searchResultText}>{result.snippet}</span>
                        </button>
                      ))
                    ) : (
                      <div className={styles.searchEmpty}>No matches</div>
                    )}
                  </div>
                )}
              </div>

              <div className={styles.toolGroup}>
                <label className={styles.toolLabel}>Theme</label>
                <select
                  className={styles.toolSelect}
                  value={readerTheme}
                  onChange={(event) => setReaderTheme(event.target.value as ReaderTheme)}
                >
                  <option value="paper">Paper</option>
                  <option value="sepia">Sepia</option>
                  <option value="dark">Dark</option>
                </select>
              </div>

              <div className={styles.toolGroup}>
                <label className={styles.toolLabel}>Fit</label>
                <select
                  className={styles.toolSelect}
                  value={fitMode}
                  onChange={(event) => setFitMode(event.target.value as ReaderFitMode)}
                >
                  <option value="page">Fit page</option>
                  <option value="width">Fit width</option>
                </select>
              </div>

              <div className={styles.toolGroup}>
                <label className={styles.toolLabel}>Zoom</label>
                <div className={styles.zoomTools}>
                  <button className={styles.toolSquareBtn} onClick={zoomOut} disabled={scale <= 0.5}>-</button>
                  <span className={styles.zoomValue}>{Math.round(scale * 100)}%</span>
                  <button className={styles.toolSquareBtn} onClick={zoomIn} disabled={scale >= 3}>+</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {panelOpen && (
          <aside className={styles.panel}>
            <section className={styles.panelSection}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Bookmarks</h2>
                <span className={styles.helper}>{bookmarks.length}</span>
              </div>
              <p className={styles.panelHint}>
                Save pages you want to return to quickly. This works consistently across every book.
              </p>
              {sortedBookmarks.length > 0 ? (
                <div className={styles.list}>
                  {sortedBookmarks.map((bookmark) => (
                    <div key={bookmark.id} className={styles.staticListItem}>
                      <button className={styles.listItemAction} onClick={() => goToPage(bookmark.page)}>
                        <span className={styles.listTitle}>Page {bookmark.page}</span>
                        <span className={styles.listText}>Saved bookmark</span>
                      </button>
                      <button className={styles.deleteBtn} onClick={() => removeBookmark(bookmark.id)}>
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.emptyState}>Bookmark pages to return to them quickly.</p>
              )}
            </section>
          </aside>
        )}
      </div>
    </div>
  );
}
