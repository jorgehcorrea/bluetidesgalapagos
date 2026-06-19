import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/layout/Hero';
import TourGrid from '@/components/tours/TourGrid';
import BookingCTA from '@/components/forms/BookingCTA';
import { getFeaturedTours, getIslands } from '@/lib/tours';
import { FaShieldAlt, FaLeaf, FaStar } from 'react-icons/fa';

export default function HomePage() {
  const featured = getFeaturedTours(6);
  const islands = getIslands();

  return (
    <>
      <Hero
        title="Discover the Galápagos Islands"
        subtitle="Authentic day tours with expert local guides. Sustainable adventures in one of the world's most extraordinary destinations."
        ctaText="Explore Our Tours"
        ctaHref="/tours"
        backgroundImage="/images/tours/bartolome-island/main.webp"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Blue Tides?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard
              icon={<FaShieldAlt className="w-8 h-8 text-ocean" />}
              title="Expert Local Guides"
              description="Certified bilingual naturalist guides with deep knowledge of Galápagos wildlife and ecosystems."
            />
            <ValueCard
              icon={<FaLeaf className="w-8 h-8 text-sage" />}
              title="Sustainable Tourism"
              description="We preserve the archipelago's natural heritage through responsible practices and conservation partnerships."
            />
            <ValueCard
              icon={<FaStar className="w-8 h-8 text-coral" />}
              title="Unforgettable Experiences"
              description="From swimming with sea lions to hiking volcanic craters — every tour creates lasting memories."
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Featured Tours</h2>
            <p className="text-gray-600">Our most popular Galápagos day trips</p>
          </div>
          <TourGrid tours={featured} />
          <div className="text-center mt-8">
            <Link href="/tours" className="inline-block bg-ocean hover:bg-ocean-dark text-white font-semibold px-8 py-3 rounded-full transition-colors">
              View All Tours
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Explore the Islands</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {islands.map((island) => (
              <Link
                key={island.id}
                href={`/tours?island=${encodeURIComponent(island.name)}`}
                className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-ocean-dark"
              >
                <Image
                  src={`/images/tours/${island.tour_ids?.[0] || 'bartolome-island'}/main.webp`}
                  alt={island.images.alt_text}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white">{island.name}</h3>
                  <p className="text-sm text-gray-200">{island.tours_count} tours available</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready for Your Galápagos Adventure?</h2>
          <p className="text-gray-600 mb-8">Contact us today to start planning your dream trip to the enchanted islands.</p>
          <div className="max-w-sm mx-auto">
            <BookingCTA />
          </div>
        </div>
      </section>
    </>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="text-center p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
