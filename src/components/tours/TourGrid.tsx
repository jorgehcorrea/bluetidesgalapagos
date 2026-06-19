import { Tour } from '@/types/tour';
import TourCard from './TourCard';

export default function TourGrid({ tours }: { tours: Tour[] }) {
  if (tours.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">No tours match your filters.</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}
