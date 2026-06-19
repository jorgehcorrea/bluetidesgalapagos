const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const BASE_DIR = path.join(__dirname, '..', 'scraper-data', 'images', 'tours');
let downloaded = 0, failed = 0;

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const request = https.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      timeout: 30000,
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        downloadFile(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) { reject(new Error(`HTTP ${res.statusCode}`)); return; }
      const stream = fs.createWriteStream(dest);
      res.pipe(stream);
      stream.on('finish', () => { stream.close(); resolve(dest); });
      stream.on('error', reject);
    });
    request.on('error', reject);
    request.on('timeout', () => { request.destroy(); reject(new Error('Timeout')); });
  });
}

async function processImage(inputPath, tourDir, baseName) {
  try {
    const meta = await sharp(inputPath).metadata();
    await sharp(inputPath).jpeg({ quality: 80 }).toFile(path.join(tourDir, `${baseName}.jpg`));
    await sharp(inputPath).webp({ quality: 80 }).toFile(path.join(tourDir, `${baseName}.webp`));
    for (const s of [{ name: 'small', w: 400 }, { name: 'medium', w: 800 }, { name: 'large', w: 1200 }]) {
      if (meta.width >= s.w) await sharp(inputPath).resize(s.w).webp({ quality: 75 }).toFile(path.join(tourDir, `${baseName}-${s.name}.webp`));
    }
    return true;
  } catch (e) { console.log(`  Process error: ${e.message}`); return false; }
}

async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function downloadAndProcess(tourId, images) {
  const tourDir = path.join(BASE_DIR, tourId);
  fs.mkdirSync(tourDir, { recursive: true });
  for (let i = 0; i < images.length; i++) {
    const url = images[i];
    const ext = path.extname(new URL(url).pathname).replace('.', '') || 'jpg';
    const baseName = i === 0 ? 'main' : `secondary-${i}`;
    const rawPath = path.join(tourDir, `${baseName}-raw.${ext}`);
    try {
      await downloadFile(url, rawPath);
      await processImage(rawPath, tourDir, baseName);
      downloaded++;
      console.log(`  [OK] ${tourId}/${baseName}`);
    } catch (e) {
      failed++;
      console.log(`  [FAIL] ${tourId}/${baseName}: ${e.message}`);
    }
    await sleep(1200);
  }
  fs.writeFileSync(path.join(tourDir, 'metadata.json'), JSON.stringify({ tourId, image_count: images.length }, null, 2));
}

async function main() {
  console.log('=== Fixing El Chato images (correct path: /fotos-parte-alta/) ===');
  await downloadAndProcess('el-chato-reserve', [
    'https://www.daytoursgalapagos.com/fotos-parte-alta/el-chato-tour-santa-cruz-island-4.jpg',
    'https://www.daytoursgalapagos.com/fotos-parte-alta/tortuga-gigante-de-galapagos-comiendo-guayaba-4.jpg',
    'https://www.daytoursgalapagos.com/fotos-parte-alta/tortuga-de-galapagos-posando-para-la-camara-4.jpg',
    'https://www.daytoursgalapagos.com/fotos-parte-alta/lava-tunnel-4.jpg',
    'https://www.daytoursgalapagos.com/fotos-parte-alta/people-watching-giant-tortoise-with-bird-on-shell-4.jpg',
  ]);

  console.log('\n=== Adding diving tours images ===');
  await downloadAndProcess('diving-gordon-rocks', [
    'https://www.galapagosdivingdaytrips.com/imagenes/school-of-hammerhead-sharks-4.webp',
  ]);
  await downloadAndProcess('diving-beginners', [
    'https://www.galapagosdivingdaytrips.com/imagenes/diving-for-beginners-4.webp',
  ]);
  await downloadAndProcess('diving-north-seymour', [
    'https://www.galapagosdivingdaytrips.com/imagenes/whitetip-shark-4.webp',
  ]);
  await downloadAndProcess('diving-kicker-rock', [
    'https://www.galapagosdivingdaytrips.com/imagenes/leon-dormido-4.webp',
  ]);

  console.log(`\nDone! Downloaded: ${downloaded}, Failed: ${failed}`);
}

main().catch(console.error);
