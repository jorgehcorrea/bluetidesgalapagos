import { notFound } from 'next/navigation';
import { getTourById, getTourIds } from '@/lib/tours';
import { generateTourMetadata, generateTourSchema } from '@/lib/seo';
import TourDetail from '@/components/tours/TourDetail';
import type { Metadata } from 'next';

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return getTourIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const tour = getTourById(params.id);
  if (!tour) return { title: 'Tour Not Found' };
  return generateTourMetadata(tour);
}

export default function TourPage({ params }: PageProps) {
  const tour = getTourById(params.id);
  if (!tour) notFound();

  const schema = generateTourSchema(tour);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <TourDetail tour={tour} />
    </>
  );
}
