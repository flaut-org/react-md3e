import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const result = { startedAt: new Date().toISOString(), contract: 'Existing CS-10 only; parent-requested native popup control, Chromium, 200ms per Tab and final1000ms.', samples: [] };
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 780 } });
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip-set/harness-v3.html?case=overlay&nativeOverlay', { waitUntil: 'networkidle' });
  await page.locator('[data-harness-version="chip-set-v3"]').waitFor();
  if (await page.locator('vite-error-overlay').count()) throw Error('Fixture overlay');
  await page.locator('#open-dialog').click(); await page.waitForTimeout(600);
  await page.locator('#open-popover').click(); await page.waitForTimeout(600);
  const sample = async (phase) => page.evaluate((phase) => {
    function describe(selector) {
      const node = document.querySelector(selector);
      if (!node) return null;
      const style = getComputedStyle(node);
      return { rect: node.getBoundingClientRect().toJSON(), display: style.display, visibility: style.visibility, opacity: style.opacity, attributes: Object.fromEntries([...node.attributes].map((attribute) => [attribute.name, attribute.value])) };
    }
    return { phase, time: performance.now(), active: { id: document.activeElement?.id, tag: document.activeElement?.tagName, text: document.activeElement?.textContent?.slice(0,80), insideDialog: Boolean(document.activeElement?.closest('[data-md3-dialog]')), insidePopup: Boolean(document.activeElement?.closest('[data-md3-popover]')) }, dialog: describe('[data-md3-dialog]'), popup: describe('[data-md3-popover]'), before: describe('#before'), events: window.__events };
  }, phase);
  result.samples.push(await sample('initial'));
  for (let i = 1; i <= 10; i += 1) {
    await page.keyboard.press('Tab'); await page.waitForTimeout(200);
    result.samples.push(await sample(`tab-${i}-settled200ms`));
  }
  await page.waitForTimeout(1000);
  result.samples.push(await sample('final-settled1000ms'));
  await page.screenshot({ path: path.join(dir, 'artifacts/settled-native-focus-control.png') });
} finally { await browser.close(); }
await writeFile(path.join(dir, 'settled-focus-control-v8.json'), JSON.stringify(result, null, 2));
