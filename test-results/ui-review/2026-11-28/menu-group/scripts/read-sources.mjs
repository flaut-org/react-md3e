import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url).pathname;
await mkdir(`${root}source-local`, { recursive: true });
const browser = await chromium.launch();
const metadata = { accessedAt: new Date().toISOString(), libraryUiObserved: false, browser: browser.version(), sources: [] };
try {
  for (const section of ['overview', 'specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/menus/${section}`;
    const page = await browser.newPage();
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1800);
    const text = await page.locator('body').innerText();
    const controls = await page.locator('button').allTextContents();
    await writeFile(`${root}source-local/md3-${section}.txt`, text);
    metadata.sources.push({ url, finalUrl: page.url(), status: response.status(), title: await page.title(), visibleCharacters: text.length, controls });
    console.log(JSON.stringify({ section, status: response.status(), title: await page.title(), characters: text.length, controls, relevant: text.split('\n').filter(x => /group|gap|label|caption|typograph|padding|corner|surface|2025/i.test(x)).slice(0, 85) }));
    await page.close();
  }
  const revision = '33b3d2d28722bf91670634ab0e707192330de497';
  for (const path of ['compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt', 'compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt']) {
    const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/${path}`;
    const response = await fetch(url);
    const text = await response.text();
    await writeFile(`${root}source-local/${path.split('/').at(-1)}`, text);
    metadata.sources.push({ url, status: response.status, revision, characters: text.length });
    console.log(JSON.stringify({ url, status: response.status, relevant: text.split('\n').filter(x => /Group|group|FastSpatial|FastEffects|Container|LabelText|Padding|padding/i.test(x)).slice(0, 60) }));
  }
} finally { await browser.close(); await writeFile(`${root}source-access-control.json`, JSON.stringify(metadata, null, 2)); }
