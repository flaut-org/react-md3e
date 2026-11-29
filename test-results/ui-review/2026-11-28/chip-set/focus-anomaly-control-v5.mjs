import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const result = { at: new Date().toISOString(), controls: [] };
try {
  for (const native of [false, true]) {
    const page = await browser.newPage({ viewport: { width: 1000, height: 780 } });
    await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip-set/harness-v3.html?case=overlay' + (native ? '&nativeOverlay' : ''), { waitUntil: 'networkidle' });
    await page.locator('[data-harness-version="chip-set-v3"]').waitFor();
    await page.locator('#open-dialog').click(); await page.waitForTimeout(600);
    await page.locator('#open-popover').click(); await page.waitForTimeout(600);
    const path = [];
    for (let i = 0; i < 10; i += 1) {
      if (i) await page.keyboard.press('Tab');
      path.push(await page.evaluate(() => ({ focus: { id: document.activeElement?.id, tag: document.activeElement?.tagName, text: document.activeElement?.textContent?.slice(0,80), chip: document.activeElement?.closest('[data-md3-chip]')?.id }, dialogPresent: Boolean(document.querySelector('[data-md3-dialog]')), popupPresent: Boolean(document.querySelector('[data-md3-popover]')), beforeInert: Boolean(document.getElementById('before').closest('[inert]')), events: window.__events })));
    }
    result.controls.push({ native, path });
    await page.screenshot({ path: new URL(`artifacts/focus-control-${native ? 'native' : 'chip-set'}.png`, import.meta.url).pathname });
    await page.close();
  }
} finally { await browser.close(); }
await writeFile(path.join(dir, 'focus-anomaly-control-v5.json'), JSON.stringify(result, null, 2));
