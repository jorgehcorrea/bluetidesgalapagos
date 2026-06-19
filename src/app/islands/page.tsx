import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/layout/Hero';
import { getIslands, getToursByIsland } from '@/lib/tours';

export const metadata: Metadata = {
  title: 'Galápagos Islands',
  description: 'Explore the four main Galápagos Islands: Santa Cruz, Isabela, San Cristóbal, and Floreana. Discover tours and adventures on each island.',
};

export default function IslandsPage() {
  const islands = getIslands();

  return (
    <>
      <Hero
        title="The Galápagos Islands"
        subtitle="Four unique islands, countless adventures"
        compact
        ctaText=""
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {islands.map((island) => {
          const tours = getToursByIsland(island.name);
          return (
            <div key={island.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="relative aspect-[4/3] md:aspect-auto">
                  <Image
                    src={`/images/tours/${island.tour_ids?.[0] || 'bartolome-island'}/main.webp`}
                    alt={island.images.alt_text}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="md:col-span-2 p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{island.name}</h2>
                  <p className="text-gray-500 text-sm mb-3">{island.location}</p>
                  <p className="text-gray-600 mb-4">{island.description}</p>
                  <p className="text-sm font-medium text-ocean mb-4">{tours.length} tours available</p>
                  <div className="flex flex-wrap gap-2">
                    {tours.slice(0, 5).map((tour) => (
                      <Link
                        key={tour.id}
                        href={`/tours/${tour.id}`}
                        className="text-sm bg-gray-50 hover:bg-ocean-light/10 text-gray-700 hover:text-ocean-dark px-3 py-1.5 rounded-full transition-colors"
                      >
                        {tour.title}
                      </Link>
                    ))}
                    {tours.length > 5 && (
                      <Link
                        href={`/tours?island=${encodeURIComponent(island.name)}`}
                        className="text-sm text-ocean font-medium px-3 py-1.5"
                      >
                        +{tours.length - 5} more
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
