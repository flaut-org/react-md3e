import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const base = path.resolve('test-results/ui-review/2026-11-28/icon-button');
const original = JSON.parse(await fs.readFile(path.join(base, 'official-access.json'), 'utf8'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
const requestedUrl = 'https://m3.material.io/components/icon-buttons/specs';
const response = await page.goto(requestedUrl, { waitUntil: 'domcontentloaded', timeout: 25000 });
await page.getByText('Configurations', { exact: true }).first().waitFor({ timeout: 15000 });
const links = await page.locator('a[href]').evaluateAll(nodes => nodes.map(node => ({ text: node.textContent?.trim().replace(/\s+/g, ' '), href: node.href })).filter(node => /\/components\/icon-buttons\/(guidelines|accessibility)/.test(node.href)));
const controls = [{ source: 'specs', requestedURL: requestedUrl, status: response.status(), finalURL: page.url(), accessedAt: new Date().toISOString(), method: 'Original adequate real-browser reading reused; exact source loaded only to follow actual linked tabs, no successful component matrix repeated.', reusedArtifact: 'official-md3-browser.txt', originalAccessedAt: original.date, briefFacts: ['Four color styles, five sizes, two shapes and three widths.', 'Ordinary and toggle actions differ; selected color roles and corner swaps support prior inventory.', 'XS and small interaction target minimum48dp is adapted to CSS48px by public contract.'] }];

for (const section of ['guidelines', 'accessibility']) {
  const link = links.find(item => new URL(item.href).pathname.endsWith(`/${section}`));
  if (!link) { controls.push({ source: section, status: 'LINK_NOT_FOUND', links }); continue; }
  const anchor = page.locator(`a[href="${link.href}"]`).first();
  let loaded;
  if (await anchor.count()) {
    const promise = page.waitForResponse(item => item.url().includes(`/icon-buttons/${section}`) && item.request().isNavigationRequest(), { timeout: 12000 }).catch(() => null);
    await anchor.click();
    loaded = await promise;
  } else {
    loaded = await page.goto(link.href, { waitUntil: 'domcontentloaded', timeout: 25000 });
  }
  await page.waitForTimeout(1800);
  const text = await page.locator('body').innerText();
  await fs.writeFile(path.join(base, `official-${section}-closure.txt`), text);
  const words = text.split('\n').map(line => line.trim()).filter(line => line && /icon|toggle|focus|touch|target|keyboard|label|select|hover|meaning|48|24|tooltip|role|accessible|contrast/i.test(line));
  controls.push({ source: section, requestedURL: link.href, status: loaded?.status() ?? (page.url().includes(`/${section}`) ? 'CLIENT_NAVIGATION_RENDERED' : 'UNVERIFIED'), finalURL: page.url(), accessedAt: new Date().toISOString(), discoveredVia: requestedUrl, linkText: link.text, bodyCharacters: text.length, renderedIconButtonHeading: text.includes('Icon buttons'), localReferenceArtifact: `official-${section}-closure.txt`, sourceReviewCandidates: words.slice(-70) });
  await page.goto(requestedUrl, { waitUntil: 'domcontentloaded', timeout: 25000 });
  await page.getByText('Configurations', { exact: true }).first().waitFor({ timeout: 15000 });
}
await browser.close();
await fs.writeFile(path.join(base, 'source-access-review-local.json'), JSON.stringify({ accessedAt: new Date().toISOString(), controls }, null, 2));
console.log(JSON.stringify(controls));
