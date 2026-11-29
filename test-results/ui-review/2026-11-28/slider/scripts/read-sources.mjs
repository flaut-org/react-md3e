import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/slider/raw';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const sources = [];
for (const section of ['overview', 'specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/sliders/${section}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(5000);
  const content = await page.locator('body').innerText();
  await writeFile(`${dir}/official-${section}.txt`, content);
  sources.push({ url, section, status: response.status(), title: await page.title(), characters: content.length, accessedAt: new Date().toISOString() });
}
const revision = '009564af4f3f92df06e213711cb5327ceabc4e47';
for (const path of ['compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SliderTokens.kt', 'compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/${path}`;
  const response = await fetch(url);
  const body = await response.text();
  await writeFile(`${dir}/${path.split('/').at(-1)}`, body);
  sources.push({ url, status: response.status, revision, characters: body.length, accessedAt: new Date().toISOString() });
}
await writeFile(`${dir}/source-access.json`, JSON.stringify(sources, null, 2));
console.log(JSON.stringify(sources, null, 2));
await browser.close();
