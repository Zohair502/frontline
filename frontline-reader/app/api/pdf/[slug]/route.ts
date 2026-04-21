import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getBookBySlug } from '@/data/books';

function resolveBooksDir() {
  const candidates = [
    path.join(process.cwd(), 'books'),
    path.join(process.cwd(), '..', 'books'),
  ];

  const match = candidates.find((dir) => fs.existsSync(dir) && fs.statSync(dir).isDirectory());
  return match ?? null;
}

function resolveBookFilePath(booksDir: string, fileName: string) {
  const directPath = path.join(booksDir, fileName);
  if (fs.existsSync(directPath)) {
    return directPath;
  }

  const targetName = fileName.normalize('NFC');
  const allFiles = fs.readdirSync(booksDir);
  const actualFile = allFiles.find((entry) => entry.normalize('NFC') === targetName);

  return actualFile ? path.join(booksDir, actualFile) : null;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;
  const book = getBookBySlug(slug);

  if (!book) {
    return new NextResponse('Book not found', { status: 404 });
  }

  const booksDir = resolveBooksDir();

  if (!booksDir) {
    return new NextResponse('Books directory not found on server', { status: 500 });
  }

  const filePath = resolveBookFilePath(booksDir, book.pdfFileName);

  if (!filePath) {
    return new NextResponse('PDF file not found on server', { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${encodeURIComponent(book.title)}.pdf"`,
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
