import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';

const out = new URL('./sources/', import.meta.url);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const access = [];
for (const tab of ['overview', 'specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/fab-menu/${tab}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => document.body.innerText.includes('FAB menu') && document.body.innerText.length > 1500, { timeout: 30000 });
  await page.waitForTimeout(1500);
  const value = await page.evaluate(() => ({ title: document.title, text: document.body.innerText, links: [...document.querySelectorAll('a')].map((a) => ({ text: a.innerText, href: a.href })).filter((x) => x.text) }));
  await writeFile(new URL(`official-${tab}.json`, out), JSON.stringify(value, null, 2));
  access.push({ at: new Date().toISOString(), url, status: response.status(), title: value.title, characters: value.text.length, articleReady: value.text.length > 1500 });
}
await browser.close();
const revision = '33b3d2d28722bf91670634ab0e707192330de497';
for (const file of ['FloatingActionButtonMenu.kt', 'tokens/FabMenuTokens.kt', 'tokens/FabMenuItemTokens.kt']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${file}`;
  const response = await fetch(url);
  const body = await response.text();
  await writeFile(new URL(file.replaceAll('/', '-'), out), body);
  access.push({ at: new Date().toISOString(), url, status: response.status, revision, characters: body.length });
}
await writeFile(new URL('access.json', out), JSON.stringify(access, null, 2));
console.log(JSON.stringify(access, null, 2));
