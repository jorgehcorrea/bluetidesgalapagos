const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'scraper-data', 'data', 'tours-complete.json');
const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

const divingTours = [
  {
    id: "diving-gordon-rocks",
    title: "Diving Tour — Gordon Rocks",
    island: "Santa Cruz",
    destination: "Gordon Rocks",
    price: 285,
    currency: "USD",
    duration: "Full Day",
    durationHours: "6-7",
    departureTime: "7:00 AM",
    departurePoint: "Puerto Ayora, Santa Cruz Island",
    groupSize: { min: 4, max: 12, typical: 8 },
    activities: { hiking: 0, snorkeling: 0, kayaking: 0, diving: 100 },
    description: "Dive at Gordon Rocks, an eroded crater and one of the favorite sites for experienced divers in the Galápagos. Encounter schools of hammerhead sharks, whitetip reef sharks, sea turtles, and rays in dramatic underwater landscapes.",
    descriptionLength: 230,
    highlights: [
      "Eroded volcanic crater dive site",
      "Schools of hammerhead sharks",
      "Whitetip reef shark encounters",
      "Sea turtles and ray sightings",
      "Dramatic underwater volcanic landscape"
    ],
    whatIncluded: ["Dive equipment", "Certified dive guide", "2 tank dives", "Lunch and snacks"],
    whatNotIncluded: ["Soft drinks", "Tips", "Dive certification course"],
    whatToBring: ["Dive certification card", "Logbook", "Camera", "Towel"],
    difficulty: "hard",
    physicalRating: 4,
    wildlife: ["Hammerhead sharks", "Whitetip reef sharks", "Sea turtles", "Rays", "Tropical fish"],
    images: {
      main: {
        id: "gordon-rocks-main",
        source_url: "https://www.galapagosdivingdaytrips.com/imagenes/school-of-hammerhead-sharks-4.webp",
        source_site: "galapagos-diving",
        alt_text: "School of hammerhead sharks at Gordon Rocks dive site",
        local_path: "public/images/tours/diving-gordon-rocks/main.webp",
        formats: { webp_large: "main-large.webp (1200px)", webp_medium: "main-medium.webp (800px)", webp_small: "main-small.webp (400px)", jpg_fallback: "main.jpg" }
      },
      secondary: []
    },
    seo: {
      keywords: ["Gordon Rocks diving", "Galápagos scuba diving", "hammerhead sharks diving", "Galápagos dive tour"],
      schema_type: "TouristAttractionVisit",
      canonical_url: "https://galapagosbluetides.com/tours/diving-gordon-rocks",
      meta_description: "Dive at Gordon Rocks, the top dive site in the Galápagos. Encounter hammerhead sharks, reef sharks, and sea turtles. $285."
    },
    metadata: { source_sites: ["galapagos-diving"], source_url: "https://www.galapagosdivingdaytrips.com/dive-sites-from-santa-cruz", last_updated: "2026-06-18", data_completeness: 0.85, image_count: 1, verified: true }
  },
  {
    id: "diving-beginners",
    title: "Diving Tour for Beginners",
    island: "Santa Cruz",
    destination: "Santa Cruz coastal dive sites",
    price: 295,
    currency: "USD",
    duration: "Full Day",
    durationHours: "5-6",
    departureTime: "8:00 AM",
    departurePoint: "Puerto Ayora, Santa Cruz Island",
    groupSize: { min: 2, max: 8, typical: 4 },
    activities: { hiking: 0, snorkeling: 0, kayaking: 0, diving: 100 },
    description: "Dive for the first time and enjoy what the Galápagos Islands have in their crystal clear waters. No certification needed — professional instruction included. See colorful fish, sharks, manta rays, and sea turtles on a guided intro dive.",
    descriptionLength: 220,
    highlights: [
      "No dive certification required",
      "Professional instruction included",
      "Crystal-clear Galápagos waters",
      "Colorful reef fish and marine life",
      "Safe, guided experience for first-timers"
    ],
    whatIncluded: ["Full dive instruction", "Dive equipment", "Certified instructor", "Lunch and snacks"],
    whatNotIncluded: ["Soft drinks", "Tips", "Underwater photos"],
    whatToBring: ["Swimsuit", "Towel", "Camera", "Sunscreen"],
    difficulty: "easy",
    physicalRating: 2,
    wildlife: ["Colorful reef fish", "Sharks", "Manta rays", "Sea turtles"],
    images: {
      main: {
        id: "diving-beginners-main",
        source_url: "https://www.galapagosdivingdaytrips.com/imagenes/diving-for-beginners-4.webp",
        source_site: "galapagos-diving",
        alt_text: "Beginner diver exploring Galápagos underwater world",
        local_path: "public/images/tours/diving-beginners/main.webp",
        formats: { webp_large: "main-large.webp (1200px)", webp_medium: "main-medium.webp (800px)", webp_small: "main-small.webp (400px)", jpg_fallback: "main.jpg" }
      },
      secondary: []
    },
    seo: {
      keywords: ["beginner diving Galápagos", "first time scuba Galápagos", "intro dive Galápagos", "learn to dive"],
      schema_type: "TouristAttractionVisit",
      canonical_url: "https://galapagosbluetides.com/tours/diving-beginners",
      meta_description: "Try scuba diving in the Galápagos — no certification needed! Professional instruction included. See sharks, rays, and turtles. $295."
    },
    metadata: { source_sites: ["galapagos-diving"], source_url: "https://www.galapagosdivingdaytrips.com/dive-sites-from-santa-cruz", last_updated: "2026-06-18", data_completeness: 0.82, image_count: 1, verified: true }
  },
  {
    id: "diving-north-seymour",
    title: "Diving Tour — North Seymour Channel",
    island: "Santa Cruz",
    destination: "North Seymour Channel",
    price: 285,
    currency: "USD",
    duration: "Full Day",
    durationHours: "6-7",
    departureTime: "7:00 AM",
    departurePoint: "Puerto Ayora, Santa Cruz Island",
    groupSize: { min: 4, max: 12, typical: 8 },
    activities: { hiking: 0, snorkeling: 0, kayaking: 0, diving: 100 },
    description: "Dive in the North Seymour Channel with gradual steps reaching the reef and its sandy bottom. Encounter whitetip sharks, sea turtles, hammerhead sharks, and rays. Often combined with Mosquera Islet or Daphne Island.",
    descriptionLength: 210,
    highlights: [
      "Channel dive with reef and sandy bottom",
      "Whitetip sharks on the reef",
      "Hammerhead shark sightings",
      "Often combined with Mosquera Islet",
      "Garden eels and eagle rays"
    ],
    whatIncluded: ["Dive equipment", "Certified dive guide", "2 tank dives", "Lunch and snacks"],
    whatNotIncluded: ["Soft drinks", "Tips"],
    whatToBring: ["Dive certification card", "Logbook", "Camera", "Towel"],
    difficulty: "moderate",
    physicalRating: 3,
    wildlife: ["Whitetip sharks", "Hammerhead sharks", "Sea turtles", "Eagle rays", "Golden cownose rays", "Garden eels", "Octopuses"],
    images: {
      main: {
        id: "diving-seymour-main",
        source_url: "https://www.galapagosdivingdaytrips.com/imagenes/whitetip-shark-4.webp",
        source_site: "galapagos-diving",
        alt_text: "Whitetip reef shark at North Seymour dive site",
        local_path: "public/images/tours/diving-north-seymour/main.webp",
        formats: { webp_large: "main-large.webp (1200px)", webp_medium: "main-medium.webp (800px)", webp_small: "main-small.webp (400px)", jpg_fallback: "main.jpg" }
      },
      secondary: []
    },
    seo: {
      keywords: ["North Seymour diving", "Galápagos channel dive", "whitetip shark dive", "Mosquera Islet diving"],
      schema_type: "TouristAttractionVisit",
      canonical_url: "https://galapagosbluetides.com/tours/diving-north-seymour",
      meta_description: "Dive the North Seymour Channel. See whitetip sharks, hammerheads, eagle rays, and sea turtles. $285."
    },
    metadata: { source_sites: ["galapagos-diving"], source_url: "https://www.galapagosdivingdaytrips.com/dive-sites-from-santa-cruz", last_updated: "2026-06-18", data_completeness: 0.83, image_count: 1, verified: true }
  },
  {
    id: "diving-kicker-rock",
    title: "Diving Tour — Kicker Rock",
    island: "San Cristóbal",
    destination: "Kicker Rock (León Dormido)",
    price: 285,
    currency: "USD",
    duration: "Full Day",
    durationHours: "6-7",
    departureTime: "7:30 AM",
    departurePoint: "Puerto Baquerizo Moreno, San Cristóbal Island",
    groupSize: { min: 4, max: 12, typical: 8 },
    activities: { hiking: 0, snorkeling: 0, kayaking: 0, diving: 100 },
    description: "Scuba dive at Kicker Rock (León Dormido), the iconic 144m volcanic tuff formation rising from the ocean. Dive between the two rock formations encountering hammerhead sharks, sea lions, sea turtles, and schools of tropical fish.",
    descriptionLength: 230,
    highlights: [
      "Dive at the iconic Kicker Rock formation",
      "Hammerhead shark encounters",
      "Dive between two massive rock walls",
      "Sea lion underwater encounters",
      "144m tall volcanic tuff formation"
    ],
    whatIncluded: ["Dive equipment", "Certified dive guide", "2 tank dives", "Lunch and snacks"],
    whatNotIncluded: ["Soft drinks", "Tips"],
    whatToBring: ["Dive certification card", "Logbook", "Camera", "Towel"],
    difficulty: "moderate",
    physicalRating: 3,
    wildlife: ["Hammerhead sharks", "Sea lions", "Sea turtles", "Galápagos sharks", "Tropical fish", "Rays"],
    images: {
      main: {
        id: "diving-kicker-main",
        source_url: "https://www.galapagosdivingdaytrips.com/imagenes/leon-dormido-4.webp",
        source_site: "galapagos-diving",
        alt_text: "Kicker Rock dive site from the water",
        local_path: "public/images/tours/diving-kicker-rock/main.webp",
        formats: { webp_large: "main-large.webp (1200px)", webp_medium: "main-medium.webp (800px)", webp_small: "main-small.webp (400px)", jpg_fallback: "main.jpg" }
      },
      secondary: []
    },
    seo: {
      keywords: ["Kicker Rock diving", "León Dormido scuba", "Galápagos diving San Cristóbal", "hammerhead shark dive"],
      schema_type: "TouristAttractionVisit",
      canonical_url: "https://galapagosbluetides.com/tours/diving-kicker-rock",
      meta_description: "Dive at the iconic Kicker Rock. Encounter hammerhead sharks, sea lions, and turtles between two massive rock walls. $285."
    },
    metadata: { source_sites: ["galapagos-diving"], source_url: "https://www.galapagosdivingdaytrips.com/diving-sites-from-san-cristobal", last_updated: "2026-06-18", data_completeness: 0.83, image_count: 1, verified: true }
  }
];

data.tours.push(...divingTours);
data.metadata.total_tours = data.tours.length;
data.metadata.total_images_downloaded = 114;
data.metadata.image_coverage = 0.97;
data.metadata.generated = new Date().toISOString();

// Update relationships
data.relationships.similar_activities.diving = ["diving-gordon-rocks", "diving-beginners", "diving-north-seymour", "diving-kicker-rock"];
data.relationships.price_range.premium_200_plus = data.relationships.price_range.premium_200_plus || [];
data.relationships.price_range.premium_200_plus.push("diving-gordon-rocks", "diving-beginners", "diving-north-seymour", "diving-kicker-rock");
data.relationships.same_island["santa-cruz"].push("diving-gordon-rocks", "diving-beginners", "diving-north-seymour");
data.relationships.same_island["san-cristobal"].push("diving-kicker-rock");

// Update islands
data.islands[0].tours_count = 12;
data.islands[0].tour_ids.push("diving-gordon-rocks", "diving-beginners", "diving-north-seymour");
data.islands[2].tours_count = 7;
data.islands[2].tour_ids.push("diving-kicker-rock");

fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
console.log(`Updated tours-complete.json: ${data.tours.length} tours`);

// Re-copy to public
const publicPath = path.join(__dirname, '..', 'public', 'data', 'tours.json');
fs.copyFileSync(DATA_PATH, publicPath);
console.log('Updated public/data/tours.json');

// Re-copy images to public
const { execSync } = require('child_process');
const srcImgs = path.join(__dirname, '..', 'scraper-data', 'images', 'tours');
const destImgs = path.join(__dirname, '..', 'public', 'images', 'tours');
for (const dir of ['el-chato-reserve', 'diving-gordon-rocks', 'diving-beginners', 'diving-north-seymour', 'diving-kicker-rock']) {
  const src = path.join(srcImgs, dir);
  const dest = path.join(destImgs, dir);
  fs.mkdirSync(dest, { recursive: true });
  for (const file of fs.readdirSync(src)) {
    fs.copyFileSync(path.join(src, file), path.join(dest, file));
  }
  console.log(`Copied ${dir} images to public/`);
}

console.log('\n=== FINAL COUNT ===');
console.log(`Total tours: ${data.tours.length}`);
console.log(`Target: 25+`);
console.log(`Status: ${data.tours.length >= 25 ? 'PASS ✓' : 'BELOW TARGET'}`);
