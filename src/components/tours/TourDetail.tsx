'use client';

import Image from 'next/image';
import { Tour } from '@/types/tour';
import { DIFFICULTY_COLORS, CONTACT } from '@/lib/constants';
import ActivityBar from '@/components/common/ActivityBar';
import BookingCTA from '@/components/forms/BookingCTA';
import RelatedTours from './RelatedTours';
import { FaWhatsapp, FaClock, FaUsers, FaMapMarkerAlt, FaMountain } from 'react-icons/fa';
import { HiCheck, HiOutlineExclamationCircle } from 'react-icons/hi2';

export default function TourDetail({ tour }: { tour: Tour }) {
  return (
    <div>
      <div className="relative h-[50vh] md:h-[60vh] w-full">
        <Image
          src={`/images/tours/${tour.id}/main.webp`}
          alt={tour.images.main.alt_text || tour.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            <span className="inline-block bg-white/90 text-ocean-dark text-sm font-semibold px-3 py-1 rounded-full mb-3">
              {tour.island}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{tour.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex flex-wrap gap-3">
              <QuickFact icon={<FaClock />} label={tour.duration} sub={tour.durationHours ? `${tour.durationHours} hours` : undefined} />
              <QuickFact icon={<FaMapMarkerAlt />} label={tour.departurePoint || tour.island} />
              {tour.groupSize && <QuickFact icon={<FaUsers />} label={`${tour.groupSize.min}-${tour.groupSize.max} people`} />}
              <QuickFact icon={<FaMountain />} label={tour.difficulty} className={DIFFICULTY_COLORS[tour.difficulty]} />
            </div>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">About This Tour</h2>
              <p className="text-gray-600 leading-relaxed">{tour.description}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Activities</h2>
              <ActivityBar activities={tour.activities} showLabels />
            </section>

            {tour.highlights.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Highlights</h2>
                <ul className="space-y-2">
                  {tour.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600">
                      <HiCheck className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                      {h}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {tour.wildlife.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Wildlife</h2>
                <div className="flex flex-wrap gap-2">
                  {tour.wildlife.map((w) => (
                    <span key={w} className="bg-ocean-light/10 text-ocean-dark text-sm px-3 py-1 rounded-full">
                      {w}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tour.whatIncluded.length > 0 && (
                <section>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">What&apos;s Included</h2>
                  <ul className="space-y-1.5">
                    {tour.whatIncluded.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <HiCheck className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {tour.whatToBring.length > 0 && (
                <section>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">What to Bring</h2>
                  <ul className="space-y-1.5">
                    {tour.whatToBring.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <HiOutlineExclamationCircle className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {tour.images.secondary.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {tour.images.secondary.map((img) => (
                    <div key={img.id} className="relative aspect-[4/3] rounded-lg overflow-hidden">
                      <Image
                        src={img.local_path.startsWith('public/') ? img.local_path.replace('public/', '/') : `/images/tours/${tour.id}/${img.local_path.split('/').pop()}`}
                        alt={img.alt_text}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-500">From</p>
                  <p className="text-4xl font-bold text-ocean-dark">${tour.price}</p>
                  <p className="text-sm text-gray-500">per person</p>
                </div>

                {tour.priceTiers && Object.keys(tour.priceTiers).length > 1 && (
                  <div className="border-t border-gray-100 pt-4 mb-4 space-y-2">
                    {Object.entries(tour.priceTiers).map(([tier, price]) => (
                      <div key={tier} className="flex justify-between text-sm">
                        <span className="text-gray-500 capitalize">{tier.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ')}</span>
                        <span className="font-medium">${price}</span>
                      </div>
                    ))}
                  </div>
                )}

                <BookingCTA tourTitle={tour.title} />
              </div>

              {tour.departureTime && (
                <div className="bg-sand/50 rounded-xl p-4 text-sm">
                  <p className="font-medium text-gray-800 mb-1">Departure</p>
                  <p className="text-gray-600">{tour.departureTime}</p>
                  {tour.departurePoint && <p className="text-gray-600">{tour.departurePoint}</p>}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <RelatedTours tourId={tour.id} />
        </div>
      </div>
    </div>
  );
}

function QuickFact({ icon, label, sub, className }: { icon: React.ReactNode; label: string; sub?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg ${className || 'bg-gray-50 text-gray-700'}`}>
      {icon}
      <span className="font-medium">{label}</span>
      {sub && <span className="text-gray-400">({sub})</span>}
    </div>
  );
}
