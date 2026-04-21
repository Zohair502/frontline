import type { Metadata } from 'next';
import BookGrid from '@/components/BookGrid/BookGrid';
import { books } from '@/data/books';
import { SITE_NAME } from '@/lib/constants';
import styles from './books.module.css';

export const metadata: Metadata = {
  title: `Library | ${SITE_NAME}`,
  description: 'Browse the full collection in Frontline Reader.',
};

interface PageProps {
  searchParams: { genre?: string };
}

export default function BooksPage({ searchParams }: PageProps) {
  const initialGenre = searchParams.genre || '';
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLabel}>Our Collection</div>
          <h1 className={styles.heading}>Browse the Library</h1>
          <p className={styles.subheading}>
            {books.length} books available for full reading access.
          </p>
        </div>

        <BookGrid books={books} initialGenre={initialGenre} />
      </div>
    </div>
  );
}
