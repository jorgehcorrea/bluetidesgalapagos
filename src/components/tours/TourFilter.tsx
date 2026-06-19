'use client';

import { FilterOptions } from '@/types/common';
import { ISLANDS } from '@/lib/constants';

interface TourFilterProps {
  filters: FilterOptions;
  onChange: (filters: FilterOptions) => void;
  tourCount: number;
}

export default function TourFilter({ filters, onChange, tourCount }: TourFilterProps) {
  const update = (partial: Partial<FilterOptions>) => {
    onChange({ ...filters, ...partial });
  };

  const clear = () => {
    onChange({});
  };

  const hasFilters = filters.island || filters.activity || filters.difficulty || filters.sortBy;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
      <div className="flex flex-wrap gap-3 items-center">
        <select
          value={filters.island || ''}
          onChange={(e) => update({ island: e.target.value || undefined })}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-ocean focus:border-ocean"
        >
          <option value="">All Islands</option>
          {ISLANDS.map((island) => (
            <option key={island} value={island}>{island}</option>
          ))}
        </select>

        <select
          value={filters.activity || ''}
          onChange={(e) => update({ activity: e.target.value || undefined })}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-ocean focus:border-ocean"
        >
          <option value="">All Activities</option>
          <option value="hiking">Hiking</option>
          <option value="snorkeling">Snorkeling</option>
          <option value="kayaking">Kayaking</option>
          <option value="diving">Diving</option>
        </select>

        <select
          value={filters.difficulty || ''}
          onChange={(e) => update({ difficulty: e.target.value || undefined })}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-ocean focus:border-ocean"
        >
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="moderate">Moderate</option>
          <option value="hard">Hard</option>
        </select>

        <select
          value={filters.sortBy || ''}
          onChange={(e) => update({ sortBy: (e.target.value || undefined) as FilterOptions['sortBy'] })}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-ocean focus:border-ocean"
        >
          <option value="">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="title">Name A-Z</option>
        </select>

        {hasFilters && (
          <button
            onClick={clear}
            className="text-sm text-ocean hover:text-ocean-dark font-medium"
          >
            Clear filters
          </button>
        )}

        <span className="ml-auto text-sm text-gray-500">
          {tourCount} {tourCount === 1 ? 'tour' : 'tours'}
        </span>
      </div>
    </div>
  );
}
