import { chromium, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url).pathname;
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-group/harness.html?stay=1';
const output: any = { startedAt: new Date().toISOString(), controls: [] };
async function metrics(page: any) {
  return page.evaluate(() => {
    const label = document.querySelector('[data-testid="caption-a"]')!;
    const menu = document.querySelector('[data-testid="qa-menu"]')!;
    const range = document.createRange(); range.selectNodeContents(label);
    return { time: performance.now(), innerWidth, clientWidth: document.documentElement.clientWidth,
      marker: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),
      fontReady: document.fonts.check('500 12px Roboto'), label: label.getBoundingClientRect().toJSON(),
      textRange: range.getBoundingClientRect().toJSON(), labelFont: getComputedStyle(label).font,
      menu: menu.getBoundingClientRect().toJSON(), transform: getComputedStyle(menu).transform,
      inverseBody: getComputedStyle(label.parentElement!).transform,
      animations: menu.getAnimations().filter((x) => x.playState === 'running').length };
  });
}
for (const [name, engine, reduced] of [['webkit', webkit, false], ['chromium', chromium, true]] as const) {
  const browser = await engine.launch();
  const videoDir = `${dir}paint-controls/${name}`; await mkdir(videoDir, { recursive: true });
  const context = await browser.newContext({ viewport: { width: 640, height: 600 }, reducedMotion: reduced ? 'reduce' : 'no-preference', recordVideo: { dir: videoDir, size: { width: 640, height: 600 } } });
  const page = await context.newPage();
  try {
    await page.goto(url); await page.waitForSelector('[data-harness-version="menu-radio-group-v1"]');
    await page.evaluate(async () => { await document.fonts.load('500 12px Roboto'); await document.fonts.load('500 14px Roboto'); await document.fonts.ready; });
    await page.waitForTimeout(600);
    const poses = [];
    for (let cycle = 0; cycle < 2; cycle++) {
      await page.getByTestId('trigger').click();
      for (const delay of [0, 40, 40, 60, 120, 280]) { await page.waitForTimeout(delay); poses.push({ cycle, ...(await metrics(page)) }); }
      await page.keyboard.press('Escape'); await page.waitForTimeout(600);
    }
    output.controls.push({ name, reduced, kind: 'screenshot-free repeat', video: await page.video()!.path(), poses });
  } finally { await context.close(); await browser.close(); }
}
const browser = await webkit.launch();
const context = await browser.newContext({ viewport: { width: 640, height: 600 } });
const page = await context.newPage();
try {
  for (const delay of [40, 90]) {
    await page.goto(url); await page.waitForSelector('[data-harness-version="menu-radio-group-v1"]');
    await page.evaluate(async () => { await document.fonts.load('500 12px Roboto'); await document.fonts.load('500 14px Roboto'); await document.fonts.ready; });
    await page.waitForTimeout(600); await page.getByTestId('trigger').click();
    await page.waitForTimeout(delay);
    const before = await metrics(page);
    const file = `${dir}images/webkit-paint-screenshot-${delay}ms.png`;
    await page.screenshot({ path: file, animations: 'allow' });
    const after = await metrics(page);
    output.controls.push({ name: 'webkit', kind: 'separate screenshot control, no simultaneous video', delayAfterClickMs: delay, before, after, image: file });
    await page.keyboard.press('Escape'); await page.waitForTimeout(600);
  }
} finally { await context.close(); await browser.close(); }
output.completedAt = new Date().toISOString();
await writeFile(`${dir}paint-controls.json`, JSON.stringify(output, null, 2));
