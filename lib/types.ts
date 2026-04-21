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
  // Cover image — place file at /public/covers/[slug].jpg (or .png / .webp)
  coverImage?: string;
  coverAlt?: string;
}

export type Genre = string;

export interface ReadingProgress {
  slug: string;
  page: number;
  lastRead: number;
}
