import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const out = 'test-results/ui-review/2026-11-28/avatar';
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const result = { accessedAt: new Date().toISOString(), url: 'https://m3.material.io/components/lists/specs' };
try {
  const response = await page.goto(result.url, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(3000);
  const text = await page.locator('body').innerText();
  result.status = response.status();
  result.title = await page.title();
  result.bodyLength = text.length;
  result.relevantLines = text.split('\n').filter((line) => /avatar|40|leading|size|specification|token/i.test(line)).slice(0, 40);
  result.links = await page.getByRole('link').evaluateAll((nodes) => nodes.filter((n) => /Guidelines|Accessibility|Spec|Overview/.test(n.textContent)).map((n) => ({ text: n.textContent, href: n.href })).slice(-12));
  await page.screenshot({ path: `${out}/official-list-specs.png` });
} catch (error) {
  result.error = String(error);
}
await writeFile(`${out}/official-source-access.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();
