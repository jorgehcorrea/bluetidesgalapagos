import { Tour, Island, ToursData } from '@/types/tour';
import { FilterOptions } from '@/types/common';
import toursJson from '../../public/data/tours.json';

const data = toursJson as unknown as ToursData;

export function getTours(): Tour[] {
  return data.tours;
}

export function getTourById(id: string): Tour | undefined {
  return data.tours.find((t) => t.id === id);
}

export function getTourIds(): string[] {
  return data.tours.map((t) => t.id);
}

export function getIslands(): Island[] {
  return data.islands;
}

export function filterTours(options: FilterOptions): Tour[] {
  let tours = data.tours;

  if (options.island) {
    tours = tours.filter((t) => t.island === options.island);
  }
  if (options.activity) {
    tours = tours.filter((t) => {
      const val = t.activities[options.activity!];
      return val !== undefined && val > 0;
    });
  }
  if (options.difficulty) {
    tours = tours.filter((t) => t.difficulty === options.difficulty);
  }
  if (options.priceMin !== undefined) {
    tours = tours.filter((t) => t.price >= options.priceMin!);
  }
  if (options.priceMax !== undefined) {
    tours = tours.filter((t) => t.price <= options.priceMax!);
  }

  if (options.sortBy === 'price-asc') tours = [...tours].sort((a, b) => a.price - b.price);
  if (options.sortBy === 'price-desc') tours = [...tours].sort((a, b) => b.price - a.price);
  if (options.sortBy === 'title') tours = [...tours].sort((a, b) => a.title.localeCompare(b.title));

  return tours;
}

export function getRelatedTours(tourId: string, limit = 4): Tour[] {
  const tour = getTourById(tourId);
  if (!tour) return [];

  return data.tours
    .filter((t) => t.id !== tourId)
    .map((t) => {
      let score = 0;
      if (t.island === tour.island) score += 3;
      const mainActivity = getMainActivity(tour);
      const otherMain = getMainActivity(t);
      if (mainActivity === otherMain) score += 2;
      if (Math.abs(t.price - tour.price) < 50) score += 1;
      return { tour: t, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.tour);
}

export function getMainActivity(tour: Tour): string {
  const entries = Object.entries(tour.activities).filter(
    ([, v]) => v !== undefined && v > 0
  ) as [string, number][];
  if (entries.length === 0) return 'hiking';
  return entries.sort((a, b) => b[1] - a[1])[0][0];
}

export function getToursByIsland(island: string): Tour[] {
  return data.tours.filter((t) => t.island === island);
}

export function getFeaturedTours(count = 6): Tour[] {
  const popular = [
    'bartolome-island', 'kicker-rock', 'los-tuneles-isabela',
    'espanola-island', 'tour-180-santa-cruz', 'north-seymour-island',
  ];
  const featured = popular
    .map((id) => data.tours.find((t) => t.id === id))
    .filter(Boolean) as Tour[];
  if (featured.length >= count) return featured.slice(0, count);
  const remaining = data.tours.filter((t) => !popular.includes(t.id));
  return [...featured, ...remaining].slice(0, count);
}
