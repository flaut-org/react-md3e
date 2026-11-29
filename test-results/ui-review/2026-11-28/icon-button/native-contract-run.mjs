import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit } from '@playwright/test';

const base = path.resolve('test-results/ui-review/2026-11-28/icon-button');
const results = [];

for (const engine of ['chromium', 'firefox', 'webkit']) {
  const dir = path.join(base, 'native-contract', engine);
  await fs.mkdir(dir, { recursive: true });
  const browser = await ({ chromium, firefox, webkit }[engine]).launch(engine === 'firefox' ? {
    env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-icon-button' },
  } : {});
  const page = await browser.newPage({ viewport: { width: 960, height: 680 } });
  const row = { engine, version: browser.version(), firstUiCheckAt: new Date().toISOString(), console: [], pageErrors: [] };
  page.on('pageerror', error => row.pageErrors.push(String(error)));
  page.on('console', message => { if (message.type() === 'error' || message.type() === 'warning') row.console.push(message.text()); });
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/icon-button/native-contract.html');
  await page.locator('[data-harness-version="native-contract-1"]').waitFor();
  row.marker = await page.locator('#native-scope').getAttribute('data-harness-version');
  row.metrics = await page.locator('button').evaluateAll(nodes => nodes.map(node => {
    const rect = node.getBoundingClientRect();
    const css = getComputedStyle(node);
    return { id: node.id, tag: node.tagName, hidden: node.hidden, hiddenAttribute: node.getAttribute('hidden'), disabled: node.disabled, display: css.display, visibility: css.visibility, rectCount: node.getClientRects().length, box: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }, role: node.getAttribute('role'), hitId: rect.width > 0 && rect.height > 0 ? document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)?.closest('button')?.id : null };
  }));
  row.accessibleSnapshot = await page.locator('#native-scope').ariaSnapshot();
  row.refControls = await page.evaluate(() => ({ iconTag: window.nativeContract.iconRef.current?.tagName, nativeTag: window.nativeContract.nativeRef.current?.tagName, iconId: window.nativeContract.iconRef.current?.id, nativeId: window.nativeContract.nativeRef.current?.id }));
  await page.locator('#start').focus();
  row.tabSequence = [];
  for (let index = 0; index < 7; index += 1) {
    await page.keyboard.press('Tab');
    row.tabSequence.push(await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName));
  }
  row.activationControls = [];
  for (const id of ['bare-hidden', 'forwarded-native-hidden', 'icon-hidden', 'forwarded-icon-hidden', 'icon-disabled', 'icon-visible']) {
    await page.evaluate(() => window.nativeContract.reset());
    await page.locator('#start').focus();
    await page.locator(`#${id}`).evaluate(node => node.focus());
    const activeAfterFocus = await page.evaluate(() => document.activeElement?.id);
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    const keyboardEvents = await page.evaluate(() => window.nativeContract.events.slice());
    const box = await page.locator(`#${id}`).boundingBox();
    const hasBox = box !== null && box.width > 0 && box.height > 0;
    if (hasBox) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    row.activationControls.push({ id, activeAfterFocus, keyboardEvents, hasBox, finalEvents: await page.evaluate(() => window.nativeContract.events.slice()) });
  }
  await page.mouse.move(950, 670);
  await page.locator('#end').focus();
  await page.waitForTimeout(550);
  row.screenshot = path.relative(path.resolve('.'), path.join(dir, 'hidden-native-comparison.png'));
  await page.screenshot({ path: path.join(dir, 'hidden-native-comparison.png'), animations: 'allow' });
  row.hiddenViolations = row.metrics.filter(item => ['icon-hidden', 'forwarded-icon-hidden'].includes(item.id) && (item.rectCount !== 0 || item.box.width !== 0 || item.box.height !== 0));
  await fs.writeFile(path.join(dir, 'raw.json'), JSON.stringify(row, null, 2));
  results.push(row);
  await browser.close();
}

await fs.writeFile(path.join(base, 'native-contract-raw.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.map(row => ({ engine: row.engine, version: row.version, violations: row.hiddenViolations.length, tabSequence: row.tabSequence, events: row.activationControls.map(item => ({ id: item.id, focus: item.activeAfterFocus, events: item.finalEvents.length })), console: row.console, pageErrors: row.pageErrors }))));
