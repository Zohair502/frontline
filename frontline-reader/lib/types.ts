export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  coverGradient: string;
  accentColor: string;
  description: string;
  genre: string;
  pdfFileName: string;
  featured: boolean;
  publishedYear: number;
  pages?: number;
  previewStartPage?: number;
  previewPageLimit?: number;
  coverImage?: string;
  coverAlt?: string;
}

export type Genre = string;

export interface ReadingProgress {
  slug: string;
  page: number;
  lastRead: number;
}

export type ReaderTheme = 'paper' | 'dark' | 'sepia';
export type ReaderFitMode = 'page' | 'width';

export interface ReaderBookmark {
  id: string;
  page: number;
  createdAt: number;
}

export interface ReaderSearchResult {
  page: number;
  text: string;
  snippet: string;
}
