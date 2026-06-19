# Blue Tides Galápagos - Website Rebuild

Modern, SEO-optimized tourism website for Blue Tides Galápagos day tours.

## Project Overview

**Goal:** Rebuild galapagosbluetides.com with focus on:
- ✅ Individual tour pages (SEO ranking)
- ✅ Modern design (competitive advantage)
- ✅ Conversion optimization (wetravel + future Fareharbor)
- ✅ Mobile-first responsive
- ✅ Fast performance (Core Web Vitals)

**Current Status:** Project Setup
**Target Launch:** Phase 1 (MVP) in 6 weeks
**Growth Target:** 5-10x visitors in 12 months (400 → 2K-4K/month)

## Tech Stack

- **Framework:** Next.js 14+ (React 18+)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/ui (optional)
- **Hosting:** Vercel (MVP), self-hosted or GitHub + redirect (future)
- **Analytics:** GA4 (installed at launch)
- **CMS:** Data-driven (tours.json, no CMS yet)
- **Booking:** wetravel widget (MVP) → Fareharbor/Rezdy (future)

## Project Structure

```
bluetides-galapagos/
├── public/
│   ├── images/
│   │   ├── tours/           # Tour images
│   │   ├── islands/         # Island photos
│   │   ├── guides/          # Guide photos
│   │   └── testimonials/    # Guest testimonials
│   ├── data/
│   │   └── tours.json       # Tour data (source of truth)
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── page.tsx         # Homepage
│   │   ├── layout.tsx       # Root layout
│   │   ├── globals.css      # Global styles
│   │   │
│   │   ├── tours/
│   │   │   ├── page.tsx     # Tour listing page
│   │   │   └── [id]/
│   │   │       └── page.tsx # Individual tour page (dynamic)
│   │   │
│   │   ├── islands/
│   │   │   ├── page.tsx     # Island listing
│   │   │   └── [id]/
│   │   │       └── page.tsx # Individual island page
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx     # About page
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx     # Contact page
│   │   │
│   │   └── api/             # API routes (future - Google Calendar, etc)
│   │
│   ├── components/
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Footer.tsx       # Footer
│   │   ├── Hero.tsx         # Hero section component
│   │   ├── TourCard.tsx     # Tour card component
│   │   ├── TourFilter.tsx   # Filter component for tour listing
│   │   ├── ContactForm.tsx  # Contact form
│   │   ├── Testimonial.tsx  # Testimonial component
│   │   └── WetravelEmbed.tsx # wetravel widget wrapper
│   │
│   ├── lib/
│   │   ├── tours.ts         # Tour data utilities
│   │   ├── seo.ts           # SEO utilities (meta tags, schema)
│   │   └── constants.ts     # App constants
│   │
│   ├── types/
│   │   └── tour.ts          # TypeScript types
│   │
│   └── styles/
│       └── globals.css      # Tailwind + custom styles
│
├── .gitignore
├── next.config.js
├── tsconfig.json
├── tailwind.config.ts
├── package.json
├── README.md
└── STRATEGY.md              # Content & brand strategy
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone repo
git clone https://github.com/jorgehcorrea/bluetidesgalapagos.git
cd bluetidesgalapagos

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see the app.

### Build for Production

```bash
npm run build
npm start
```

## Development Workflow

### Create a New Tour Page
1. Add tour data to `tours.json` (or update existing)
2. Tour page auto-generates at `/tours/[tour-id]`
3. Add high-quality image to `/public/images/tours/[tour-id].jpg`
4. Test mobile responsiveness

### SEO Checklist per Page
- [ ] Meta title (55-60 chars, includes keyword)
- [ ] Meta description (155-160 chars, benefit-focused)
- [ ] H1 tag (unique, keyword-focused)
- [ ] Internal links (to related tours/islands)
- [ ] Schema markup (Tour, LocalBusiness, FAQPage)
- [ ] Image alt text (descriptive, keyword-friendly)
- [ ] Mobile viewport tested

### GA4 Implementation
- [ ] GA4 tag installed on all pages (via next.js script)
- [ ] Goal tracking configured (WhatsApp clicks, form submissions, wetravel clicks)
- [ ] Page views tracked
- [ ] Scroll depth tracked (custom event)

## Deployment

### Vercel (Recommended for MVP)
```bash
npm i -g vercel
vercel
```

### Self-hosted (Future)
- Node.js server required
- Docker optional
- Deploy via GitHub Actions

## Roadmap

### Phase 1 (Weeks 1-6) - MVP Launch
- [x] Data structure + tours.json
- [ ] Next.js scaffold
- [ ] Header/Footer/Layout
- [ ] Homepage
- [ ] Tours listing page
- [ ] Individual tour pages (dynamic)
- [ ] About page
- [ ] Contact form + wetravel embed
- [ ] Mobile responsive
- [ ] GA4 setup
- [ ] Deploy to Vercel
- [ ] DNS config (galapagosbluetides.com → Vercel)

### Phase 2 (Weeks 7-12) - Content + SEO
- [ ] Blog launch
- [ ] Island guide pages
- [ ] Testimonial collection + integration
- [ ] Photography shoot (3-5 tours)
- [ ] Schema markup (Tour, LocalBusiness, FAQ)
- [ ] Google Business Profile
- [ ] Backlink strategy

### Phase 3 (Months 4-6) - Backend + OTA
- [ ] Evaluate Fareharbor vs Rezdy
- [ ] Google Calendar integration
- [ ] Payment processing (Stripe/PayPal)
- [ ] Admin dashboard (booking management)
- [ ] OTA distribution (GetYourGuide, Viator, Airbnb)

## Key Files

- **tours.json** - Single source of truth for all tour data
- **STRATEGY.md** - Content strategy, SEO roadmap, brand guidelines
- **next.config.js** - Next.js configuration (image optimization, etc)
- **tailwind.config.ts** - Design system (colors, spacing, typography)

## Contact & Collaboration

- **Project Lead:** Jorge Hernán Correa Seaman
- **Repository:** github.com/jorgehcorrea/bluetidesgalapagos
- **Issues:** GitHub Issues for bugs, feature requests
- **Deployment:** Vercel dashboard

## License

Private repo for Blue Tides Galápagos use only.

---

## Performance Targets (Lighthouse)

- Lighthouse Performance: ≥ 90
- Lighthouse SEO: ≥ 95
- Core Web Vitals: All green (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- Mobile-friendly: 100%

## Notes

- All images should be optimized (WebP, responsive sizes)
- Avoid animations on mobile (performance)
- WhatsApp links tracked separately from form submissions
- wetravel widget loads async (doesn't block page load)
- Consider A/B testing CTA button copy ("Book Now" vs "Reserve Tour")
