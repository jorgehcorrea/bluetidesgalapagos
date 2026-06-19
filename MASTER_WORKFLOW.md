# MASTER WORKFLOW: PROMPT A + PROMPT B INTEGRATION
## Blue Tides Galápagos Website - Complete Build Guide

```
================================================================================
OVERVIEW
================================================================================

This is a TWO-PHASE project using Claude Code:

PHASE A (Week 1): Web Scraper - Extract tour data + images from 3 competitors
PHASE B (Week 2-4): Next.js MVP - Build website consuming scraped data

Total timeline: 4 weeks from start to live deployment

================================================================================
PROJECT STRUCTURE
================================================================================

C:\xampp83\htdocs\galapagosbluetides\

├── PHASE_A_SCRAPER/              ← Output from Prompt A
│   ├── scraper-data/
│   │   ├── raw/                  # Backup HTML
│   │   ├── images/               # Downloaded & optimized images
│   │   │   ├── tours/
│   │   │   ├── islands/
│   │   │   └── guides/
│   │   ├── data/
│   │   │   ├── tours-complete.json      # SOURCE OF TRUTH
│   │   │   ├── relationships.json
│   │   │   ├── image-manifest.json
│   │   │   └── tours-by-*.json
│   │   └── reports/              # Quality reports
│   │
│   └── next-js-manifest.json     # Integration guide for Prompt B
│
└── PHASE_B_WEBSITE/              ← Output from Prompt B
    ├── public/
    │   ├── data/
    │   │   └── tours.json        # COPY of tours-complete.json
    │   └── images/               # COPIES from scraper-data/images/
    │       ├── tours/
    │       ├── islands/
    │       └── guides/
    ├── src/
    │   ├── app/                  # Pages
    │   ├── components/           # React components
    │   ├── lib/                  # Utilities
    │   ├── types/                # TypeScript types
    │   └── data/                 # Reference files from Prompt A
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.ts
    ├── next.config.js
    └── .gitignore

================================================================================
PHASE A EXECUTION (Week 1, ~1 week)
================================================================================

WHAT: Run Prompt A (PROMPT_A_PRODUCTION.md)
WHERE: C:\xampp83\htdocs\galapagosbluetides\
WHEN: Week 1

STEP 1: Open Claude Code
```
cd C:\xampp83\htdocs\galapagosbluetides
claude code .
```

STEP 2: Copy Prompt A
- Open PROMPT_A_PRODUCTION.md
- Copy entire prompt
- Paste into Claude Code
- It will start scraping automatically

STEP 3: Monitor Progress
Claude Code will report:
- Scraping Grupo Galápagos (20+ tours)
- Downloading images (150+ images)
- Optimizing images (WebP + responsive sizes)
- Extracting Ecoventura brand patterns
- Extracting Blue Tides messaging
- Creating JSON data files
- Generating quality reports

EXPECTED OUTPUT (after ~1 week):

scraper-data/
├── data/
│   ├── tours-complete.json          # 25+ tours with all metadata
│   ├── image-manifest.json          # Image locations + metadata
│   ├── relationships.json           # Related tours
│   ├── tours-by-island.json         # Indexed by island
│   ├── tours-by-activity.json       # Indexed by activity
│   └── tours-by-price.json          # Sorted by price
│
├── images/
│   ├── tours/
│   │   ├── bartolome-island/
│   │   │   ├── main-large.webp      # 1200px width
│   │   │   ├── main-medium.webp     # 800px width
│   │   │   ├── main-small.webp      # 400px width
│   │   │   ├── main.jpg             # JPG fallback
│   │   │   ├── secondary-1.webp
│   │   │   ├── secondary-2.webp
│   │   │   └── metadata.json        # Image data
│   │   ├── norte-seymour/
│   │   ├── isabela-island/
│   │   └── ... (one folder per tour, 25+ total)
│   ├── islands/
│   │   ├── santa-cruz.webp
│   │   ├── isabela.webp
│   │   ├── san-cristobal.webp
│   │   └── floreana.webp
│   └── guides/
│       └── ... (if available)
│
└── reports/
    ├── scrape-report.txt           # Summary
    ├── data-quality.json           # Validation results
    ├── image-report.json           # Image download status
    ├── coverage.json               # % of each site captured
    └── recommendations.txt         # For Prompt B

next-js-manifest.json               # Integration guide

VALIDATION CHECKLIST (after Prompt A):
- [ ] tours-complete.json has 25+ tours
- [ ] Each tour has: id, title, island, price, description, image
- [ ] Images folder has subdirectories for each tour
- [ ] All images optimized (< 500KB each)
- [ ] WebP + JPG fallback for each image
- [ ] Responsive sizes created (small/medium/large)
- [ ] All JSON files validate (no syntax errors)
- [ ] Quality score ≥ 90%
- [ ] Image coverage ≥ 95%

ESTIMATED TIME:
- Scraping: 2-3 days
- Image processing: 2-3 days
- Data enrichment: 1 day
- Quality assurance: 1 day
- Total: ~1 week

================================================================================
TRANSITION: PROMPT A → PROMPT B (1 day)
================================================================================

BEFORE running Prompt B, complete these tasks:

STEP 1: Copy Scraped Data to Next.js Folder
```
# Create Next.js public structure
mkdir -p public\data
mkdir -p public\images\tours
mkdir -p public\images\islands

# Copy main data file
Copy-Item -Path scraper-data\data\tours-complete.json -Destination public\data\tours.json

# Copy all images (recursive)
Copy-Item -Recurse -Path scraper-data\images\tours\* -Destination public\images\tours\
Copy-Item -Recurse -Path scraper-data\images\islands\* -Destination public\images\islands\
Copy-Item -Recurse -Path scraper-data\images\guides\* -Destination public\images\guides\
```

STEP 2: Copy Reference Data for Development
```
mkdir -p src\data

Copy-Item -Path scraper-data\data\image-manifest.json -Destination src\data\
Copy-Item -Path scraper-data\data\relationships.json -Destination src\data\
Copy-Item -Path scraper-data\data\tours-by-island.json -Destination src\data\
Copy-Item -Path scraper-data\data\tours-by-activity.json -Destination src\data\
```

STEP 3: Verify Data Structure
```powershell
# Check tours.json is valid
node -e "console.log(JSON.parse(require('fs').readFileSync('public/data/tours.json', 'utf8')).tours.length + ' tours found')"

# Should output: "25 tours found" or similar
```

STEP 4: Verify Images
```powershell
# List tour image directories
Get-ChildItem public\images\tours\ | Measure-Object | Select-Object -ExpandProperty Count
# Should output: 25+ (one per tour)

# Check file sizes
Get-ChildItem public\images\tours\*\* -File | Measure-Object -Property Length -Sum
# Should show total size < 100MB
```

STEP 5: Create Integration Checklist
```
✅ public/data/tours.json exists
✅ public/images/tours/ has subdirectories for each tour
✅ public/images/islands/ has 4 island images
✅ public/images/guides/ has guide photos (if available)
✅ All WebP images present with JPG fallbacks
✅ All responsive sizes present (small/medium/large)
✅ src/data/ has reference files
✅ JSON validates without errors
✅ All image file sizes < 500KB
```

Once all checks pass → Ready for Prompt B!

================================================================================
PHASE B EXECUTION (Week 2-4, ~3 weeks)
================================================================================

WHAT: Run Prompt B (PROMPT_B_PRODUCTION.md)
WHERE: C:\xampp83\htdocs\galapagosbluetides\bluetidesgalapagos\ (new Next.js project)
WHEN: Week 2-4 (after Prompt A complete)

STEP 1: Open Claude Code
```
cd C:\xampp83\htdocs\galapagosbluetides\bluetidesgalapagos
claude code .
```

STEP 2: Copy Prompt B
- Open PROMPT_B_PRODUCTION.md
- Copy entire prompt
- Paste into Claude Code
- It will start building automatically

STEP 3: Monitor Progress
Claude Code will report progress on:

WEEK 2-3:
- Creating Next.js project structure
- Installing dependencies
- Creating TypeScript types
- Building utility functions
- Building components (Header, Footer, Hero, TourCard, etc)
- Building pages (homepage, tours listing, individual tour pages)
- Implementing filters and sorting
- Adding responsive images
- Adding form validation

WEEK 3-4:
- Adding SEO metadata to all pages
- Implementing schema markup
- Creating sitemap + robots.txt
- Running Lighthouse tests
- Performance optimization
- Mobile testing
- Accessibility audit
- Cross-browser testing

WEEK 4:
- Production build
- Deploy to Vercel
- Configure domain (galapagosbluetides.com)
- Set up GA4 analytics
- Post-deployment verification

EXPECTED OUTPUT (after ~3 weeks):

src/
├── app/
│   ├── layout.tsx               # Root layout + Header/Footer
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global Tailwind styles
│   ├── tours/
│   │   ├── page.tsx             # Tours listing
│   │   └── [id]/
│   │       └── page.tsx         # Individual tour page (25+ generated)
│   ├── islands/
│   │   ├── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Hero.tsx
│   ├── tours/
│   │   ├── TourCard.tsx
│   │   ├── TourFilter.tsx
│   │   ├── TourGrid.tsx
│   │   ├── TourDetail.tsx
│   │   └── RelatedTours.tsx
│   ├── common/
│   │   ├── ResponsiveImage.tsx
│   │   ├── ActivityBar.tsx
│   │   ├── Testimonial.tsx
│   │   └── Button.tsx
│   └── forms/
│       ├── ContactForm.tsx
│       └── BookingCTA.tsx
│
├── lib/
│   ├── tours.ts                 # Data loading functions
│   ├── seo.ts                   # Metadata generators
│   ├── image-utils.ts           # Image path resolution
│   ├── relationships.ts         # Related tours logic
│   └── constants.ts             # Site constants
│
├── types/
│   ├── tour.ts
│   ├── island.ts
│   └── common.ts
│
└── data/
    ├── image-manifest.json      # From Prompt A
    ├── relationships.json       # From Prompt A
    └── ...

public/
├── data/
│   └── tours.json               # From Prompt A
├── images/
│   ├── tours/                   # From Prompt A
│   ├── islands/                 # From Prompt A
│   └── guides/                  # From Prompt A
└── robots.txt                   # Generated

VALIDATION CHECKLIST (after Prompt B):

Code Quality:
- [ ] TypeScript strict mode, no errors
- [ ] ESLint passes, no warnings
- [ ] All components render without errors
- [ ] All pages load correctly
- [ ] All internal links work
- [ ] All images load correctly

Performance (Lighthouse):
- [ ] Performance ≥ 90
- [ ] SEO ≥ 95
- [ ] Accessibility ≥ 95
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1

Content:
- [ ] All 25+ tours displaying on /tours page
- [ ] Each tour has individual page (/tours/[id])
- [ ] All tour images loading correctly
- [ ] All tour metadata present
- [ ] Filters working (by island, activity, difficulty, price)
- [ ] Related tours showing

Mobile:
- [ ] Responsive on 320px - 2560px
- [ ] Touch interactions work
- [ ] Forms mobile-friendly
- [ ] No horizontal scroll
- [ ] Images scale correctly

SEO:
- [ ] Meta titles on all pages
- [ ] Meta descriptions on all pages
- [ ] H1 tags present
- [ ] Schema markup (LocalBusiness + Tours)
- [ ] Sitemap generated
- [ ] robots.txt created
- [ ] Canonical URLs set

Deployment:
- [ ] Live on galapagosbluetides.com
- [ ] HTTPS enabled
- [ ] GA4 tracking active
- [ ] All pages indexed in Google

ESTIMATED TIME:
- Project setup: 1 day
- Components: 3-4 days
- Pages: 3-4 days
- SEO & optimization: 2-3 days
- Testing & deployment: 2-3 days
- Total: ~3 weeks

================================================================================
DATA FLOW DIAGRAM
================================================================================

PHASE A (Web Scraper)
┌─────────────────────────────────┐
│  Grupo Galápagos                │
│  Ecoventura                     │
│  Blue Tides                     │
└──────────────┬──────────────────┘
               │ (scrape)
               ↓
        ┌──────────────┐
        │   Claude     │
        │   Code       │
        │   (Prompt A) │
        └──────────────┘
               │ (download + optimize)
               ↓
    ┌──────────────────────┐
    │  scraper-data/       │
    │  ├── data/           │
    │  │   └── tours-complete.json
    │  └── images/         │
    │      └── tours/      │
    │          ├── tour-1/ │
    │          ├── tour-2/ │
    │          └── ...     │
    └──────────────────────┘
               │ (copy)
               ↓
    ┌──────────────────────┐
    │  public/data/tours.json
    │  public/images/tours/
    └──────────────────────┘

PHASE B (Next.js Website)
┌──────────────────────┐
│  public/data/tours.json
│  public/images/tours/
└──────────┬───────────┘
           │ (load)
           ↓
     ┌──────────────┐
     │   src/lib/   │
     │   tours.ts   │
     │              │
     │ getTours()   │
     │ getTourById()│
     │ getRelated() │
     └──────────────┘
           │ (consume)
           ↓
     ┌────────────────┐
     │  React         │
     │  Components    │
     │ (TourCard,     │
     │  TourDetail)   │
     └────────────────┘
           │ (render)
           ↓
     ┌────────────────┐
     │   Pages        │
     │  /tours        │
     │  /tours/[id]   │
     │  /about        │
     │  /contact      │
     └────────────────┘
           │ (deploy)
           ↓
    ┌─────────────────────────┐
    │ galapagosbluetides.com  │
    │ (Live on Vercel)        │
    └─────────────────────────┘

================================================================================
WEEKLY CHECKLIST
================================================================================

WEEK 1 (Prompt A - Scraper):
- [ ] Set up Prompt A in Claude Code
- [ ] Scraping started (Grupo, Ecoventura, Blue Tides)
- [ ] Images downloading + optimizing
- [ ] JSON files generated daily
- [ ] Quality reports created
- [ ] End of week: Scraper complete, all data + images in scraper-data/

WEEK 2 (Prompt B - Setup + Early Components):
- [ ] Verify Prompt A output structure
- [ ] Copy data to public/data/ and public/images/
- [ ] Set up Prompt B in Claude Code
- [ ] Next.js project created
- [ ] Dependencies installed
- [ ] TypeScript types created
- [ ] Utility functions (tours.ts, seo.ts) created
- [ ] Layout component created (Header, Footer)
- [ ] Homepage started

WEEK 3 (Prompt B - Pages + Components):
- [ ] Homepage complete
- [ ] Tours listing page with filters complete
- [ ] Dynamic tour pages generating correctly (25+)
- [ ] TourDetail component complete
- [ ] About page complete
- [ ] Contact form complete
- [ ] All components styled with Tailwind
- [ ] Mobile responsive tested

WEEK 4 (Prompt B - SEO + Testing + Deployment):
- [ ] SEO metadata on all pages
- [ ] Schema markup implemented
- [ ] Sitemap + robots.txt created
- [ ] Lighthouse testing (target ≥90)
- [ ] Mobile testing (all devices)
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Production build successful
- [ ] Deployed to Vercel
- [ ] Domain configured (galapagosbluetides.com)
- [ ] GA4 set up + tracking
- [ ] Post-launch verification

================================================================================
TROUBLESHOOTING GUIDE
================================================================================

If Prompt A fails:
- Check internet connection
- Verify target sites are accessible
- Check rate limiting isn't blocking scraper
- Review errors.log file
- Retry specific failed tours
- Contact support if persistent

If Prompt B fails:
- Verify Prompt A output exists
- Verify JSON is valid (use JSON validator)
- Check all image paths exist
- Verify Node.js version ≥ 18
- Clear node_modules and reinstall
- Check disk space (need ~2GB)
- Review TypeScript errors carefully

If images don't load:
- Verify files exist in public/images/tours/
- Check browser DevTools (missing files = 404)
- Verify path format in tours.json matches actual files
- Check ResponsiveImage component srcset generation
- Try WebP + JPG fallback both present
- Test on different browsers

If Lighthouse scores low:
- Check image sizes (should be < 100KB)
- Enable Gzip compression
- Minify CSS/JS
- Remove unused dependencies
- Optimize Core Web Vitals

If deployment fails:
- Check vercel.json configuration
- Verify environment variables set
- Check build logs for errors
- Ensure .gitignore not excluding necessary files
- Try local build first (npm run build)

================================================================================
SUCCESS CRITERIA - FULL PROJECT
================================================================================

✅ PROMPT A COMPLETE:
- 25+ tours extracted
- 150+ images downloaded + optimized
- All data validated (quality ≥ 90%)
- tours-complete.json created
- All reference files generated
- Zero missing critical data

✅ PROMPT B COMPLETE:
- Next.js app builds without errors
- All 25+ tour pages generated (/tours/[id])
- Lighthouse: ≥90 Performance, ≥95 SEO
- Mobile responsive (320px - 2560px)
- All images loading correctly
- All forms functional
- GA4 tracking active

✅ DEPLOYMENT COMPLETE:
- Live on galapagosbluetides.com
- HTTPS enabled
- Domain configured correctly
- DNS propagated
- Pages indexed in Google (within 24-48h)
- Monitoring active (Vercel analytics)

✅ COMPETITIVE ADVANTAGE:
- 25+ individual tour pages (vs Grupo's 25 pages) = more ranking potential
- Professional photography (vs Blue Tides stock photos)
- Authentic brand voice (vs Grupo's generic)
- Modern design (vs Blue Tides' dated site)
- Mobile-first (most Galápagos searches on mobile)
- Fast performance (Vercel CDN + optimized images)

================================================================================
NEXT PHASES (After MVP Launch)
================================================================================

PHASE C (Month 2): Blog + Content
- Blog setup
- 20+ blog posts (wildlife guides, packing tips, best time to visit)
- SEO optimization for blog keywords
- Internal linking strategy

PHASE D (Month 3): Advanced Booking
- Fareharbor or Rezdy integration
- Real-time availability
- Payment processing (Stripe/PayPal)
- Google Calendar sync
- Booking confirmation emails

PHASE E (Month 4): Analytics + Optimization
- Heatmap tracking (Hotjar)
- Session recording
- A/B testing (CTA copy, images, layout)
- Conversion rate optimization
- Lead scoring

PHASE F (Month 5-6): OTA Distribution
- GetYourGuide listing
- Viator listing
- Airbnb Experiences
- Automated inventory sync
- Multi-channel booking management

EXPECTED RESULTS (6 months):
- 400 → 1.5K-2K monthly visitors (3-5x growth)
- 1-2% → 3-5% conversion rate
- 20-30% of visitors from organic search (Google)
- 50% from OTA distribution (GetYourGuide, Viator)
- 10-15% from direct (galapagosbluetides.com)
- 5-10% from social (Instagram, Facebook, TikTok)

================================================================================
READY TO BUILD?
================================================================================

You have:
✅ Production-ready Prompt A (scraper)
✅ Production-ready Prompt B (website)
✅ Complete integration plan
✅ 4-week timeline
✅ Success criteria
✅ Troubleshooting guide

NEXT STEP:
1. Open Claude Code
2. Run Prompt A (web scraper)
3. Wait ~1 week for scraper complete
4. Run Prompt B (website build)
5. Wait ~3 weeks for website complete
6. Deploy to Vercel
7. Monitor performance
8. Plan Phase C (blog) while phases A+B run

Timeline: 4 weeks to MVP launch
Timeline: 6 months to 5-10x growth (if content + OTA added)

LET'S BUILD! 🚀
```
