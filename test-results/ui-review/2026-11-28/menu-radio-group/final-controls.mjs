import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url).pathname;
const browser = await chromium.launch();
const result = { capturedAt: new Date().toISOString() };
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 640 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-group/harness.html?case=hidden&stay=1');
  await page.waitForSelector('[data-harness-version="menu-radio-group-v1"]');
  await page.getByTestId('trigger').tap(); await page.waitForTimeout(550);
  await page.evaluate(() => { window.__qaSecretClicks = []; document.querySelector('[data-testid="secret"]').addEventListener('click', (event) => window.__qaSecretClicks.push({ type: event.type, isTrusted: event.isTrusted, pointerType: event.pointerType })); });
  await page.getByTestId('secret').tap();
  result.touchHidden = await page.evaluate(() => ({ width: innerWidth, clientWidth: document.documentElement.clientWidth, coarse: matchMedia('(pointer: coarse)').matches, hidden: document.querySelector('[data-testid="hidden-group"]').hidden, display: getComputedStyle(document.querySelector('[data-testid="hidden-group"]')).display, rect: document.querySelector('[data-testid="secret"]').getBoundingClientRect().toJSON(), clickEvents: window.__qaSecretClicks }));
  await page.screenshot({ path: `${dir}images/chromium-touch-hidden.png` });
  await context.close();
  const ssr = await browser.newContext({ javaScriptEnabled: false });
  const ssrPage = await ssr.newPage();
  const response = await ssrPage.goto('http://127.0.0.1:3100/menus');
  result.ssr = { status: response.status(), selectionTriggerCount: await ssrPage.getByRole('button', { name: 'Selection menu', exact: true }).count(), uncontrolledTriggerCount: await ssrPage.getByRole('button', { name: 'Uncontrolled radio menu', exact: true }).count(), menuGroupCountBeforeHydration: await ssrPage.getByRole('group', { name: 'Sort order', exact: true }).count(), note: 'MenuRadioGroup portal omitted before hydration, as permitted; actual client group hydration/value verified in audit-v1.' };
  await ssr.close();
} finally { await browser.close(); }
await writeFile(`${dir}final-controls.json`, JSON.stringify(result, null, 2));
