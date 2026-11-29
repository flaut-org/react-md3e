import { chromium, firefox, webkit } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const dir = path.resolve('test-results/ui-review/2026-11-28/text-field');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/source-delta-20261129.html';
const output = { start: new Date().toISOString(), sourceMarker: 'TF-SOURCE-20261129-01', hashes: {}, cases: [] };
for (const file of ['source-delta-20261129.html', 'source-delta-20261129.tsx']) output.hashes[file] = createHash('sha256').update(await readFile(path.join(dir, file))).digest('hex');

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  if (name === 'firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-text-field', { recursive: true });
  const browser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-text-field' } } : {});
  const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base); await page.locator('main[data-source-delta-marker="TF-SOURCE-20261129-01"]').waitFor(); await page.evaluate(() => document.fonts.ready);
  const row = await page.evaluate(() => {
    const box = (node) => { const r = node.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; };
    return { marker: window.sourceDelta.marker, domMarker: document.querySelector('main').getAttribute('data-source-delta-marker'), icons: ['outlined', 'filled'].map((variant) => {
      const input = document.getElementById(`icon-${variant}`); const root = input.closest('[data-md3-text-field]');
      const container = root.querySelector('[data-md3-field-container]'); const leading = root.querySelector('[data-md3-field-leading] svg'); const trailing = root.querySelector('[data-md3-field-trailing] svg');
      const c = box(container); const l = box(leading); const t = box(trailing); const i = box(input);
      return { variant, container: c, leading: l, trailing: t, input: i, leadingInset: l.x - c.x, trailingInset: c.right - t.right, leadingToInputGap: i.x - l.right, inputToTrailingGap: t.x - i.right };
    }) };
  });
  await page.locator('#dynamic-error').click(); await page.locator('#set-error').click();
  row.error = await page.evaluate(() => {
    const input = document.getElementById('dynamic-error'); const helper = document.getElementById('dynamic-error-helper');
    return { inputFocused: document.activeElement === input, inputInvalid: input.getAttribute('aria-invalid'), describedBy: input.getAttribute('aria-describedby'), helper: { tag: helper.tagName, text: helper.textContent, role: helper.getAttribute('role'), ariaLive: helper.getAttribute('aria-live'), liveAncestor: helper.closest('[role="alert"], [role="status"], [aria-live="polite"], [aria-live="assertive"]')?.outerHTML ?? null }, referenceAlert: { role: document.querySelector('#reference-alert').getAttribute('role'), text: document.querySelector('#reference-alert').textContent }, inputRole: input.getAttribute('role'), inputAriaLive: input.getAttribute('aria-live') };
  });
  row.browser = name; row.version = browser.version();
  await page.locator('main').screenshot({ path: path.join(dir, `${name}-source-delta.png`), animations: 'allow' });
  output.cases.push(row); await context.close(); await browser.close();
}
output.finished = new Date().toISOString();
await writeFile(path.join(dir, 'source-delta-control.json'), JSON.stringify(output, null, 2)); console.log(JSON.stringify(output, null, 2));
