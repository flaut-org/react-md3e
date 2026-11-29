import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const dir = path.resolve('test-results/ui-review/2026-11-28/text-field');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/error-focus-20261129.html';
const result = { start: new Date().toISOString(), cases: [], hashes: {} };
for (const file of ['error-focus-20261129.html', 'error-focus-20261129.tsx']) result.hashes[file] = createHash('sha256').update(await readFile(path.join(dir, file))).digest('hex');
const measure = async (page) => page.evaluate(() => ({ marker: window.errorFocusMarker, domMarker: document.querySelector('main').getAttribute('data-error-focus-marker'), active: document.activeElement.id, fields: ['outlined', 'filled'].map((variant) => {
  const input = document.getElementById(`error-${variant}`); const root = input.closest('[data-md3-text-field]'); const label = root.querySelector('label'); const container = root.querySelector('[data-md3-field-container]'); const outline = root.querySelector('fieldset'); const helper = document.getElementById(`error-${variant}-helper`);
  return { variant, error: root.getAttribute('data-error'), invalid: input.getAttribute('aria-invalid'), focused: input === document.activeElement, labelColor: getComputedStyle(label).color, helperColor: getComputedStyle(helper).color, outlineColor: outline ? getComputedStyle(outline).borderTopColor : null, activeIndicatorColor: getComputedStyle(container, '::after').borderBottomColor };
}) }));

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  if (name === 'firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-text-field', { recursive: true });
  const browser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-text-field' } } : {});
  const context = await browser.newContext({ viewport: { width: 900, height: 500 }, reducedMotion: 'reduce' }); const page = await context.newPage();
  await page.goto(base); await page.locator('main[data-error-focus-marker="TF-ERROR-FOCUS-20261129-01"]').waitFor(); await page.evaluate(() => document.fonts.ready);
  const row = { browser: name, version: browser.version(), idle: await measure(page), focused: [] };
  await page.locator('main').screenshot({ path: path.join(dir, `${name}-error-idle.png`), animations: 'allow' });
  for (const variant of ['outlined', 'filled']) {
    await page.locator(`#error-${variant}`).click();
    await page.waitForTimeout(100);
    row.focused.push({ target: variant, measurement: await measure(page) });
    await page.locator('main').screenshot({ path: path.join(dir, `${name}-error-focused-${variant}.png`), animations: 'allow' });
    await page.locator('#outside').click();
  }
  result.cases.push(row); await context.close(); await browser.close();
}
result.finished = new Date().toISOString();
await writeFile(path.join(dir, 'error-focus-control.json'), JSON.stringify(result, null, 2)); console.log(JSON.stringify(result, null, 2));
