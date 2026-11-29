import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/text-field');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/freshness-control-20261128.html';
const expectedMarker = 'TF-CACHE-20261128-01';
const result = { start: new Date().toISOString(), sourceMarker: expectedMarker, sourceHashes: {}, cases: [], failures: [] };

for (const name of ['freshness-control-20261128.html', 'freshness-control-20261128.tsx']) {
  result.sourceHashes[name] = createHash('sha256').update(await readFile(path.join(dir, name))).digest('hex');
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  if (name === 'firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-text-field', { recursive: true });
  const browser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-text-field' } } : {});
  for (const [scenario, options, query] of [
    ['desktop', { viewport: { width: 1000, height: 800 } }, ''],
    ['mobile-320', { viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: name !== 'firefox' }, ''],
    ['mobile-320-rtl-large', { viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: name !== 'firefox' }, '?dir=rtl&scale=2'],
  ]) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (error) => consoleErrors.push(error.message));
    await page.goto(`${base}${query}`);
    await page.locator(`main[data-audit-source-marker="${expectedMarker}"]`).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const row = await page.evaluate(() => {
      const box = (node) => {
        const rect = node.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, right: rect.right, bottom: rect.bottom };
      };
      return {
        evaluatedProps: window.auditFreshness,
        domMarker: document.querySelector('main').getAttribute('data-audit-source-marker'),
        htmlMarker: document.querySelector('meta[name="audit-source-marker"]').content,
        viewportMeta: document.querySelector('meta[name="viewport"]').content,
        layout: { innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, htmlFontSize: getComputedStyle(document.documentElement).fontSize, direction: getComputedStyle(document.querySelector('main')).direction },
        fields: [...document.querySelectorAll('[data-md3-text-field]')].map((root) => {
          const control = root.querySelector('[data-md3-field-input]');
          const label = root.querySelector('label');
          const prefix = root.querySelector('[data-md3-field-leading]');
          const l = box(label); const p = box(prefix);
          return { id: control.id, variant: root.getAttribute('data-variant'), value: control.value, labelText: label.textContent, prefixText: prefix.textContent, prefixKind: prefix.querySelector('[data-audit-prefix]')?.getAttribute('data-audit-prefix') || 'svg', root: box(root), label: l, prefix: p, input: box(control), sameLineHorizontalIntersection: Math.max(0, Math.min(l.right, p.right) - Math.max(l.x, p.x)), verticalIntersection: Math.max(0, Math.min(l.bottom, p.bottom) - Math.max(l.y, p.y)) };
        }),
      };
    });
    row.browser = name; row.version = browser.version(); row.scenario = scenario; row.consoleErrors = consoleErrors;
    row.screenshot = `${name}-fresh-${scenario}.png`;
    await page.screenshot({ path: path.join(dir, row.screenshot), fullPage: true, animations: 'allow' });
    if (row.domMarker !== expectedMarker || row.htmlMarker !== expectedMarker || row.evaluatedProps.sourceMarker !== expectedMarker) result.failures.push({ name, scenario, failure: 'freshness marker mismatch', row });
    if (scenario !== 'desktop' && row.layout.innerWidth !== 320) result.failures.push({ name, scenario, failure: 'not actual 320px layout', row });
    for (const variant of ['outlined', 'filled']) {
      const field = row.fields.find((field) => field.id === `fresh-${variant}`);
      if (!field || field.variant !== variant || field.labelText !== 'Website address' || field.prefixText !== 'https://' || field.value !== '') result.failures.push({ name, scenario, failure: 'evaluated component props mismatch', field });
      await page.locator(`[data-audit-case="${variant}"]`).screenshot({ path: path.join(dir, `${name}-fresh-${scenario}-${variant}-rest.png`), animations: 'allow' });
    }
    result.cases.push(row);
    await context.close();
  }
  await browser.close();
}
result.finished = new Date().toISOString();
await writeFile(path.join(dir, 'freshness-control.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ start: result.start, finished: result.finished, sourceMarker: result.sourceMarker, failures: result.failures, cases: result.cases.map((row) => ({ browser: row.browser, version: row.version, scenario: row.scenario, layout: row.layout, fields: row.fields.map((f) => ({ id: f.id, prefixText: f.prefixText, labelText: f.labelText, sameLineHorizontalIntersection: f.sameLineHorizontalIntersection, verticalIntersection: f.verticalIntersection })) })) }, null, 2));
