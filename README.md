# Blue Tides Galapagos

A modern, SEO-optimized tourism website for Blue Tides Galapagos built with Next.js 14, TypeScript, and Tailwind CSS.

**Live:** [galapagosbluetides.com](https://galapagosbluetides.com)

## Features

- **25 day tours** across 4 Galapagos islands with individual detail pages
- **Tour filtering** by island, activity type, difficulty, and price
- **Responsive images** — WebP with JPG fallback, 3 sizes per image (400/800/1200px)
- **SEO optimized** — meta tags, JSON-LD schema markup, auto-generated sitemap
- **Mobile-first design** — responsive from 320px to 2560px
- **WhatsApp booking** — integrated booking CTAs throughout
- **Static generation** — 35 pre-rendered pages for fast load times

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with custom brand colors
- **Images:** Sharp for optimization, Next.js Image component
- **Deployment:** Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Open http://localhost:3000

# Production build
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Pages (App Router)
│   ├── page.tsx            # Homepage
│   ├── tours/page.tsx      # Tours listing with filters
│   ├── tours/[id]/page.tsx # Dynamic tour detail (x25)
│   ├── islands/page.tsx    # Islands overview
│   ├── about/page.tsx      # About page
│   ├── contact/page.tsx    # Contact form + map
│   ├── sitemap.ts          # Auto-generated sitemap
│   └── robots.ts           # robots.txt
├── components/
│   ├── layout/             # Header, Footer, Hero
│   ├── tours/              # TourCard, TourFilter, TourGrid, TourDetail
│   ├── common/             # ActivityBar
│   └── forms/              # ContactForm, BookingCTA
├── lib/                    # Utilities (tours.ts, seo.ts, constants.ts)
├── types/                  # TypeScript interfaces
└── data/                   # Reference JSON from scraper

public/
├── data/tours.json         # 25 tours dataset
└── images/tours/           # Optimized tour images (25 folders)
```

## Tour Data

Tour data was scraped from 3 Galapagos operator sites:
- **Grupo Galapagos** (daytoursgalapagos.com) — 21 day tours + 4 diving tours
- **Ecoventura** (ecoventura.com) — brand/luxury positioning data
- **Blue Tides** (galapagosbluetides.com) — company info, contact, services

Each tour includes: title, island, price tiers, duration, activities breakdown, highlights, what's included, wildlife, difficulty rating, SEO metadata, and optimized images.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, featured tours, island cards, CTA |
| `/tours` | All 25 tours with island/activity/difficulty/price filters |
| `/tours/[id]` | Tour detail with gallery, pricing, booking, related tours |
| `/islands` | 4 island profiles with tour links |
| `/about` | Company story and values |
| `/contact` | Contact form (WhatsApp), map, contact details |

## Deployment

Connected to Vercel for automatic deploys on push to `main`:

```bash
git add .
git commit -m "your changes"
git push
# Vercel auto-deploys
```

## Contact

- **WhatsApp:** +593 98 530 5530
- **Email:** info@galapagosbluetides.com
- **Location:** Puerto Ayora, Santa Cruz Island, Galapagos, Ecuador
