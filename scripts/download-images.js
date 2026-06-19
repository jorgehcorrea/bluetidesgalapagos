const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const BASE_URL = 'https://www.daytoursgalapagos.com';
const BASE_DIR = path.join(__dirname, '..', 'scraper-data', 'images', 'tours');
const REPORT = [];
let downloaded = 0;
let failed = 0;

const TOUR_IMAGES = {
  'bartolome-island': [
    '/bartolome-pictures/bartolome-island-4.jpg',
    '/bartolome-pictures/paisaje-isla-bartolome-4.webp',
    '/bartolome-pictures/mirador-de-la-isla-bartolome-4.jpg',
    '/bartolome-pictures/fotografia-del-pinaculo-isla-bartolome-4.webp',
    '/bartolome-pictures/snorkeling-en-bahia-sullivan-isla-bartolome-4.webp',
    '/bartolome-pictures/pinguinos-de-galapagos-isla-bartolome-4.webp',
  ],
  'north-seymour-island': [
    '/seymour-pictures/frigate-bird-galapagos-4.jpg',
    '/seymour-pictures/pair-of-blue-footed-boobies-4.webp',
    '/seymour-pictures/galapagos-land-iguana-eating-cactus-4.webp',
    '/seymour-pictures/sea-lion-resting-on-rock-4.jpg',
    '/seymour-pictures/flamingo-galapagos-4.jpg',
    '/seymour-pictures/red-breasted-male-frigatebird-on-tree-4.webp',
  ],
  'isabela-island': [
    '/isabela-pictures/pinguino-posando-sobre-rocas-4.png',
    '/isabela-pictures/tintoreras-nadando-por-un-canal-4.png',
    '/isabela-pictures/tortuga-marina-nadando-4.png',
    '/isabela-pictures/flamingo-con-reflejo-en-lago-4.png',
    '/isabela-pictures/tortugas-gigantes-en-centro-de-crianza-Arnaldo-Tupiza-4.png',
    '/isabela-pictures/persona-haciendo-snorkeling-con-peces-de-fondo-4.png',
  ],
  'tour-180-santa-cruz': [
    '/tour-180-fotos/person-snorkeling-next-to-a-sea-star-4.jpg',
    '/tour-180-fotos/tiburon-nadando-en-aguas-claras-4.png',
    '/tour-180-fotos/tortuga-marina-nadando-cerca-de-la-superficie-4.png',
    '/tour-180-fotos/lobo-marino-nadando-de-espaldas-islas-galapagos-4.png',
    '/tour-180-fotos/isla-daphne-galapagos-vista-desde-barco-4.png',
    '/tour-180-fotos/piquero-patas-azules-con-alas-extendidas-4.png',
  ],
  'cormorant-point-floreana': [
    '/cormorant-point-enderby-pictures/cormorant-point-4.jpg',
    '/cormorant-point-enderby-pictures/starfish-4.jpg',
    '/cormorant-point-enderby-pictures/sea-turtle-4.jpg',
    '/cormorant-point-enderby-pictures/flamingo-4.jpg',
    '/cormorant-point-enderby-pictures/blue-footed-booby-4.jpg',
    '/cormorant-point-enderby-pictures/marine-iguana-on-a-rock-4.jpg',
  ],
  'pinzon-island': [
    '/pinzon-pictures/white-tip-shark-4.jpg',
    '/pinzon-pictures/snorkeling-with-sea-lion-4.jpg',
    '/pinzon-pictures/sea-turtle-galapagos-4.jpg',
    '/pinzon-pictures/pinzon-island-4.jpg',
    '/pinzon-pictures/fishes-1.jpg',
  ],
  'santa-fe-island': [
    '/santa-fe-pictures/santa-fe-island-galapagos-islands-4.jpg',
    '/santa-fe-pictures/sea-lions-4.jpg',
    '/santa-fe-pictures/colorful-fish-4.jpg',
    '/santa-fe-pictures/person-snorkeling-with-a-sea-turtle-4.jpg',
    '/santa-fe-pictures/people-on-playa-escondida-santa-cruz-island-4.jpg',
  ],
  'floreana-island': [
    '/floreana-pictures/floreana-island-4.jpg',
    '/floreana-pictures/giant-tortoise-floreana-island-4.jpg',
    '/floreana-pictures/marine-iguana-on-a-rock-4.jpg',
    '/floreana-pictures/sea-lion-floreana-island-4.jpg',
    '/floreana-pictures/pirate-cave-4.jpg',
  ],
  'bay-tour-santa-cruz': [
    '/tour-bahia-pictures/isla-santa-cruz-galapagos-4.jpg',
    '/tour-bahia-pictures/white-tip-channel-4.jpg',
    '/tour-bahia-pictures/canal-del-amor-4.jpg',
    '/tour-bahia-pictures/marine-iguanas-4.jpg',
    '/tour-bahia-pictures/people-swimming-in-las-grietas-santa-cruz-island-4.jpg',
  ],
  'el-chato-reserve': [
    '/el-chato-pictures/el-chato-tour-santa-cruz-island-4.jpg',
    '/el-chato-pictures/tortuga-gigante-de-galapagos-comiendo-guayaba-4.jpg',
    '/el-chato-pictures/tortuga-de-galapagos-posando-para-la-camara-4.jpg',
    '/el-chato-pictures/lava-tunnel-4.jpg',
    '/el-chato-pictures/people-watching-giant-tortoise-with-bird-on-shell-4.jpg',
  ],
  'south-plaza-island': [
    '/plaza-sur-pictures/plaza-sur-island-4.jpg',
    '/plaza-sur-pictures/sea-lion-4.jpg',
    '/plaza-sur-pictures/land-iguanas-4.jpg',
    '/plaza-sur-pictures/galapagos-hybrid-iguana-4.jpg',
    '/plaza-sur-pictures/galapagos-gull-4.jpg',
  ],
  'los-tuneles-isabela': [
    '/los-tuneles-pictures/los-tuneles-isabela-island-4.jpg',
    '/los-tuneles-pictures/la-union-rock-4.jpg',
    '/los-tuneles-pictures/snorkeling-in-el-finado-4.jpg',
  ],
  'sierra-negra-volcano': [
    '/sierra-negra-pictures/sierra-negra-volcano-isabela-4.jpg',
  ],
  'sierra-negra-sulfur-mines': [
    '/minas-azufre-fotos/sulfur-mines-sierra-negra-volcano-isabela-island-galapagos-4.jpg',
    '/minas-azufre-fotos/trail-to-the-sulfur-mine-4.jpg',
    '/minas-azufre-fotos/person-in-the-sulfur-mines-4.jpg',
  ],
  'kayak-tintoreras': [
    '/kayak-pictures/kayak-isabela-4.jpg',
    '/kayak-pictures/kayak-and-penguins-4.jpg',
    '/kayak-pictures/kayaks-with-a-sea-lion-4.jpg',
  ],
  '360-san-cristobal': [
    '/360-cristobal-pictures/cerro-brujo-aereo-4.jpg',
    '/360-cristobal-pictures/kicker-rock-4.jpg',
    '/360-cristobal-pictures/hammerhead-shark-4.jpg',
    '/360-cristobal-pictures/sardina-bay-cristobal-4.jpg',
    '/360-cristobal-pictures/bahia-rosa-blanca-cristobal-4.jpg',
  ],
  'kicker-rock': [
    '/leon-dormido-pictures/kicker-rock-cristobal-4.jpg',
    '/leon-dormido-pictures/snorkeling-in-kicker-rock-4.jpg',
    '/leon-dormido-pictures/sea-turtle-4.jpg',
    '/leon-dormido-pictures/galapagos-shark-4.jpg',
    '/leon-dormido-pictures/hammer-sharks-4.jpg',
  ],
  'el-junco-lagoon': [
    '/el-junco-pictures/el-junco-lagoon-san-cristobal-4.jpg',
    '/el-junco-pictures/galapagos-giant-tortoises-4.jpg',
    '/el-junco-pictures/puerto-chino-beach-san-cristobal-island-4.jpg',
    '/el-junco-pictures/person-next-to-sea-lions-4.jpg',
  ],
  'espanola-island': [
    '/espanola-pictures/albatrosses-on-espanola-island-4.jpg',
    '/espanola-pictures/galapagos-waved-albatross-with-open-wings-4.jpg',
    '/espanola-pictures/blue-footed-booby-standing-on-a-rock-4.jpg',
    '/espanola-pictures/nazca-booby-on-a-rock-4.jpg',
    '/espanola-pictures/galapagos-hawk-4.jpg',
    '/espanola-pictures/red-marine-iguanas-on-a-rock-4.jpg',
  ],
  'lobos-island': [
    '/isla-lobos-pictures/lobos-island-san-cristobal-galapagos-4.jpg',
    '/isla-lobos-pictures/sea-lion-4.jpg',
    '/isla-lobos-pictures/blue-footed-boobies-4.jpg',
  ],
  'punta-pitt': [
    '/punta-pitt-pictures/punta-pitt-san-cristobal-island-galapagos-4.jpg',
    '/punta-pitt-pictures/blue-footed-booby-4.jpg',
    '/punta-pitt-pictures/red-footed-booby-at-punta-pitt-4.jpg',
    '/punta-pitt-pictures/nazca-booby-on-a-rock-4.jpg',
    '/punta-pitt-pictures/sea-lion-at-punta-pitt-4.jpg',
  ],
};

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    fs.mkdirSync(dir, { recursive: true });

    const protocol = url.startsWith('https') ? https : http;
    const request = protocol.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      timeout: 30000,
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        downloadFile(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      const stream = fs.createWriteStream(dest);
      res.pipe(stream);
      stream.on('finish', () => { stream.close(); resolve(dest); });
      stream.on('error', reject);
    });
    request.on('error', reject);
    request.on('timeout', () => { request.destroy(); reject(new Error(`Timeout: ${url}`)); });
  });
}

async function processImage(inputPath, tourDir, baseName) {
  const results = { formats: {} };
  try {
    const img = sharp(inputPath);
    const meta = await img.metadata();
    results.original_width = meta.width;
    results.original_height = meta.height;

    const jpgPath = path.join(tourDir, `${baseName}.jpg`);
    await sharp(inputPath).jpeg({ quality: 80 }).toFile(jpgPath);
    results.formats.jpg_fallback = `${baseName}.jpg`;

    const sizes = [
      { name: 'small', width: 400 },
      { name: 'medium', width: 800 },
      { name: 'large', width: 1200 },
    ];
    for (const s of sizes) {
      if (meta.width >= s.width) {
        const webpPath = path.join(tourDir, `${baseName}-${s.name}.webp`);
        await sharp(inputPath).resize(s.width).webp({ quality: 75 }).toFile(webpPath);
        results.formats[`webp_${s.name}`] = `${baseName}-${s.name}.webp (${s.width}px)`;
      }
    }

    const webpFull = path.join(tourDir, `${baseName}.webp`);
    await sharp(inputPath).webp({ quality: 80 }).toFile(webpFull);
    results.formats.webp_full = `${baseName}.webp`;

  } catch (err) {
    results.error = err.message;
  }
  return results;
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function main() {
  const totalImages = Object.values(TOUR_IMAGES).reduce((sum, arr) => sum + arr.length, 0);
  console.log(`Starting download of ${totalImages} images across ${Object.keys(TOUR_IMAGES).length} tours...`);

  for (const [tourId, images] of Object.entries(TOUR_IMAGES)) {
    const tourDir = path.join(BASE_DIR, tourId);
    fs.mkdirSync(tourDir, { recursive: true });
    const tourReport = { tourId, images: [] };

    for (let i = 0; i < images.length; i++) {
      const imgPath = images[i];
      const url = `${BASE_URL}${imgPath}`;
      const ext = path.extname(imgPath).replace('.', '') || 'jpg';
      const baseName = i === 0 ? 'main' : `secondary-${i}`;
      const rawPath = path.join(tourDir, `${baseName}-raw.${ext}`);

      try {
        await downloadFile(url, rawPath);
        const processResult = await processImage(rawPath, tourDir, baseName);
        downloaded++;
        tourReport.images.push({
          id: `${tourId}-${baseName}`,
          source_url: url,
          local_path: `scraper-data/images/tours/${tourId}/${baseName}.webp`,
          status: 'success',
          ...processResult,
        });
        console.log(`  [${downloaded}/${totalImages}] ${tourId}/${baseName} OK`);
      } catch (err) {
        failed++;
        tourReport.images.push({
          id: `${tourId}-${baseName}`,
          source_url: url,
          status: 'failed',
          error: err.message,
        });
        console.log(`  [FAIL] ${tourId}/${baseName}: ${err.message}`);
      }
      await sleep(1200);
    }

    const metaPath = path.join(tourDir, 'metadata.json');
    fs.writeFileSync(metaPath, JSON.stringify(tourReport, null, 2));
    REPORT.push(tourReport);
  }

  const reportPath = path.join(__dirname, '..', 'scraper-data', 'reports', 'image-report.json');
  fs.writeFileSync(reportPath, JSON.stringify({
    total_attempted: downloaded + failed,
    successful: downloaded,
    failed,
    tours: REPORT,
  }, null, 2));

  console.log(`\nDone! Downloaded: ${downloaded}, Failed: ${failed}`);
}

main().catch(console.error);
