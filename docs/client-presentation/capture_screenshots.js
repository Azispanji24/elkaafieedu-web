/**
 * El-Kaafie Center — Full-Page Screenshot Capturer
 * Uses Playwright with Chromium for full-page captures.
 * Run: node capture_screenshots.js
 */

const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const BASE_URL = 'http://localhost:3000';
const OUTPUT_DIR = path.join(__dirname, 'screenshots');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const PAGES = [
  { slug: '01_homepage',           url: '/' },
  { slug: '02_program',            url: '/program' },
  { slug: '03_persiapan_bahasa',   url: '/program/persiapan-bahasa-arab' },
  { slug: '04_kuliah_alazhar',     url: '/program/kuliah-al-azhar' },
  { slug: '05_kuliah_yordania',    url: '/program/kuliah-yordania' },
  { slug: '06_mahad_alazhar',      url: '/program/mahad-al-azhar' },
  { slug: '07_tentang_kami',       url: '/tentang-kami' },
  { slug: '08_galeri',             url: '/galeri' },
  { slug: '09_artikel',            url: '/artikel' },
  { slug: '10_artikel_detail',     url: '/artikel/lulus-ujian-hadatsah-muadalah' },
  { slug: '11_kontak',             url: '/kontak' },
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile',  width: 390,  height: 844,
    isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
];

async function scrollToLoadAll(page) {
  // Scroll through the whole page to trigger lazy-load images/animations
  const height = await page.evaluate(() => document.body.scrollHeight);
  const step = 600;
  for (let y = 0; y < height; y += step) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(200);
  }
  // Scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  for (const viewport of VIEWPORTS) {
    console.log(`\n=== Viewport: ${viewport.name} (${viewport.width}x${viewport.height}) ===`);

    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile || false,
      hasTouch: viewport.hasTouch || false,
      deviceScaleFactor: viewport.deviceScaleFactor || 1,
      userAgent: viewport.isMobile
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
        : undefined,
    });

    const page = await context.newPage();

    for (const pageInfo of PAGES) {
      const filename = `${pageInfo.slug}_${viewport.name}.png`;
      const filepath = path.join(OUTPUT_DIR, filename);
      const fullUrl = BASE_URL + pageInfo.url;

      try {
        console.log(`  Capturing: ${filename} from ${fullUrl}`);
        await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
        await page.waitForTimeout(2000); // Wait for animations
        await scrollToLoadAll(page);
        await page.waitForTimeout(1000);

        await page.screenshot({
          path: filepath,
          fullPage: true,
          animations: 'disabled',
        });

        const stat = fs.statSync(filepath);
        console.log(`    ✓ Saved: ${filename} (${(stat.size / 1024).toFixed(0)}KB)`);
        results.push({ file: filename, status: 'ok', size: stat.size });
      } catch (err) {
        console.error(`    ✗ Failed: ${filename} — ${err.message}`);
        results.push({ file: filename, status: 'error', error: err.message });
      }
    }

    await context.close();
  }

  await browser.close();

  // Summary
  console.log('\n=== CAPTURE SUMMARY ===');
  const ok = results.filter(r => r.status === 'ok');
  const fail = results.filter(r => r.status === 'error');
  console.log(`✓ Success: ${ok.length} screenshots`);
  if (fail.length > 0) {
    console.log(`✗ Failed:  ${fail.length} screenshots`);
    fail.forEach(f => console.log(`  - ${f.file}: ${f.error}`));
  }
  console.log('\nFiles saved to:', OUTPUT_DIR);

  // Write manifest
  const manifest = { captured: ok.map(r => r.file), failed: fail.map(r => r.file) };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Manifest written: screenshots/manifest.json');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
