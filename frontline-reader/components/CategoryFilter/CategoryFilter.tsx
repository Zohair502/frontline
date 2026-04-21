'use client';

import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  genres: string[];
  selected: string;
  onSelect: (genre: string) => void;
}

export default function CategoryFilter({ genres, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className={styles.wrapper} role="group" aria-label="Filter by genre">
      {genres.map((genre) => (
        <button
          key={genre}
          className={`${styles.pill} ${selected === genre || (genre === 'All' && !selected) ? styles.active : ''}`}
          onClick={() => onSelect(genre === 'All' ? '' : genre)}
          aria-pressed={selected === genre || (genre === 'All' && !selected)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
