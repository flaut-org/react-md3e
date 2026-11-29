import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium, firefox, webkit, expect } from '@playwright/test';
import { waitForOverlayEntry } from '../../../../packages/react-md3e/tests/browser/ui-quality/assertions.ts';

const out = resolve('test-results/ui-review/2026-11-28/dialog/extra-v2');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog/large-harness.html';
const rows = [];
function geometry(page) {
  return page.evaluate(() => {
    const nodes = {};
    for (const id of ['popup', 'title', 'content', 'actions', 'cancel', 'confirm']) {
      const node = document.querySelector(`[data-testid="${id}"]`);
      const r = node.getBoundingClientRect();
      const style = getComputedStyle(node);
      const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      nodes[id] = { x: r.x, y: r.y, width: r.width, height: r.height, bottom: r.bottom, right: r.right, fontSize: style.fontSize, lineHeight: style.lineHeight, overflow: style.overflow, scrollHeight: node.scrollHeight, clientHeight: node.clientHeight, hit: !!hit && (node === hit || node.contains(hit)) };
    }
    return { nodes, active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.tagName, scrollY };
  });
}
for (const engine of [chromium, firefox, webkit]) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-dialog', { recursive: true });
  const browser = await engine.launch(engine.name() === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-dialog' } } : {});
  const context = await browser.newContext({ viewport: { width: 320, height: 480 }, recordVideo: { dir: resolve(out, 'extra-videos'), size: { width: 1000, height: 720 } } });
  const page = await context.newPage();
  page.setDefaultTimeout(1500);
  for (const height of [480, 220]) {
    await page.setViewportSize({ width: 320, height });
    for (const query of ['?long=true&large=true', '?long=true&large=true&scroll=body', '?long=true&large=true&full=true']) {
      const row = { engine: engine.name(), height, query };
      await page.goto(`${base}${query}`);
      await page.getByTestId('opener').click();
      await waitForOverlayEntry(page.getByTestId('popup'));
      row.before = await geometry(page);
      const slug = `${engine.name()}-enlarged-${height}-${query.includes('full') ? 'fullscreen' : query.includes('body') ? 'body' : 'paper'}`;
      row.image = `${slug}.png`;
      await page.screenshot({ path: resolve(out, row.image) });
      try {
        await page.getByTestId('confirm').scrollIntoViewIfNeeded();
        row.afterScroll = await geometry(page);
        await page.getByTestId('confirm').click();
        await expect(page.getByTestId('popup')).toBeHidden();
        row.confirmReachable = true;
      } catch (error) {
        row.confirmReachable = false;
        row.error = String(error);
        row.afterFailure = await geometry(page);
        await page.screenshot({ path: resolve(out, `${slug}-failure.png`) });
      }
      rows.push(row);
      await writeFile(resolve(out, 'extra-results.json'), JSON.stringify(rows, null, 2));
    }
  }
  await page.setViewportSize({ width: 1000, height: 720 });
  for (const keep of [false, true]) {
    for (const method of ['pointer-cancel', 'keyboard-cancel', 'escape', 'backdrop']) {
      await page.goto(`${base}?keep=${keep}`);
      await page.getByTestId('opener').click();
      await waitForOverlayEntry(page.getByTestId('popup'));
      if (method === 'pointer-cancel') await page.getByTestId('cancel').click();
      if (method === 'keyboard-cancel') { await page.getByTestId('cancel').focus(); await page.keyboard.press('Enter'); }
      if (method === 'escape') await page.keyboard.press('Escape');
      if (method === 'backdrop') await page.mouse.click(5, 5);
      await expect(page.getByTestId('popup')).toBeHidden();
      const immediate = await page.evaluate(() => ({ active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.tagName }));
      await page.waitForTimeout(200);
      const settled = await page.evaluate(() => ({ active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.tagName, popupHidden: !!document.querySelector('[data-testid="popup"]')?.hasAttribute('hidden') }));
      rows.push({ engine: engine.name(), keep, method, immediate, settled });
      await writeFile(resolve(out, 'extra-results.json'), JSON.stringify(rows, null, 2));
    }
  }
  await page.goto('http://127.0.0.1:3100/dialog');
  const consoleErrors = [];
  page.on('pageerror', (e) => consoleErrors.push(String(e)));
  await page.getByRole('button', { name: 'Open basic dialog', exact: true }).click();
  await waitForOverlayEntry(page.getByTestId('fixture-dialog'));
  const serverContent = await page.locator('[data-fixture="server-dialog-content"]').textContent();
  await page.getByRole('button', { name: 'Cancel dialog', exact: true }).click();
  await expect(page.getByTestId('fixture-dialog')).toBeHidden();
  rows.push({ engine: engine.name(), productionNext: { serverContent, consoleErrors, active: await page.evaluate(() => document.activeElement?.textContent) } });
  await writeFile(resolve(out, 'extra-results.json'), JSON.stringify(rows, null, 2));
  await context.close();
  await browser.close();
}
console.log(JSON.stringify(rows, null, 2));
