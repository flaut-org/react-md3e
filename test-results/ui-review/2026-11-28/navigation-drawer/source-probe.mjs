import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url).pathname;
await mkdir(`${dir}source-local`, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const metadata = [];
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/navigation-drawer/${section}`;
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6500);
    const body = await page.locator('body').innerText();
    await writeFile(`${dir}source-local/md3-${section}.txt`, body);
    await page.screenshot({ path: `${dir}source-local/md3-${section}.png`, fullPage: true });
    metadata.push({ url, accessedAt: new Date().toISOString(), status: response.status(), title: await page.title(), visibleCharacters: body.length, textPath: `source-local/md3-${section}.txt`, screenshotPath: `source-local/md3-${section}.png`, revision: 'live page; revision not exposed' });
    console.log(section, body.slice(-17000));
  } catch (error) { metadata.push({ url, error: String(error), accessedAt: new Date().toISOString() }); }
}
const revision = '0fb269260ea4c1e7b27b58500699ab07cefdca83';
for (const path of ['NavigationDrawer.kt', 'tokens/NavigationDrawerTokens.kt']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${path}`;
  const response = await fetch(url);
  const text = await response.text();
  await writeFile(`${dir}source-local/${path.replace('tokens/','')}`, text);
  metadata.push({ url, revision, status: response.status, accessedAt: new Date().toISOString(), localOnly: true });
  if (path.includes('Tokens')) { console.log(text); }
}
await writeFile(`${dir}source-access-control.json`, JSON.stringify(metadata, null, 2));
await browser.close();
