import { chromium, firefox, webkit, expect } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const themes = JSON.parse(await readFile(path.join(dir, 'themes.json'), 'utf8'));
const keys = Object.keys(themes.default.cssVariables);
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/theme-provider/harness-v2.html';
const results = { startedAt: new Date().toISOString(), checks: [], console: [] };
for (const [name, launcher] of Object.entries({ chromium, firefox, webkit })) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-theme-provider', { recursive: true });
  const browser = await launcher.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-theme-provider' } } : {}) });
  const page = await browser.newPage({ viewport: { width: 960, height: 640 }, colorScheme: 'light' });
  page.on('console', (m) => { if (['warning', 'error'].includes(m.type())) { results.console.push({ name, type: m.type(), text: m.text() }); } });
  page.on('pageerror', (e) => results.console.push({ name, type: 'pageerror', text: String(e) }));
  await page.goto(url, { waitUntil: 'networkidle' });
  await expect(page.locator('[data-harness-version="theme-provider-v2"]')).toBeVisible();
  const values = await page.evaluate((keys) => {
    const get = (selector) => { const node = document.querySelector(selector), s = getComputedStyle(node); return Object.fromEntries(keys.map((key) => [key, s.getPropertyValue(key).trim()])); };
    return { nested: get('#nested-default'), peer: get('#peer-default'), inline: Object.fromEntries(keys.map((key) => [key, document.querySelector('#scope').style.getPropertyValue(key).trim()])) };
  }, keys);
  expect(values.nested).toEqual(values.peer);
  expect(values.inline).toEqual(Object.fromEntries(keys.map((key) => [key, themes.a.cssVariables[key].trim()])));
  results.checks.push({ id: `${name}-all-default-tokens-reset`, status: 'PASS', count: keys.length, values });
  await page.evaluate(() => { window.qa.setTheme('none'); window.qa.setMode(undefined); });
  await expect(page.locator('#scope')).toHaveAttribute('data-color-scheme', 'system');
  const before = await page.locator('#scope .primary').first().evaluate((node) => getComputedStyle(node).backgroundColor);
  await page.emulateMedia({ colorScheme: 'dark' });
  const after = await page.locator('#scope .primary').first().evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(before).not.toBe(after);
  await page.emulateMedia({ colorScheme: 'light' });
  expect(await page.locator('#scope .primary').first().evaluate((node) => getComputedStyle(node).backgroundColor)).toBe(before);
  results.checks.push({ id: `${name}-omitted-mode-default-system`, status: 'PASS', before, after });
  const empty = await page.evaluate(() => {
    const scope = document.querySelector('#scope'); const clone = scope.cloneNode(false); clone.id = 'empty-scope'; clone.removeAttribute('role'); clone.removeAttribute('aria-label'); clone.removeAttribute('title'); document.querySelector('#flow-parent').append(clone);
    return { rect: clone.getBoundingClientRect().toJSON(), background: getComputedStyle(clone).backgroundColor, children: clone.children.length };
  });
  expect(empty.rect.height).toBe(0);
  results.checks.push({ id: `${name}-empty-scope-no-min-height`, status: 'PASS', empty });
  await page.evaluate(() => { window.qa.setTheme('a'); window.qa.setMode('light'); const parent = document.querySelector('#flow-parent'); parent.style.width = '260px'; parent.style.height = '180px'; parent.style.overflow = 'hidden'; parent.style.transform = 'translateX(4px)'; });
  const parent = await page.locator('#flow-parent').boundingBox();
  const root = await page.locator('#scope').boundingBox();
  expect(Math.abs(parent.width - root.width)).toBeLessThanOrEqual(0.5); expect(Math.abs(parent.x - root.x)).toBeLessThanOrEqual(0.5); expect(root.height).toBeGreaterThan(180);
  expect(await page.locator('#scope').evaluate((node) => getComputedStyle(node).overflow)).toBe('visible');
  if (name === 'chromium') { await page.screenshot({ path: path.join(dir, 'constrained-hidden-parent.png'), fullPage: true }); }
  results.checks.push({ id: `${name}-constrained-hidden-transformed-parent`, status: 'PASS', parent, root, exception: 'Consumer deliberately clips overflowing content; provider keeps ordinary auto-height and does not introduce clipping.' });
  await browser.close();
}
await writeFile(path.join(dir, 'boundaries-results.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify({ startedAt: results.startedAt, checks: results.checks.map(({ id, status, count }) => ({ id, status, count })), console: results.console }, null, 2));
