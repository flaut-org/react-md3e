import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';

const root = 'test-results/ui-review/2026-11-28/navigation-item';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const records = [];
try {
  for (const [name, url] of [
    ['bar-specs', 'https://m3.material.io/components/navigation-bar/specs'],
    ['rail-specs', 'https://m3.material.io/components/navigation-rail/specs'],
    ['drawer-specs', 'https://m3.material.io/components/navigation-drawer/specs'],
    ['rail-accessibility', 'https://m3.material.io/components/navigation-rail/accessibility'],
    ['bar-guidelines', 'https://m3.material.io/components/navigation-bar/guidelines'],
  ]) {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);
    const body = await page.locator('body').innerText();
    await writeFile(`${root}/source-local/${name}.txt`, body);
    records.push({ name, url, accessedAt: new Date().toISOString(), status: response.status(), title: await page.title(), bodyLength: body.length, headings: await page.locator('h1,h2,h3').allTextContents() });
  }
  const revision = '0fb269260ea4c1e7b27b58500699ab07cefdca83';
  for (const file of ['NavigationItem.kt', 'tokens/NavigationBarVerticalItemTokens.kt', 'tokens/NavigationRailVerticalItemTokens.kt', 'tokens/NavigationDrawerTokens.kt']) {
    const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${file}`;
    const response = await fetch(url);
    const body = await response.text();
    await writeFile(`${root}/source-local/${file.replaceAll('/', '-')}`, body);
    records.push({ name: file, url, revision, accessedAt: new Date().toISOString(), status: response.status, bodyLength: body.length });
  }
} finally {
  await browser.close();
  await writeFile(`${root}/source-access-control.json`, JSON.stringify(records, null, 2));
}
console.log(JSON.stringify(records));
