import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const out = new URL('./', import.meta.url);
const browser = await chromium.launch();
const context = await browser.newContext();
const metadata = [];

try {
  for (const section of ['specs', 'guidelines', 'accessibility']) {
    const page = await context.newPage();
    const url = `https://m3.material.io/components/tabs/${section}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForFunction(() => document.body.innerText.length > 1200, { timeout: 30000 });
    await page.waitForTimeout(1500);
    const text = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${section}.txt`, out), text);
    metadata.push({ url, accessedAt: new Date().toISOString(), status: response.status(), title: await page.title(), bodyCharacters: text.length, revision: 'living site, no immutable revision exposed', localOnly: `source-local/md3-${section}.txt` });
    console.log(JSON.stringify({ section, characters: text.length, relevant: text.split('\n').filter(line => /fixed|scroll|52|48|64|primary|secondary|width|keyboard|focus|RTL|height/i.test(line)).slice(0, 42) }));
    await page.close();
  }
  for (const kind of ['Primary', 'Secondary']) {
    const url = `https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${kind}NavigationTabTokens.kt`;
    const response = await context.request.get(url);
    const text = await response.text();
    await writeFile(new URL(`source-local/androidx-${kind}.kt`, out), text);
    metadata.push({ url, accessedAt: new Date().toISOString(), status: response.status(), revision: '009564af4f3f92df06e213711cb5327ceabc4e47', localOnly: `source-local/androidx-${kind}.kt` });
    console.log(JSON.stringify({ kind, status: response.status(), geometry: text.split('\n').filter(line => /Height|Width|Container|Divider|ActiveIndicator/i.test(line)).slice(0, 25) }));
  }
} finally {
  await writeFile(new URL('source-access-control.json', out), JSON.stringify(metadata, null, 2));
  await context.close();
  await browser.close();
}
