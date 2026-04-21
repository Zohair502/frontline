import type { Metadata } from 'next';
import BookGrid from '@/components/BookGrid/BookGrid';
import { books } from '@/data/books';
import { SITE_NAME } from '@/lib/constants';
import styles from './books.module.css';

export const metadata: Metadata = {
  title: `Library | ${SITE_NAME}`,
  description: 'Browse our full collection of premium military history books.',
};

interface PageProps {
  searchParams: { genre?: string };
}

export default function BooksPage({ searchParams }: PageProps) {
  const initialGenre = searchParams.genre || '';
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Page header */}
        <div className={styles.header}>
          <div className={styles.headerLabel}>Our Collection</div>
          <h1 className={styles.heading}>Browse the Library</h1>
          <p className={styles.subheading}>
            {books.length} books available &mdash; first {' '}
            <strong>15 pages free</strong> for every title.
          </p>
        </div>

        {/* Book grid with search/filter */}
        <BookGrid books={books} initialGenre={initialGenre} />
      </div>
    </div>
  );
}
