import { getRelatedTours } from '@/lib/tours';
import TourCard from './TourCard';

export default function RelatedTours({ tourId }: { tourId: string }) {
  const related = getRelatedTours(tourId, 3);

  if (related.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Related Tours</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>
    </section>
  );
}
