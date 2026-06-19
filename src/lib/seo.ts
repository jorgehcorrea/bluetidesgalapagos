import { Tour } from '@/types/tour';
import { SITE_NAME, SITE_URL, CONTACT } from './constants';
import type { Metadata } from 'next';

export function generateTourMetadata(tour: Tour): Metadata {
  const title = `${tour.title} | ${SITE_NAME}`;
  const description =
    tour.seo.meta_description ||
    `${tour.title} in ${tour.island}. From $${tour.price}/person. ${tour.highlights[0]}. Book your adventure today.`;

  return {
    title,
    description,
    keywords: tour.seo.keywords,
    openGraph: {
      title: tour.title,
      description,
      url: `${SITE_URL}/tours/${tour.id}`,
      siteName: SITE_NAME,
      type: 'website',
    },
    alternates: {
      canonical: `${SITE_URL}/tours/${tour.id}`,
    },
  };
}

export function generateTourSchema(tour: Tour) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.description,
    touristType: 'Adventure',
    offers: {
      '@type': 'Offer',
      price: tour.price,
      priceCurrency: tour.currency,
      availability: 'https://schema.org/InStock',
    },
    image: `${SITE_URL}/images/tours/${tour.id}/main.webp`,
    provider: {
      '@type': 'TourOperator',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    description: 'Premium day tours and experiences in the Galápagos Islands',
    url: SITE_URL,
    telephone: CONTACT.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Baltra y Tomás de Berlanga',
      addressLocality: 'Puerto Ayora',
      addressRegion: 'Santa Cruz',
      addressCountry: 'EC',
    },
    sameAs: [
      'https://www.instagram.com/bluetidesgalapagos/',
    ],
  };
}
