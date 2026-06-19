'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Tour } from '@/types/tour';
import { DIFFICULTY_COLORS } from '@/lib/constants';
import { getMainActivity } from '@/lib/tours';
import ActivityBar from '@/components/common/ActivityBar';

export default function TourCard({ tour }: { tour: Tour }) {
  const mainImg = `/images/tours/${tour.id}/main.webp`;
  const fallback = `/images/tours/${tour.id}/main.jpg`;

  return (
    <Link
      href={`/tours/${tour.id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={mainImg}
          alt={tour.images.main.alt_text || tour.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (!target.src.endsWith('.jpg')) target.src = fallback;
          }}
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-ocean-dark text-xs font-semibold px-2.5 py-1 rounded-full">
            {tour.island}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-ocean-dark/90 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-full">
            ${tour.price}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-ocean transition-colors line-clamp-1">
          {tour.title}
        </h3>

        <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
          <span>{tour.duration}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${DIFFICULTY_COLORS[tour.difficulty] || DIFFICULTY_COLORS.moderate}`}>
            {tour.difficulty}
          </span>
        </div>

        <ActivityBar activities={tour.activities} />

        <p className="text-sm text-gray-500 mt-2 capitalize">
          {getMainActivity(tour)} focused
        </p>
      </div>
    </Link>
  );
}
