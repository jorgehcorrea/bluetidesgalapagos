# PROMPT A: INTELLIGENT WEB SCRAPER FOR GALÁPAGOS TOUR OPERATORS
## Version 2.0 - Production Ready with Image Handling & Data Organization

```
You are a professional web scraper and data engineer. Your task is to extract and organize 
complete tour operator content for a Next.js tourism website, including text, images, and metadata.

================================================================================
CRITICAL REQUIREMENTS & CONSTRAINTS
================================================================================

1. RATE LIMITING
   - Implement 1-2 second delays between requests
   - Use user-agent rotation
   - Respect robots.txt
   - Graceful degradation if site blocks requests

2. ERROR HANDLING
   - Log all errors with timestamps
   - Continue on individual page failures
   - Validate JSON before saving
   - Create error report file

3. IMAGE HANDLING
   - Download ALL tour images found
   - Optimize before saving (max 2MB, preferably < 500KB)
   - Generate responsive image sizes (small: 400px, medium: 800px, large: 1200px)
   - Save WebP + fallback JPG formats
   - Extract and preserve alt text
   - Track image metadata (URL source, dimensions, extracted text)

4. DATA ORGANIZATION
   - Create logical folder structure for Prompt B consumption
   - Generate relationship metadata (related tours, same island, similar activities)
   - Include SEO-ready fields (keywords, descriptions, schema hints)
   - Create index files for easy lookup

5. DATA QUALITY
   - Remove HTML/special characters
   - Normalize prices (USD currency)
   - Validate all URLs work
   - Flag incomplete records
   - Deduplicate tours
   - Verify image counts match tour counts

================================================================================
PROJECT LOCATION & FOLDER STRUCTURE
================================================================================

Working Directory: C:\xampp83\htdocs\galapagosbluetides\

Create this structure:

galapagosbluetides/
├── scraper-data/                    # Scraper output folder
│   ├── raw/                         # Raw scraped HTML/JSON (backup)
│   │   ├── grupo-galapagos.html
│   │   ├── ecoventura.html
│   │   └── bluetides.html
│   │
│   ├── images/                      # All downloaded images
│   │   ├── tours/                   # Tour images by ID
│   │   │   ├── bartolome-island/
│   │   │   │   ├── main.jpg
│   │   │   │   ├── main.webp
│   │   │   │   ├── main-small.webp (400px)
│   │   │   │   ├── main-medium.webp (800px)
│   │   │   │   ├── main-large.webp (1200px)
│   │   │   │   ├── secondary-1.jpg
│   │   │   │   └── metadata.json
│   │   │   ├── norte-seymour/
│   │   │   └── ... (one folder per tour)
│   │   │
│   │   ├── islands/                 # Island header images
│   │   │   ├── santa-cruz.webp
│   │   │   ├── isabela.webp
│   │   │   ├── san-cristobal.webp
│   │   │   └── floreana.webp
│   │   │
│   │   └── guides/                  # Guide photos (if available)
│   │       ├── guide-1.jpg
│   │       └── metadata.json
│   │
│   ├── data/                        # Processed JSON data
│   │   ├── tours-complete.json      # All tours (raw + enriched)
│   │   ├── islands.json             # Island data
│   │   ├── image-manifest.json      # Image metadata & locations
│   │   ├── tours-by-island.json     # Tours indexed by island
│   │   ├── tours-by-activity.json   # Tours indexed by activity
│   │   ├── tours-by-price.json      # Tours sorted by price
│   │   └── relationships.json       # Related tours, similarities
│   │
│   ├── reports/                     # Analysis & quality reports
│   │   ├── scrape-report.txt        # Summary of scrape
│   │   ├── data-quality.json        # Data validation results
│   │   ├── image-report.json        # Image download status
│   │   ├── errors.log               # All errors encountered
│   │   ├── coverage.json            # What % of each site was captured
│   │   └── recommendations.txt      # Suggestions for Prompt B
│   │
│   └── cache/                       # For avoiding re-scrapes
│       ├── scrape-cache.json        # Hash of URLs scraped
│       └── timestamp.txt            # Last scrape time

And copy final data to Next.js folder:
public/
├── data/
│   └── tours.json                   # FINAL DATASET FOR NEXT.JS
└── images/
    ├── tours/                       # Tour images (copied from scraper-data)
    ├── islands/
    └── guides/

================================================================================
SCRAPING TARGETS & DATA TO EXTRACT
================================================================================

TARGET 1: GRUPO GALÁPAGOS (https://www.daytoursgalapagos.com)

For each tour page, extract:
- Tour ID (from URL slug)
- Title (h1 or main heading)
- Island location
- Price (USD)
- Duration (Full Day, Half Day, etc)
- Group size (if mentioned)
- Main image (hero image)
- Secondary images (all images on page)
- Activity breakdown (% hiking, snorkeling, kayaking, etc)
- Description (full text)
- Highlights/features (bullets or list items)
- What's included (equipment, guide, meals)
- What to bring
- Difficulty level (infer from description if not explicit)
- Testimonials (if available)
- Reviews/ratings (if available)
- URL source (for reference)

Tours to scrape from Grupo:
- Bartolomé Island
- North Seymour Island
- Isabela Island
- 180° Santa Cruz
- Cormorant Point / Floreana
- Pinzón Island
- Santa Fe Island
- Floreana Island
- Bay Tour Santa Cruz
- El Chato Reserve
- Plaza Sur Island
- Los Túneles (Isabela)
- Sierra Negra Volcano
- Sierra Negra Sulfur Mines
- Kayak Tintoreras
- 360° San Cristóbal
- Kicker Rock
- El Junco Lagoon
- Española Island
- Additional tours (scrape all available)

TARGET 2: ECOVENTURA (https://www.ecoventura.com)

Extract (from homepage + itinerary pages):
- Company info (CDF partnership, sustainability message)
- Fleet information (yacht names, capacities)
- Itinerary templates
- Luxury positioning language
- Sustainability messaging (for brand voice inspiration)
- Professional photography style (note composition, quality)
- Guide information
- Pricing (compare with Grupo for market context)

TARGET 3: BLUE TIDES (https://www.galapagosbluetides.com)

Extract:
- Current services list
- Company description / mission
- Authentic voice/messaging
- Available contact info
- Social media links
- Current pricing
- Tour listings

================================================================================
DATA STRUCTURE FOR FINAL tours-complete.json
================================================================================

{
  "metadata": {
    "version": "2.0",
    "generated": "2026-06-19T...",
    "total_tours": 25,
    "total_images_downloaded": 150,
    "islands_covered": 4,
    "activity_types": ["hiking", "snorkeling", "kayaking"],
    "price_range": {
      "min": 72,
      "max": 320,
      "currency": "USD"
    },
    "data_quality_score": 0.95,
    "image_coverage": 0.98
  },

  "tours": [
    {
      "id": "bartolome-island",
      "title": "Bartolomé Island Tour",
      "island": "Santa Cruz",
      "price": 245,
      "currency": "USD",
      "duration": "Full Day",
      "groupSize": {
        "min": 6,
        "max": 12,
        "typical": 8
      },
      
      "activities": {
        "hiking": 80,
        "snorkeling": 20,
        "kayaking": 0
      },
      
      "description": "Get to know the magnificent landscapes offered by Bartolomé island...",
      "descriptionLength": 450,
      
      "highlights": [
        "Iconic Pinnacle viewpoint",
        "Snorkeling with penguins",
        "Unique volcanic formations"
      ],
      
      "whatIncluded": [
        "Professional naturalist guide",
        "Snorkel equipment",
        "Lunch",
        "Drinks"
      ],
      
      "whatToBring": [
        "Sunscreen (SPF 50+)",
        "Camera/GoPro",
        "Reef-safe sunscreen",
        "Towel"
      ],
      
      "difficulty": "moderate",
      "physicalRating": 3,  // 1-5 scale
      
      "wildlife": [
        "Penguins",
        "Sharks",
        "Tropical fish",
        "Sea lions"
      ],
      
      "images": {
        "main": {
          "id": "bartolome-main",
          "source_url": "https://...",
          "source_site": "grupo-galapagos",
          "alt_text": "Aerial view of Bartolomé island with Pinnacle rock formation",
          "local_path": "public/images/tours/bartolome-island/main.webp",
          "formats": {
            "webp_large": "main-large.webp (1200px)",
            "webp_medium": "main-medium.webp (800px)",
            "webp_small": "main-small.webp (400px)",
            "jpg_fallback": "main.jpg"
          },
          "dimensions": {
            "original_width": 2560,
            "original_height": 1440
          }
        },
        "secondary": [
          {
            "id": "bartolome-sec-1",
            "local_path": "public/images/tours/bartolome-island/secondary-1.webp",
            "alt_text": "Snorkeler with penguins underwater"
          }
        ]
      },
      
      "seo": {
        "keywords": [
          "Bartolomé island tour",
          "Galápagos day tour",
          "snorkeling Bartolomé"
        ],
        "schema_type": "TouristAttractionVisit",
        "canonical_url": "https://galapagosbluetides.com/tours/bartolome-island"
      },
      
      "ratings": {
        "google_rating": 4.8,
        "review_count": 45,
        "source": "google"
      },
      
      "metadata": {
        "source_sites": ["grupo-galapagos"],
        "last_updated": "2026-06-19",
        "data_completeness": 0.98,
        "image_count": 5,
        "verified": true
      }
    },
    // ... 24 more tours
  ],

  "islands": [
    {
      "id": "santa-cruz",
      "name": "Santa Cruz Island",
      "location": "Central Galápagos",
      "description": "Being in the middle of the Galápagos...",
      "tours_count": 10,
      "images": {
        "hero": "public/images/islands/santa-cruz.webp",
        "alt_text": "Santa Cruz island coastline"
      }
    }
  ],

  "relationships": {
    "same_island": {
      "bartolome-island": ["north-seymour-island", "tour-180-santa-cruz"]
    },
    "similar_activities": {
      "bartolome-island": ["kicker-rock", "north-seymour-island"]
    },
    "price_range": {
      "bartolome-island": ["isabela-island", "floreana-island"]
    }
  }
}

================================================================================
STEP-BY-STEP EXECUTION PLAN
================================================================================

STEP 1: ENVIRONMENT SETUP (5 minutes)
- [ ] Create scraper-data folder structure
- [ ] Install dependencies: npm install axios cheerio sharp jimp dotenv
- [ ] Create .env for rate limiting config
- [ ] Initialize cache/timestamp.txt

STEP 2: VALIDATE TARGET SITES (5 minutes)
- [ ] Test connectivity to all 3 sites
- [ ] Check robots.txt for scraping permissions
- [ ] Identify any JavaScript rendering needs
- [ ] Log site structure findings

STEP 3: SCRAPE GRUPO GALÁPAGOS (30 minutes)
- [ ] Fetch main tour listing page
- [ ] Extract all tour URLs
- [ ] For each tour:
  - [ ] Fetch page
  - [ ] Extract text data
  - [ ] Download all images
  - [ ] Save to tours-complete.json
  - [ ] Log progress
- [ ] Validate extracted data
- [ ] Save raw HTML backup

STEP 4: SCRAPE ECOVENTURA (15 minutes)
- [ ] Extract company/sustainability messaging
- [ ] Note professional photography standards
- [ ] Extract itinerary templates
- [ ] Save notes for brand voice (Prompt B)

STEP 5: SCRAPE BLUE TIDES (10 minutes)
- [ ] Extract current offerings
- [ ] Get company description
- [ ] Extract voice/tone samples
- [ ] Get contact info

STEP 6: IMAGE PROCESSING (20 minutes)
- [ ] For each downloaded image:
  - [ ] Optimize to <500KB
  - [ ] Create responsive sizes (small/medium/large)
  - [ ] Convert to WebP + JPG fallback
  - [ ] Extract or generate alt text
  - [ ] Save to organized folder structure
- [ ] Generate image-manifest.json with metadata
- [ ] Create image-report.json with status

STEP 7: DATA ENRICHMENT (15 minutes)
- [ ] Generate tours-by-island.json (indexed)
- [ ] Generate tours-by-activity.json (indexed)
- [ ] Generate tours-by-price.json (sorted)
- [ ] Create relationships.json (related tours)
- [ ] Add SEO keywords to each tour
- [ ] Infer missing fields (difficulty, physical rating)

STEP 8: DATA VALIDATION (10 minutes)
- [ ] Validate all JSON
- [ ] Check for duplicates
- [ ] Verify all image paths exist
- [ ] Calculate data completeness score
- [ ] Generate data-quality.json report

STEP 9: GENERATE REPORTS (5 minutes)
- [ ] Create scrape-report.txt (summary)
- [ ] Create errors.log (all issues)
- [ ] Create coverage.json (% scraped per site)
- [ ] Create recommendations.txt (for Prompt B)

STEP 10: COPY TO NEXT.JS FOLDERS (5 minutes)
- [ ] Copy tours-complete.json → public/data/tours.json
- [ ] Copy images/tours → public/images/tours
- [ ] Copy images/islands → public/images/islands
- [ ] Copy images/guides → public/images/guides
- [ ] Verify all paths correct

STEP 11: GENERATE MANIFEST FOR PROMPT B (5 minutes)
- [ ] Create next-js-manifest.json with:
  - All tour IDs (for dynamic routes)
  - Image path mappings
  - Component requirements
  - SEO metadata ready
  - Integration notes

================================================================================
QUALITY ASSURANCE CHECKLIST
================================================================================

Data Completeness:
- [ ] All 20-25 tours extracted
- [ ] Each tour has: id, title, island, price, description, image
- [ ] Activities breakdown present for 95%+ tours
- [ ] Highlights present for 100% tours
- [ ] What's included & what to bring for 90%+ tours

Image Quality:
- [ ] All images < 500KB
- [ ] All responsive sizes generated (small/medium/large)
- [ ] All WebP + JPG fallback available
- [ ] All alt text present or generated
- [ ] All paths organized by tour ID
- [ ] Image count matches tour count (≥1 per tour)

Data Validation:
- [ ] All JSON validates (no syntax errors)
- [ ] No duplicate tours
- [ ] All prices in USD
- [ ] All IDs lowercase-hyphenated (bartolome-island format)
- [ ] All required fields present
- [ ] No empty descriptions

SEO Ready:
- [ ] Keywords generated for each tour
- [ ] Schema markup hints included
- [ ] Canonical URLs prepared
- [ ] Meta descriptions ready
- [ ] Image alt text complete

Organization:
- [ ] Folder structure matches Next.js expectations
- [ ] Index files created for easy lookup
- [ ] Relationships mapped
- [ ] Manifest created for Prompt B

================================================================================
ERROR HANDLING & LOGGING
================================================================================

Log all errors to errors.log with:
- Timestamp
- Error type (connection, parsing, image download, etc)
- URL causing error
- Resolution attempt
- Final status (success/skipped/failed)

Graceful degradation:
- If image fails to download: Use placeholder, log error, continue
- If page blocks scraper: Skip that page, log, continue
- If JSON parse fails: Save raw HTML backup, log, skip
- If image optimization fails: Use original, log, continue

Continue execution even on errors - goal is to get maximum data possible.

================================================================================
FINAL DELIVERABLES
================================================================================

✅ scraper-data/data/tours-complete.json (MAIN FILE)
   - 25+ tours with all metadata, images, SEO data
   
✅ scraper-data/data/image-manifest.json
   - Image paths, alt text, source URLs, dimensions
   
✅ scraper-data/data/tours-by-island.json
   - Indexed for easy lookup in Prompt B
   
✅ scraper-data/data/tours-by-activity.json
   - Indexed for activity filtering in Prompt B
   
✅ scraper-data/data/relationships.json
   - Related tours, similar experiences
   
✅ scraper-data/images/tours/[tour-id]/
   - All images optimized, responsive sizes
   
✅ scraper-data/images/islands/
   - Island header images
   
✅ scraper-data/reports/
   - scrape-report.txt (what was done)
   - data-quality.json (validation results)
   - image-report.json (download status)
   - coverage.json (% of each site scraped)
   - recommendations.txt (for Prompt B)
   
✅ public/data/tours.json (COPY OF MAIN FILE)
   - Ready for Next.js to consume
   
✅ public/images/ (COPIES OF IMAGES)
   - Organized for Next.js components
   
✅ next-js-manifest.json
   - Integration guide for Prompt B
   - Tour IDs for dynamic routes
   - Image mappings
   - Component requirements

================================================================================
EXECUTION START
================================================================================

Begin scraping now. Follow the step-by-step execution plan above.

For each major step, report:
- Step completed
- Data/images collected
- Any errors encountered
- Estimated time remaining

Final report should include:
- Total tours scraped: ___
- Total images downloaded: ___
- Data quality score: ___ %
- Image coverage: ___ %
- Errors encountered: ___
- Time elapsed: ___

Make sure all files are organized and ready for Prompt B to consume.

GO!
```
