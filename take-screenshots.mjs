// npm i playwright && npx playwright install chromium && node take-screenshots.mjs
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const sites = 'drc.gov.eg aot-architect.com fruitlinkco.com hroof.sa tlted.com qusetna.com ro2yatrade.com ariika.com formaegypt.com silatalitqan.com coursado-edu.com scandrum.com amanytourism.com ghawar.ps smokeryburger.com shajarat-aldurr.com nileyouth.net topmed.org remarketing.sa trendmediaa.com'.split(' ');
await mkdir('shots', { recursive: true });
await mkdir('icons', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
for (const d of sites) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  try {
    await page.goto('https://' + d, { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(4000);
    await page.screenshot({ path: `shots/${d}.jpg`, quality: 80 });
    const r = await page.request.get(`https://www.google.com/s2/favicons?sz=64&domain=${d}`);
    if (r.ok()) await writeFile(`icons/${d}.png`, await r.body());
    console.log('OK', d);
  } catch (e) { console.log('FAILED', d, e.message.split('\n')[0]); }
  await page.close();
}
await browser.close();
