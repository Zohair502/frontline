import {
  Book,
  ReaderBookmark,
  ReaderFitMode,
  ReaderTheme,
} from './types';

interface ReaderPrefs {
  theme: ReaderTheme;
  fitMode: ReaderFitMode;
}

interface ReaderLibraryState {
  bookmarks: ReaderBookmark[];
}

const readerStateKey = (slug: string) => `reader-state-${slug}`;
const readerPrefsKey = (slug: string) => `reader-prefs-${slug}`;

export function getReadingProgress(slug: string): number {
  if (typeof window === 'undefined') return 1;
  const saved = localStorage.getItem(`reading-progress-${slug}`);
  if (!saved) return 1;
  const page = parseInt(saved, 10);
  return Number.isNaN(page) || page < 1 ? 1 : page;
}

export function saveReadingProgress(slug: string, page: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`reading-progress-${slug}`, page.toString());
}

export function getReaderState(slug: string): ReaderLibraryState {
  if (typeof window === 'undefined') {
    return { bookmarks: [] };
  }

  const saved = localStorage.getItem(readerStateKey(slug));
  if (!saved) {
    return { bookmarks: [] };
  }

  try {
    const parsed = JSON.parse(saved) as Partial<ReaderLibraryState>;
    return {
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    };
  } catch {
    return { bookmarks: [] };
  }
}

export function saveReaderState(slug: string, state: ReaderLibraryState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(readerStateKey(slug), JSON.stringify(state));
}

export function getReaderPrefs(slug: string): ReaderPrefs {
  if (typeof window === 'undefined') {
    return { theme: 'paper', fitMode: 'page' };
  }

  const saved = localStorage.getItem(readerPrefsKey(slug));
  if (!saved) {
    return { theme: 'paper', fitMode: 'page' };
  }

  try {
    const parsed = JSON.parse(saved) as Partial<ReaderPrefs>;
    return {
      theme: parsed.theme === 'dark' || parsed.theme === 'sepia' ? parsed.theme : 'paper',
      fitMode: parsed.fitMode === 'width' ? 'width' : 'page',
    };
  } catch {
    return { theme: 'paper', fitMode: 'page' };
  }
}

export function saveReaderPrefs(slug: string, prefs: ReaderPrefs): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(readerPrefsKey(slug), JSON.stringify(prefs));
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
  return `${text.slice(0, max).trim()}...`;
}

export function createId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
