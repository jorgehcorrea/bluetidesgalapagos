'use client';

import { useState } from 'react';
import Hero from '@/components/layout/Hero';
import TourFilter from '@/components/tours/TourFilter';
import TourGrid from '@/components/tours/TourGrid';
import { filterTours } from '@/lib/tours';
import { FilterOptions } from '@/types/common';

export default function ToursPage() {
  const [filters, setFilters] = useState<FilterOptions>({});
  const tours = filterTours(filters);

  return (
    <>
      <Hero
        title="Galápagos Day Tours"
        subtitle="Discover 25+ authentic experiences across the enchanted islands"
        compact
        ctaText=""
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TourFilter filters={filters} onChange={setFilters} tourCount={tours.length} />
        <TourGrid tours={tours} />
      </div>
    </>
  );
}
