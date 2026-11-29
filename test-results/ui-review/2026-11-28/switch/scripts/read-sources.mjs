import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/switch/raw';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const urls = [
  'https://m3.material.io/components/switch/overview',
  'https://m3.material.io/components/switch/specs',
  'https://m3.material.io/components/switch/guidelines',
  'https://m3.material.io/components/switch/accessibility',
];
const results = [];
for (const url of urls) {
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6500);
  const text = await page.locator('body').innerText();
  const links = await page.locator('a').evaluateAll(nodes => nodes.map(n => ({ text: n.textContent, href: n.href })));
  const name = url.split('/').at(-1);
  await writeFile(`${dir}/official-${name}.txt`, text);
  results.push({ url, status: response?.status(), title: await page.title(), accessedAt: new Date().toISOString(), length: text.length, links });
}
await writeFile(`${dir}/official-access.json`, JSON.stringify(results, null, 2));
console.log(results.map(({ links, ...r }) => r));
await browser.close();
