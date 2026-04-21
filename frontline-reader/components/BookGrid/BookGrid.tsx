'use client';

import { useState, useMemo } from 'react';
import { Book } from '@/lib/types';
import BookCard from '@/components/BookCard/BookCard';
import SearchBar from '@/components/SearchBar/SearchBar';
import CategoryFilter from '@/components/CategoryFilter/CategoryFilter';
import { filterBooks, getUniqueGenres } from '@/lib/utils';
import styles from './BookGrid.module.css';

interface BookGridProps {
  books: Book[];
  initialGenre?: string;
}

export default function BookGrid({ books, initialGenre = '' }: BookGridProps) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState(initialGenre);

  const genres = useMemo(() => getUniqueGenres(books), [books]);
  const filtered = useMemo(() => filterBooks(books, query, genre), [books, query, genre]);

  return (
    <div className={styles.wrapper}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter genres={genres} selected={genre || 'All'} onSelect={setGenre} />
      </div>

      {/* Results Count */}
      <div className={styles.resultsMeta}>
        <p className={styles.resultCount}>
          {filtered.length} {filtered.length === 1 ? 'book' : 'books'} found
        </p>
        {(query || genre) && (
          <button
            className={styles.clearFilters}
            onClick={() => { setQuery(''); setGenre(''); }}
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <h3 className={styles.emptyTitle}>No books found</h3>
          <p className={styles.emptyText}>
            Try adjusting your search or filter to find what you&apos;re looking
            for.
          </p>
          <button
            className={styles.emptyReset}
            onClick={() => { setQuery(''); setGenre(''); }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
