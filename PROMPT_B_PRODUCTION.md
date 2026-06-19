# PROMPT B: BUILD NEXT.JS MVP WEBSITE
## Version 2.0 - Integrated with Prompt A Scraper Output

```
You are a full-stack Next.js developer. Your task is to build a modern, SEO-optimized 
tourism website MVP for Blue Tides Galápagos using data from Prompt A scraper output.

================================================================================
PROJECT CONTEXT & ASSUMPTIONS
================================================================================

PRE-REQUISITES (from Prompt A completion):
✅ scraper-data/ folder exists with all tour data
✅ public/data/tours.json exists (main tour dataset)
✅ public/images/tours/ exists with optimized tour images
✅ public/images/islands/ exists with island images
✅ scraper-data/data/tours-complete.json (enriched source)
✅ scraper-data/data/relationships.json (related tours)
✅ scraper-data/data/image-manifest.json (image metadata)
✅ next-js-manifest.json (integration guide from Prompt A)

If Prompt A is NOT complete, STOP and run Prompt A first.

PROJECT LOCATION: C:\xampp83\htdocs\galapagosbluetides\

================================================================================
PHASE 1: PROJECT INITIALIZATION (Week 1, Days 1-2)
================================================================================

STEP 1: Create Next.js Project
```
cd C:\xampp83\htdocs\galapagosbluetides
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-git
```

Answer prompts:
- Use TypeScript? YES
- Use ESLint? YES
- Use App Router? YES
- Import alias? YES (@/*)

STEP 2: Install Additional Dependencies
```
npm install axios swr framer-motion react-icons @heroicons/react sharp next-image-export-optimizer
npm install -D @types/node @tailwindcss/typography @tailwindcss/forms
```

STEP 3: Copy Scraper Data to Project
```
# Copy tours data
Copy-Item -Path .\scraper-data\data\tours-complete.json -Destination .\public\data\tours.json

# Copy images (already in public/ from Prompt A, verify structure)
# Verify: public/images/tours/, public/images/islands/ exist with images

# Copy manifest files for reference
Copy-Item -Path .\scraper-data\data\image-manifest.json -Destination .\src\data\image-manifest.json
Copy-Item -Path .\scraper-data\data\relationships.json -Destination .\src\data\relationships.json
Copy-Item -Path .\scraper-data\data\tours-by-island.json -Destination .\src\data\tours-by-island.json
Copy-Item -Path .\scraper-data\data\tours-by-activity.json -Destination .\src\data\tours-by-activity.json
```

STEP 4: Initialize Git
```
git init
git add .
git commit -m "Initial Next.js setup with Prompt A scraper data"
```

================================================================================
PHASE 2: CREATE PROJECT STRUCTURE & TYPES (Week 1, Days 2-3)
================================================================================

STEP 1: Create Directory Structure
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (homepage)
│   ├── globals.css
│   ├── tours/
│   │   ├── page.tsx (tour listing)
│   │   └── [id]/
│   │       └── page.tsx (individual tour - DYNAMIC)
│   ├── islands/
│   │   ├── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── api/ (future - form handling, calendar, etc)
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── Hero.tsx
│   │
│   ├── tours/
│   │   ├── TourCard.tsx
│   │   ├── TourFilter.tsx
│   │   ├── TourGrid.tsx
│   │   ├── TourDetail.tsx
│   │   └── RelatedTours.tsx
│   │
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Rating.tsx
│   │   ├── Testimonial.tsx
│   │   ├── ActivityBar.tsx
│   │   └── ResponsiveImage.tsx
│   │
│   └── forms/
│       ├── ContactForm.tsx
│       └── BookingCTA.tsx
│
├── lib/
│   ├── tours.ts (data loading & filtering functions)
│   ├── seo.ts (metadata generation)
│   ├── constants.ts (site constants)
│   ├── image-utils.ts (image path resolution)
│   └── relationships.ts (related tours logic)
│
├── types/
│   ├── tour.ts
│   ├── island.ts
│   └── common.ts
│
└── data/ (copied from scraper)
    ├── image-manifest.json
    ├── relationships.json
    ├── tours-by-island.json
    └── tours-by-activity.json

public/
├── data/
│   └── tours.json (from Prompt A - 25+ tours)
├── images/
│   ├── tours/
│   │   ├── bartolome-island/
│   │   │   ├── main-large.webp
│   │   │   ├── main-medium.webp
│   │   │   ├── main-small.webp
│   │   │   ├── main.jpg (fallback)
│   │   │   └── secondary-*.webp
│   │   ├── norte-seymour/
│   │   └── ... (one per tour)
│   ├── islands/
│   │   ├── santa-cruz.webp
│   │   ├── isabela.webp
│   │   └── ...
│   └── guides/
│       └── ... (if available from Prompt A)
└── icons/ (if needed)
```

STEP 2: Create TypeScript Types (src/types/)

File: src/types/tour.ts
```typescript
export interface Tour {
  id: string;
  title: string;
  island: string;
  price: number;
  currency: string;
  duration: string;
  groupSize?: { min: number; max: number; typical: number };
  
  activities: {
    hiking: number;
    snorkeling: number;
    kayaking?: number;
    [key: string]: number;
  };
  
  description: string;
  descriptionLength: number;
  
  highlights: string[];
  whatIncluded: string[];
  whatToBring: string[];
  
  difficulty: 'easy' | 'moderate' | 'hard';
  physicalRating?: number; // 1-5
  
  wildlife: string[];
  
  images: {
    main: {
      id: string;
      source_url: string;
      alt_text: string;
      local_path: string; // 'tours/bartolome-island/main.webp'
      formats: {
        webp_large: string;
        webp_medium: string;
        webp_small: string;
        jpg_fallback: string;
      };
    };
    secondary?: Array<{
      id: string;
      local_path: string;
      alt_text: string;
    }>;
  };
  
  seo: {
    keywords: string[];
    schema_type: string;
    canonical_url?: string;
  };
  
  ratings?: {
    google_rating: number;
    review_count: number;
    source: string;
  };
  
  metadata: {
    source_sites: string[];
    last_updated: string;
    data_completeness: number;
    image_count: number;
    verified: boolean;
  };
}

export interface Island {
  id: string;
  name: string;
  location: string;
  description: string;
  tours_count: number;
  images: {
    hero: string;
    alt_text: string;
  };
}
```

File: src/types/common.ts
```typescript
export interface FilterOptions {
  island?: string;
  activity?: string;
  difficulty?: 'easy' | 'moderate' | 'hard';
  priceMin?: number;
  priceMax?: number;
  sortBy?: 'price' | 'rating' | 'title';
}

export interface ImageMeta {
  id: string;
  source_url: string;
  local_path: string;
  alt_text: string;
  dimensions: { width: number; height: number };
}
```

================================================================================
PHASE 3: BUILD CORE UTILITIES (Week 1, Days 3-4)
================================================================================

File: src/lib/tours.ts
```typescript
import { Tour, Island } from '@/types/tour';

// Load tours from public/data/tours.json
let toursCache: Tour[] | null = null;

export async function getTours(): Promise<Tour[]> {
  if (toursCache) return toursCache;
  
  const response = await fetch('/data/tours.json');
  const data = await response.json();
  toursCache = data.tours;
  return toursCache;
}

export async function getTourById(id: string): Promise<Tour | null> {
  const tours = await getTours();
  return tours.find(tour => tour.id === id) || null;
}

export async function getToursByIsland(island: string): Promise<Tour[]> {
  const tours = await getTours();
  return tours.filter(tour => tour.island === island);
}

export async function getToursByActivity(activity: string): Promise<Tour[]> {
  const tours = await getTours();
  return tours.filter(tour => tour.activities[activity] > 0);
}

export async function getRelatedTours(tourId: string): Promise<Tour[]> {
  const tour = await getTourById(tourId);
  if (!tour) return [];
  
  const tours = await getTours();
  
  // Find related: same island, or similar activity
  return tours
    .filter(t => t.id !== tourId && (t.island === tour.island || hasCommonActivity(t, tour)))
    .slice(0, 4);
}

function hasCommonActivity(tour1: Tour, tour2: Tour): boolean {
  const activities1 = Object.entries(tour1.activities)
    .filter(([_, value]) => value > 0)
    .map(([key]) => key);
    
  const activities2 = Object.entries(tour2.activities)
    .filter(([_, value]) => value > 0)
    .map(([key]) => key);
    
  return activities1.some(a => activities2.includes(a));
}

export async function searchTours(query: string): Promise<Tour[]> {
  const tours = await getTours();
  const lowerQuery = query.toLowerCase();
  
  return tours.filter(tour =>
    tour.title.toLowerCase().includes(lowerQuery) ||
    tour.island.toLowerCase().includes(lowerQuery) ||
    tour.highlights.some(h => h.toLowerCase().includes(lowerQuery)) ||
    tour.wildlife.some(w => w.toLowerCase().includes(lowerQuery))
  );
}

// Get all tour IDs for dynamic routes
export async function getTourIds(): Promise<string[]> {
  const tours = await getTours();
  return tours.map(tour => tour.id);
}

// Get islands with tour counts
export async function getIslands(): Promise<Island[]> {
  const tours = await getTours();
  const islandMap = new Map<string, number>();
  
  tours.forEach(tour => {
    islandMap.set(tour.island, (islandMap.get(tour.island) || 0) + 1);
  });
  
  return Array.from(islandMap).map(([name, count]) => ({
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name,
    location: 'Galápagos',
    description: `Tours available on ${name}`,
    tours_count: count,
    images: {
      hero: `/images/islands/${name.toLowerCase().replace(/\s+/g, '-')}.webp`,
      alt_text: `${name} island landscape`
    }
  }));
}
```

File: src/lib/image-utils.ts
```typescript
// Resolve image paths from tours.json local_path
export function getImagePath(localPath: string): string {
  return `/images/${localPath}`;
}

// Get responsive image srcSet
export function getImageSrcSet(localPath: string): string {
  const base = localPath.replace(/\.[^/.]+$/, ''); // Remove extension
  return `
    ${getImagePath(base + '-small.webp')} 400w,
    ${getImagePath(base + '-medium.webp')} 800w,
    ${getImagePath(base + '-large.webp')} 1200w
  `.trim();
}

// Fallback JPG path
export function getImageFallback(localPath: string): string {
  return localPath.replace(/\.webp$/, '.jpg');
}
```

File: src/lib/seo.ts
```typescript
import { Tour } from '@/types/tour';

export function generateTourMetadata(tour: Tour) {
  return {
    title: `${tour.title} | Blue Tides Galápagos Day Tours`,
    description: `${tour.title} in ${tour.island}. $${tour.price}/person. ${tour.highlights[0]}. Book your adventure today.`,
    keywords: tour.seo.keywords.join(', '),
    canonical: tour.seo.canonical_url || `/tours/${tour.id}`,
    openGraph: {
      title: tour.title,
      description: tour.description.substring(0, 160),
      image: `/images/${tour.images.main.local_path}`,
      type: 'website',
      url: `/tours/${tour.id}`
    }
  };
}

export function generateTourSchema(tour: Tour) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttractionVisit',
    name: tour.title,
    description: tour.description,
    offers: {
      '@type': 'Offer',
      price: tour.price,
      priceCurrency: tour.currency
    },
    image: `/images/${tour.images.main.local_path}`,
    areaServed: tour.island,
    aggregateRating: tour.ratings ? {
      '@type': 'AggregateRating',
      ratingValue: tour.ratings.google_rating,
      ratingCount: tour.ratings.review_count
    } : undefined
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Blue Tides Galápagos',
    description: 'Premium day tours and experiences in the Galápagos Islands',
    url: 'https://galapagosbluetides.com',
    telephone: '+593-98-530-5530',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Baltra y Tomás de Berlanga',
      addressLocality: 'Puerto Ayora',
      addressRegion: 'Santa Cruz',
      postalCode: '',
      addressCountry: 'EC'
    },
    sameAs: [
      'https://www.facebook.com/bluetidesgalapagos',
      'https://www.instagram.com/bluetidesgalapagos/'
    ]
  };
}
```

File: src/lib/constants.ts
```typescript
export const SITE_NAME = 'Blue Tides Galápagos';
export const SITE_URL = 'https://galapagosbluetides.com';
export const SITE_DESCRIPTION = 'Premium day tours and exclusive experiences in the Galápagos Islands. Expert guides, sustainable tourism, authentic adventure.';

export const CONTACT = {
  whatsapp: '+593985305530',
  email: 'info@galapagosbluetides.com',
  phone: '+593-98-530-5530',
  address: 'Av. Baltra y Tomás de Berlanga, Puerto Ayora, Santa Cruz, Galápagos'
};

export const ISLANDS = ['Santa Cruz', 'Isabela', 'San Cristóbal', 'Floreana'];

export const ACTIVITIES = {
  hiking: { label: 'Hiking', icon: 'mountain' },
  snorkeling: { label: 'Snorkeling', icon: 'waves' },
  kayaking: { label: 'Kayaking', icon: 'boat' },
  diving: { label: 'Diving', icon: 'fish' }
};

export const COLORS = {
  'ocean-dark': '#0a5f7f',
  'ocean': '#1b8ab8',
  'ocean-light': '#4eb3d9',
  'sand': '#f5e6d3',
  'sage': '#6b8e6f',
  'coral': '#e67e50'
};
```

================================================================================
PHASE 4: BUILD COMPONENTS (Week 1-2, Days 4-7)
================================================================================

[Component File: src/components/layout/Header.tsx]
- Logo, navigation menu, language toggle
- Mobile hamburger menu with Framer Motion animation
- Active route indicator
- WhatsApp quick button
- Sticky on scroll

[Component File: src/components/layout/Footer.tsx]
- Company info + mission statement
- Contact details (WhatsApp, email, phone)
- Office location
- Social media links
- Copyright notice
- Newsletter signup (optional)

[Component File: src/components/layout/Hero.tsx]
- Full-width background image
- Headline + subheadline
- Call-to-action button
- Scroll indicator (if needed)
- Mobile-responsive text sizing

[Component File: src/components/tours/TourCard.tsx]
- Tour image (responsive, WebP with JPG fallback)
- Title + island badge
- Activity breakdown (visual bars)
- Price badge
- Difficulty indicator (color-coded)
- Quick highlight text
- "Learn More" link

[Component File: src/components/tours/TourFilter.tsx]
- Filter by island (dropdown or buttons)
- Filter by activity (multi-select)
- Filter by difficulty (buttons)
- Price range slider
- Apply/Reset buttons
- Active filter display
- Mobile-responsive layout

[Component File: src/components/tours/TourGrid.tsx]
- Responsive grid (1 col mobile, 2 tablet, 3 desktop)
- Sort options (price, rating, title, new)
- Pagination or infinite scroll
- Loading states
- Empty state messaging

[Component File: src/components/tours/TourDetail.tsx]
- Hero image (main tour photo, full-width)
- Quick facts sidebar:
  - Price
  - Duration
  - Group size
  - Difficulty (color-coded)
  - Physical rating
- Description with formatting
- Activities breakdown (visual bars + %)
- Highlights section (with icons)
- What's included (checklist)
- What to bring (checklist)
- Wildlife section (with icons)
- Itinerary (if available)
- Secondary images gallery
- Related tours (4 cards)
- wetravel booking embed
- WhatsApp contact CTA

[Component File: src/components/tours/RelatedTours.tsx]
- Shows 3-4 related tours (same island or similar activity)
- Uses getTourById + getRelatedTours()
- Display as horizontal scroll or grid

[Component File: src/components/common/ResponsiveImage.tsx]
- Accept tour image data from tours.json
- Render with srcset (small/medium/large)
- Fallback to JPG
- Alt text from tour data
- Loading placeholder
- Intersection observer for lazy loading

[Component File: src/components/common/ActivityBar.tsx]
- Visual bar showing activity % (e.g., 80% hiking, 20% snorkeling)
- Color-coded by activity type
- Tooltip on hover
- Responsive width

[Component File: src/components/common/Testimonial.tsx]
- Guest quote
- Star rating
- Guest name + tour taken
- Optional guest photo placeholder
- Responsive layout

[Component File: src/components/forms/ContactForm.tsx]
- Name, email, message fields
- WhatsApp preference checkbox
- Form validation (client-side)
- Submit button with loading state
- Success/error messages
- Clear after submit

[Component File: src/components/forms/BookingCTA.tsx]
- wetravel widget embed (async load)
- WhatsApp quick booking link
- "Book Now" button
- Fallback if wetravel unavailable

KEY COMPONENT REQUIREMENTS:
✅ All components use data from public/data/tours.json
✅ All components typed with TypeScript
✅ All components styled with Tailwind CSS
✅ All components mobile-responsive
✅ All components accessible (WCAG 2.1)
✅ All components use Blue Tides color system
✅ All image components handle WebP + JPG fallback
✅ All forms have validation
✅ All CTAs track user intent

================================================================================
PHASE 5: BUILD PAGES (Week 2-3, Days 8-14)
================================================================================

[Page: src/app/page.tsx - HOMEPAGE]

Structure:
1. Header (persistent)
2. Hero section
   - Background image
   - "Vive Galápagos" headline
   - "Explore Tours" CTA button
3. "Why Blue Tides" section (3 cards)
   - Authentic local guides
   - Sustainable tourism
   - Unforgettable experiences
4. Featured tours (6 tours)
   - Load from getTours(), pick top 6 by rating/interest
   - TourGrid component with 3 columns
   - "View All Tours" CTA
5. Testimonials section
   - 3-4 guest testimonials from tours.json (if available)
   - Carousel or grid
   - Star ratings
6. Sustainability messaging
   - CDF partnership info
   - Environmental commitment
   - Conservation impact
7. Islands overview (4 cards)
   - Santa Cruz, Isabela, San Cristóbal, Floreana
   - Quick tour counts
   - "Explore Island" links
8. FAQ section (collapsible)
   - Best time to visit
   - What to bring
   - How to book
   - Group sizes
9. CTA section
   - "Start Planning Your Adventure"
   - Contact form + WhatsApp link
10. Footer

Metadata:
- Title: "Blue Tides Galápagos | Premium Day Tours & Experiences"
- Description: "Authentic, sustainable day tours in the Galápagos..."
- Schema: LocalBusiness + TourOperator

[Page: src/app/tours/page.tsx - TOUR LISTING]

Structure:
1. Header
2. Page title + intro
3. TourFilter component (sticky on desktop)
4. Main content:
   - Active filters display (removable chips)
   - Sort dropdown
   - Results count
   - TourGrid with TourCard components
5. Footer

Features:
- Load all tours: await getTours()
- Filter by state (island, activity, difficulty, price)
- Sort by (price, rating, title, new)
- Responsive: filter sidebar on desktop, collapse on mobile
- Preserve filter state in URL params (optional)

Metadata:
- Title: "Galápagos Day Tours | Book Authentic Experiences"
- Description: "Discover 25+ day tours in the Galápagos Islands..."
- Keywords: from tours.json aggregated

[Page: src/app/tours/[id]/page.tsx - DYNAMIC TOUR PAGE]

Structure:
1. Header
2. Hero image (full-width)
3. Title + quick facts sidebar
   - Price badge
   - Duration badge
   - Difficulty badge (color)
   - Group size
   - Physical rating (1-5)
4. Main content (2-column on desktop, 1 on mobile):
   LEFT COLUMN:
   - Full description
   - Highlights section (bulleted)
   - Activity breakdown (bars + %)
   - Wildlife section (list with icons)
   - What's included (checklist)
   - What to bring (checklist)
   - Itinerary (if available, collapsible)
   
   RIGHT COLUMN:
   - Quick facts box (sticky)
   - Rating (if available)
   - Secondary images (gallery or slideshow)
   - Related tours (4 cards)
5. wetravel embed section
6. WhatsApp CTA
7. Footer

Features:
- generateStaticParams() for static generation (25+ routes)
- getTourById(id) to fetch tour data
- getRelatedTours(id) to show related tours
- ResponsiveImage component for all images
- Schema markup generation (TouristAttractionVisit)
- Metadata from tour.seo fields

Error handling:
- 404 if tour not found
- Graceful image fallback if WebP fails

[Page: src/app/about/page.tsx - ABOUT PAGE]

Content:
- Blue Tides story (300-400 words)
- Mission statement
- Team section (with guide photos if available)
- CDF partnership section
- Certifications / licenses / ratings
- Company timeline / achievements

Messaging:
- Authentic local guides
- Sustainable practices
- Conservation commitment
- 20+ years experience (adjust per actual)

[Page: src/app/contact/page.tsx - CONTACT PAGE]

Content:
- ContactForm component
- Google Maps embed (Santa Cruz office)
- Contact details:
  - WhatsApp link
  - Email
  - Phone
  - Office address
- Operating hours
- FAQ (accordion)

[Layout: src/app/layout.tsx]

Setup:
- Import Header, Footer
- Configure fonts (Inter + Merriweather)
- Add global styles (Tailwind)
- GA4 script tag (async, non-blocking)
- Root metadata (title, description, favicon, canonical)
- Viewport config (responsive, safe areas)
- Font preload

Styles: src/app/globals.css
- Tailwind directives (@tailwind, @layer)
- Custom colors (css variables)
- Component overrides (buttons, links, inputs, forms)
- Typography scales
- Utility classes
- Dark mode (optional)
- Animations (smooth scroll, fade-ins, etc)

================================================================================
PHASE 6: SEO & METADATA SETUP (Week 3)
================================================================================

Task 1: Add metadata to all pages
- Use generateTourMetadata() for tour pages
- Use site-wide description for other pages
- Add keywords
- Add canonical URLs
- Add Open Graph tags
- Add Twitter Card tags

Task 2: Create sitemap.xml
- Auto-generate from tour IDs + static pages
- Update robots.txt to reference sitemap
- Submit to Google Search Console

Task 3: Create robots.txt
- Allow all (for Galápagos tourism)
- Sitemap reference
- User-agent specific rules if needed

Task 4: Schema markup
- LocalBusiness schema in layout
- TouristAttractionVisit schema on tour pages
- FAQ schema on contact page
- Breadcrumb schema on nested pages
- Validate with schema.org validator

Task 5: Image optimization
- All images from public/data already optimized by Prompt A
- Verify ResponsiveImage component generates correct srcset
- Test lazy loading with Intersection Observer
- Check Lighthouse image optimization score

Task 6: Mobile optimization
- Test on iPhone 12, 14, 15 Pro
- Test on Android (Chrome, Firefox)
- Check touch targets (min 44x44px)
- Test form inputs (mobile keyboard)
- Verify viewport config

================================================================================
PHASE 7: PERFORMANCE & TESTING (Week 3-4)
================================================================================

Lighthouse Testing:
- [ ] Performance ≥ 90 (target: 95+)
- [ ] Accessibility ≥ 95
- [ ] Best Practices ≥ 90
- [ ] SEO ≥ 95

Core Web Vitals:
- [ ] LCP (Largest Contentful Paint) < 2.5s
- [ ] FID (First Input Delay) < 100ms
- [ ] CLS (Cumulative Layout Shift) < 0.1

Image Optimization:
- [ ] All images < 100KB each (PNG/JPEG)
- [ ] WebP with JPG fallback loaded correctly
- [ ] Lazy loading working (test with DevTools)
- [ ] Responsive images loading correct sizes
- [ ] No layout shift on image load

Mobile Testing:
- [ ] Responsive on 320px (iPhone SE)
- [ ] Responsive on 768px (iPad)
- [ ] Responsive on 1024px (desktop)
- [ ] Touch interactions work
- [ ] Forms are mobile-friendly
- [ ] Images scale correctly

Accessibility Testing:
- [ ] Color contrast ≥ 4.5:1 (WCAG AA)
- [ ] Keyboard navigation works
- [ ] Screen reader tested (NVDA/JAWS)
- [ ] Images have alt text
- [ ] Form labels present
- [ ] Focus indicators visible

Cross-browser Testing:
- [ ] Chrome (latest)
- [ ] Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari
- [ ] Mobile Chrome

================================================================================
PHASE 8: DEPLOYMENT (Week 4)
================================================================================

Step 1: Finalize & commit
```
git add .
git commit -m "Complete MVP: homepage, tours, about, contact pages with SEO"
git push origin main
```

Step 2: Build for production
```
npm run build
```

Verify no build errors. Check .next output size.

Step 3: Test production build locally
```
npm run start
```

Visit http://localhost:3000, test all pages, filters, links.

Step 4: Deploy to Vercel
```
npm i -g vercel
vercel login
vercel
```

Select:
- Connect to GitHub? NO (deploy folder instead)
- Production environment? YES
- Follow prompts

Step 5: Configure domain
1. Go to Vercel dashboard
2. Add custom domain: galapagosbluetides.com
3. Follow DNS setup (add Vercel nameservers or CNAME)
4. Wait for SSL certificate auto-issue (~5-10 min)

Step 6: Post-deployment checks
- [ ] Visit galapagosbluetides.com (homepage loads)
- [ ] All pages load (tours, about, contact)
- [ ] All filters work
- [ ] All links work
- [ ] Images load correctly
- [ ] Forms submit (client-side validation works)
- [ ] WhatsApp links work
- [ ] Mobile responsive
- [ ] Run Lighthouse (should still score ≥90)

Step 7: Set up analytics
- Create GA4 property for galapagosbluetides.com
- Add GA_ID to .env.local: NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
- Verify GA4 tracking in browser console
- Test: click tour cards, submit forms, click CTAs
- Verify events appear in GA4 dashboard

Step 8: Set up monitoring
- Set up Vercel analytics
- Enable error tracking
- Set up uptime monitoring (optional)

================================================================================
SUCCESS CRITERIA (MVP LAUNCH)
================================================================================

Code Quality:
✅ TypeScript strict mode - no errors
✅ ESLint passes - no warnings
✅ All components tested (manually or automated)
✅ No console errors
✅ No layout shifts

Performance:
✅ Lighthouse Performance ≥ 90
✅ Lighthouse SEO ≥ 95
✅ LCP < 2.5s
✅ FID < 100ms
✅ CLS < 0.1

Content:
✅ All 25+ tours displaying correctly
✅ All tour images load (WebP + fallback)
✅ All metadata present (title, description, keywords)
✅ All links working (internal + external)
✅ All forms functional

Mobile:
✅ Responsive on 320px - 2560px
✅ Touch interactions work
✅ Forms mobile-friendly
✅ No horizontal scroll

SEO:
✅ Meta titles on all pages (55-60 chars)
✅ Meta descriptions on all pages (155-160 chars)
✅ H1 on all pages
✅ Schema markup (LocalBusiness + TourPages)
✅ Sitemap + robots.txt
✅ Canonical URLs
✅ Internal linking

Deployment:
✅ Live on galapagosbluetides.com
✅ SSL certificate active (HTTPS)
✅ Domain configured correctly
✅ GA4 tracking active

================================================================================
INTEGRATION WITH PROMPT A
================================================================================

Data Flow:
Prompt A scraper output (scraper-data/)
  ↓
public/data/tours.json (consumed by Next.js)
  ↓
src/lib/tours.ts (load & filter functions)
  ↓
React components (TourCard, TourDetail, etc)
  ↓
Pages (homepage, tours, [id], etc)
  ↓
Browser (rendered HTML + images)

Image Flow:
Prompt A optimized images (scraper-data/images/)
  ↓
public/images/ (copied by Prompt A)
  ↓
ResponsiveImage component (srcset + fallback)
  ↓
Browser (served from Vercel CDN)

Dependencies:
✅ Assumes Prompt A completed successfully
✅ Assumes public/data/tours.json exists
✅ Assumes public/images/ folder populated
✅ Assumes scraper-data/data/ available for reference

Verify before starting:
1. public/data/tours.json exists and has tours
2. public/images/tours/ has subdirectories with WebP images
3. public/images/islands/ has .webp files
4. JSON validates (no syntax errors)
5. All image paths in JSON match actual files

================================================================================
NEXT STEPS AFTER MVP LAUNCH
================================================================================

Week 5+:

Phase 9A: Blog Setup
- Create src/app/blog/ folder
- Create blog post template
- Write guides: "Best time to visit", "What to bring", etc.
- Set up blog listing + individual post pages

Phase 9B: Advanced Booking
- Integrate Fareharbor or Rezdy API
- Create booking dashboard
- Sync with Google Calendar
- Email confirmations
- Admin panel

Phase 9C: Lead Generation
- Email capture (newsletter)
- Lead scoring
- Automated email sequences
- SMS integration (WhatsApp API)

Phase 9D: Advanced Analytics
- Heatmap tracking (Hotjar)
- Session recording
- Goal funnel tracking
- A/B testing framework
- Conversion optimization

Phase 9E: Internationalization
- Translate to Spanish (es/) & Portuguese (pt/)
- Language switcher
- Content parity
- Hreflang tags

================================================================================
EXECUTION START
================================================================================

Run Prompt A first (web scraper).

Once Prompt A complete:
1. Verify scraper output exists
2. Create Next.js project (npm create next-app...)
3. Copy scraped data to public/ folder
4. Create folder structure
5. Create TypeScript types
6. Build utilities (tours.ts, seo.ts, etc)
7. Build components
8. Build pages
9. Test locally
10. Deploy to Vercel
11. Verify live
12. Set up GA4
13. Monitor performance

Target completion: 4 weeks from Prompt A start.

GO!
```
