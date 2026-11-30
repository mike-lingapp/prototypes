// Smoke test for the Grammar Gym static site.
// Usage:
//   python3 -m http.server 8000      (from the prototypes repo root, in another terminal)
//   node grammar-gym/tools/smoke_test.js http://localhost:8000/grammar-gym/
//   node grammar-gym/tools/smoke_test.js https://mike-lingapp.github.io/prototypes/grammar-gym/
// Needs: npm i playwright && npx playwright install chromium
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://localhost:8000/').replace(/\/?$/, '/');
const PAGES = [
  // [path, expected first screen (URL hash)]
  ['a/?lang=sr', '#learn-tab'], ['test-a/', '#language-picker'],
  ['b/?lang=sr', '#learn-tab'], ['test-b/', '#language-picker'],
  ['c/?lang=sr', '#learn-tab'], ['test-c/', '#language-picker'],
  ['d/?lang=sr', '#learn-tab'], ['test-d/', '#learn-tab'],
  ['e/', '#learn-tab'], ['test-e/', '#learn-tab'],
  ['f/', '#learn-tab'], ['test-f/', '#learn-tab'],
];

(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  for (const [path, hash] of PAGES) {
    const page = await browser.newPage({ viewport: { width: 420, height: 880 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE + path);
    await page.waitForTimeout(1800);
    const got = await page.evaluate(() => location.hash);
    const text = await page.evaluate(() => document.querySelector('#phone') ? document.querySelector('#phone').innerText.length : 0);
    const imgs = await page.evaluate(() => Array.from(document.querySelectorAll('#phone img')).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
    const ok = got === hash && errors.length === 0 && imgs.length === 0 && (text > 0 || (await page.$$('#phone img')).length > 0);
    if (!ok) failed++;
    console.log((ok ? 'PASS ' : 'FAIL ') + path.padEnd(14) + ' hash ' + got + (errors.length ? ' errors: ' + errors.join(' | ') : '') + (imgs.length ? ' broken images: ' + imgs.join(', ') : ''));
    await page.close();
  }
  // Deeper check on the latest version: Learn tab tile -> sheet -> Learn the rule -> Start -> game 1.
  const p = await browser.newPage({ viewport: { width: 420, height: 880 } });
  await p.goto(BASE + 'test-f/'); await p.waitForTimeout(1500);
  await p.click('button[aria-label^="Grammar Gym"]'); await p.waitForTimeout(500);
  await p.click('#phone button:text-is("Start")'); await p.waitForTimeout(400);
  await p.click('#phone button:text-is("Next")'); await p.waitForTimeout(300);
  await p.click('#phone button:text-is("Start practice")'); await p.waitForTimeout(400);
  await p.click('#phone button:text-is("Start")'); await p.waitForTimeout(500);
  const h = await p.evaluate(() => location.hash);
  console.log((h === '#game-1' ? 'PASS ' : 'FAIL ') + 'F flow to game 1 (' + h + ')');
  if (h !== '#game-1') failed++;
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
