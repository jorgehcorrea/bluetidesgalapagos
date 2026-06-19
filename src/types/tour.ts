export interface Tour {
  id: string;
  title: string;
  island: string;
  destination?: string;
  price: number;
  priceMax?: number;
  currency: string;
  priceTiers?: Record<string, number>;
  duration: string;
  durationHours?: string;
  departureTime?: string;
  departurePoint?: string;
  groupSize?: { min: number; max: number; typical: number };

  activities: {
    hiking: number;
    snorkeling: number;
    kayaking: number;
    diving?: number;
    [key: string]: number | undefined;
  };

  description: string;
  descriptionLength?: number;

  highlights: string[];
  whatIncluded: string[];
  whatNotIncluded?: string[];
  whatToBring: string[];

  difficulty: 'easy' | 'easy-moderate' | 'moderate' | 'hard';
  physicalRating?: number;

  wildlife: string[];

  images: {
    main: TourImage;
    secondary: TourImage[];
  };

  seo: {
    keywords: string[];
    schema_type: string;
    canonical_url?: string;
    meta_description?: string;
  };

  ratings?: {
    google_rating: number;
    review_count: number;
    source: string;
  };

  metadata: {
    source_sites: string[];
    source_url?: string;
    last_updated: string;
    data_completeness: number;
    image_count: number;
    verified: boolean;
  };
}

export interface TourImage {
  id: string;
  source_url?: string;
  source_site?: string;
  alt_text: string;
  local_path: string;
  formats?: {
    webp_large?: string;
    webp_medium?: string;
    webp_small?: string;
    jpg_fallback?: string;
  };
  dimensions?: {
    original_width: number;
    original_height: number;
  };
}

export interface Island {
  id: string;
  name: string;
  location: string;
  description: string;
  tours_count: number;
  tour_ids?: string[];
  images: {
    hero: string;
    alt_text: string;
  };
}

export interface ToursData {
  metadata: {
    version: string;
    generated: string;
    total_tours: number;
    total_images_downloaded: number;
    islands_covered: number;
    activity_types: string[];
    price_range: { min: number; max: number; currency: string };
    data_quality_score: number;
    image_coverage: number;
  };
  tours: Tour[];
  islands: Island[];
  brand_data?: Record<string, unknown>;
  relationships?: Record<string, unknown>;
}
