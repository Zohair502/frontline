import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection/HeroSection';
import FeaturedBooks from '@/components/FeaturedBooks/FeaturedBooks';
import { getFeaturedBooks } from '@/data/books';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${SITE_NAME} - ${SITE_TAGLINE}`,
};

export default function HomePage() {
  const featured = getFeaturedBooks();
  return (
    <>
      <HeroSection />
      <FeaturedBooks books={featured} />
    </>
  );
}
