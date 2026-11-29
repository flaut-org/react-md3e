import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { waitForOverlayEntry } from '../../../../packages/react-md3e/tests/browser/ui-quality/assertions.ts';

const out = resolve('test-results/ui-review/2026-11-28/dialog');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog/harness.html';
const results = [];
const focus = (page) => page.evaluate(() => ({ node: document.activeElement?.outerHTML, inside: !!document.querySelector('[data-testid="popup"]')?.contains(document.activeElement), time: performance.now() }));
for (const engine of [chromium, firefox, webkit]) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-dialog', { recursive: true });
  const browser = await engine.launch(engine.name() === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-dialog' } } : {});
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({ viewport: { width: 1000, height: 720 }, reducedMotion });
    const page = await context.newPage();
    const row = { engine: engine.name(), reducedMotion, observations: [] };
    await page.goto(base);
    await page.getByTestId('opener').focus();
    await page.keyboard.press('Enter');
    await waitForOverlayEntry(page.getByTestId('popup'));
    for (let index = 0; index < 14; index += 1) {
      await page.keyboard.press(index < 10 ? 'Tab' : 'Shift+Tab');
      const immediate = await focus(page);
      await page.waitForTimeout(150);
      const settled = await focus(page);
      row.observations.push({ index, key: index < 10 ? 'Tab' : 'Shift+Tab', immediate, settled });
    }
    await page.screenshot({ path: resolve(out, `${engine.name()}-${reducedMotion}-focus-investigation.png`) });
    const axe = await new AxeBuilder({ page }).analyze();
    await writeFile(resolve(out, `${engine.name()}-${reducedMotion}-investigation-axe.json`), JSON.stringify(axe, null, 2));
    row.axe = axe.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.html) }));
    row.guards = await page.locator('[data-base-ui-focus-guard]').evaluateAll((nodes) => nodes.map((n) => n.outerHTML));
    row.ariaSnapshot = await page.locator('body').ariaSnapshot();
    await page.goto(`${base}?veto=true`);
    await page.getByTestId('opener').click();
    await waitForOverlayEntry(page.getByTestId('popup'));
    await page.keyboard.press('Escape');
    await page.mouse.click(5, 5);
    row.vetoImmediate = await focus(page);
    await page.waitForTimeout(200);
    row.vetoSettled = await focus(page);
    row.vetoEvents = await page.evaluate(() => window.qaEvents);
    await page.screenshot({ path: resolve(out, `${engine.name()}-${reducedMotion}-veto-focus.png`) });
    results.push(row);
    await writeFile(resolve(out, 'focus-investigation.json'), JSON.stringify(results, null, 2));
    await context.close();
  }
  await browser.close();
}
console.log(results.map((row) => ({ engine: row.engine, reduced: row.reducedMotion, badTab: row.observations.filter((o) => !o.settled.inside), veto: row.vetoSettled, axe: row.axe, aria: row.ariaSnapshot })));
