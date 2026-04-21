import { Book } from './types';

export function getReadingProgress(slug: string): number {
  if (typeof window === 'undefined') return 1;
  const saved = localStorage.getItem(`reading-progress-${slug}`);
  if (!saved) return 1;
  const page = parseInt(saved, 10);
  return isNaN(page) || page < 1 ? 1 : page;
}

export function saveReadingProgress(slug: string, page: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`reading-progress-${slug}`, page.toString());
}

export function filterBooks(books: Book[], query: string, genre: string): Book[] {
  const q = query.toLowerCase().trim();
  return books.filter((book) => {
    const matchesQuery =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q);
    const matchesGenre = !genre || genre === 'All' || book.genre === genre;
    return matchesQuery && matchesGenre;
  });
}

export function getUniqueGenres(books: Book[]): string[] {
  const genres = books.map((b) => b.genre);
  return ['All', ...Array.from(new Set(genres))];
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trim() + '…';
}
