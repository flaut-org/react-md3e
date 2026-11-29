import { chromium, firefox, webkit, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = new URL('./', import.meta.url).pathname;
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-group/harness.html';
const output: any = { startedAt: new Date().toISOString(), checks: [], motion: [], console: [] };
async function save() { await writeFile(`${dir}controls-v2.json`, JSON.stringify(output, null, 2)); }
async function state(page: any) {
  return page.evaluate(() => ({ options: Array.from(document.querySelectorAll('[role="menuitemradio"]')).map((node) => ({ id: node.getAttribute('data-testid'), checked: node.getAttribute('aria-checked'), disabled: node.getAttribute('aria-disabled') })), active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.id, events: (window as any).__qaEvents }));
}
const choice = (s: any, id: string) => s.options.find((x: any) => x.id === id)?.checked;
const changes = (s: any) => s.events.filter((x: any) => x.group);
async function run(name: string, action: () => Promise<any>) {
  try { output.checks.push({ name, status: 'PASS', detail: await action() }); console.log(`PASS ${name}`); }
  catch (error) { output.checks.push({ name, status: 'FAIL', error: String(error) }); console.log(`FAIL ${name} ${String(error).slice(0, 300)}`); }
  await save();
}
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const ffHome = '/private/tmp/react-md3e-qa-firefox-menu-radio-group'; await mkdir(ffHome, { recursive: true });
  const browser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: ffHome } } : {});
  const context = await browser.newContext({ viewport: { width: 1024, height: 768 } });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror', (error) => output.console.push({ name, text: error.message }));
  const load = async (query: string) => {
    await page.goto(`${url}?${query}`); await expect(page.locator('[data-harness-version="menu-radio-group-v1"]')).toBeVisible();
    await page.evaluate(async () => { await document.fonts.load('500 16px Roboto'); await document.fonts.ready; });
    await page.getByTestId('trigger').click(); await page.waitForTimeout(560);
  };
  try {
    await run(`${name}: MRG01 corrected distinct-change and persistence control`, async () => {
      await load('stay=1'); const before = await state(page);
      await page.getByTestId('b').click(); const first = await state(page);
      expect(changes(first)).toHaveLength(1); expect(choice(first, 'a')).toBe('false'); expect(choice(first, 'b')).toBe('true'); expect(choice(first, 'c')).toBe('true');
      await page.getByTestId('d').click(); const second = await state(page);
      expect(changes(second)).toHaveLength(2); expect(choice(second, 'd')).toBe('true'); expect(choice(second, 'b')).toBe('true');
      await page.keyboard.press('Escape'); await page.getByTestId('trigger').click(); await page.waitForTimeout(560);
      const reopened = await state(page); expect(choice(reopened, 'b')).toBe('true'); expect(choice(reopened, 'd')).toBe('true');
      await page.getByTestId('b').click(); const repeated = await state(page);
      expect(changes(repeated).length - changes(reopened).length).toBeLessThanOrEqual(1); expect(choice(repeated, 'b')).toBe('true');
      await page.screenshot({ path: `${dir}images/${name}-independent-corrected.png` });
      return { before, first, second, reopened, repeated, oracleCorrection: 'No public suppression promise for selected-option reactivation; original stricter failure retained.' };
    });
    await run(`${name}: MRG03 disabled actual mouse and keyboard control`, async () => {
      const data = [];
      for (const scenario of ['disabled', 'disabled-item']) {
        await load(`case=${scenario}&stay=1`);
        const target = page.getByTestId(scenario === 'disabled' ? 'b' : 'locked');
        await expect(target).toHaveAttribute('aria-disabled', 'true');
        const box = (await target.boundingBox())!;
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await page.keyboard.press('Home'); await page.keyboard.press('ArrowDown');
        if (scenario === 'disabled-item') { await page.keyboard.press('ArrowDown'); }
        const focused = await state(page);
        expect(focused.active).toBe(scenario === 'disabled' ? 'b' : 'locked');
        await page.keyboard.press('Enter'); await page.keyboard.press('Space');
        const blocked = await state(page); expect(choice(blocked, 'a')).toBe('true'); expect(changes(blocked)).toHaveLength(0);
        await page.getByTestId('d').click(); expect(choice(await state(page), 'd')).toBe('true');
        await page.screenshot({ path: `${dir}images/${name}-${scenario}-actual-input.png` });
        data.push({ scenario, focused, blocked, enabledNeighbor: await state(page) });
      }
      return data;
    });
    await run(`${name}: MRG09 hidden actual hit and keyboard evidence`, async () => {
      await load('case=hidden&stay=1');
      const metadata = await page.evaluate(() => {
        const hidden = document.querySelector('[data-testid="hidden-group"]') as HTMLElement;
        const bare = document.querySelector('[data-testid="bare-hidden"]') as HTMLElement;
        const item = document.querySelector('[data-testid="secret"]') as HTMLElement;
        const box = item.getBoundingClientRect();
        return { groupHidden: hidden.hidden, groupDisplay: getComputedStyle(hidden).display, groupBox: hidden.getBoundingClientRect().toJSON(), bareDisplay: getComputedStyle(bare).display, bareBox: bare.getBoundingClientRect().toJSON(), hitIsItem: item.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)) };
      });
      await page.keyboard.press('End'); const focused = await state(page);
      const box = (await page.getByTestId('secret').boundingBox())!; await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      const afterClick = await state(page);
      const ax = await page.getByTestId('qa-menu').ariaSnapshot();
      await page.screenshot({ path: `${dir}images/${name}-hidden-control-confirmed.png` });
      expect(metadata.groupHidden).toBe(true); expect(metadata.groupDisplay).toBe('flex'); expect(metadata.groupBox.height).toBeGreaterThan(0);
      expect(metadata.bareBox.height).toBe(0); expect(focused.active).toBe('secret'); expect(metadata.hitIsItem).toBe(true);
      return { confirmedViolation: 'MRG-09', metadata, focused, afterClick, ax };
    });
    if (name === 'chromium') {
      await run('chromium: long German caption bounded exploratory control', async () => {
        await page.setViewportSize({ width: 320, height: 240 }); await load('case=compound&stay=1');
        const metrics = await page.evaluate(() => {
          const menu = document.querySelector('[data-testid="qa-menu"]') as HTMLElement;
          const caption = document.querySelector('[data-testid="caption-a"]') as HTMLElement;
          const group = document.querySelector('[data-testid="group-a"]') as HTMLElement;
          return { viewport: { width: innerWidth, height: innerHeight }, menu: { box: menu.getBoundingClientRect().toJSON(), clientWidth: menu.clientWidth, scrollWidth: menu.scrollWidth, clientHeight: menu.clientHeight, scrollHeight: menu.scrollHeight, overflowX: getComputedStyle(menu).overflowX, overflowY: getComputedStyle(menu).overflowY }, caption: caption.getBoundingClientRect().toJSON(), group: group.getBoundingClientRect().toJSON(), a: document.querySelector('[data-testid="a"]')!.getBoundingClientRect().toJSON() };
        });
        await page.screenshot({ path: `${dir}images/chromium-compound-320x240.png` });
        await page.getByTestId('d').scrollIntoViewIfNeeded(); await page.getByTestId('d').click();
        await page.setViewportSize({ width: 1024, height: 768 });
        return { metrics, finalState: await state(page) };
      });
    }
  } finally { await context.close(); await browser.close(); }
  for (const reduced of [false, true]) {
    const motionBrowser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: ffHome } } : {});
    const id = `${name}-${reduced ? 'reduced' : 'normal'}`;
    const videoDir = `${dir}native-motion/${id}`; await mkdir(videoDir, { recursive: true });
    const ctx = await motionBrowser.newContext({ viewport: { width: 640, height: 600 }, reducedMotion: reduced ? 'reduce' : 'no-preference', recordVideo: { dir: videoDir, size: { width: 640, height: 600 } } });
    const p = await ctx.newPage();
    try {
      await p.goto(`${url}?stay=1`); await expect(p.locator('[data-harness-version="menu-radio-group-v1"]')).toBeVisible();
      await p.evaluate(async () => { await document.fonts.load('500 16px Roboto'); await document.fonts.ready; });
      await p.waitForTimeout(600);
      const recorder = await recordMotion(p, { a: '[data-testid="group-a"]', b: '[data-testid="group-b"]', caption: '[data-testid="caption-a"]', menu: '[data-testid="qa-menu"]' });
      const opening = { wallTime: new Date().toISOString(), videoElapsedApprox: 0, performance: await p.evaluate(() => performance.now()) };
      await p.getByTestId('trigger').click(); await p.waitForTimeout(650);
      const ending = await p.getByTestId('group-a').boundingBox();
      await p.keyboard.press('Escape'); await p.waitForTimeout(650);
      const rec = await recorder.stop({ outputDir: dir, outputPath: (f: string) => path.join(dir, f), attach: async () => {} } as any, `native-motion-${id}`);
      const rules: any = [
        { id: 'paired-inline', kind: 'relative', target: 'a', other: 'b', metric: 'x', min: 0, max: 0 },
        { id: 'paired-width', kind: 'relative', target: 'a', other: 'b', metric: 'width', min: 0, max: 0 },
        { id: 'scaled-gap', kind: 'gap', target: 'a', other: 'b', axis: 'y', min: 0, max: 2.1 },
      ];
      const analysis = analyzeSpatialConstraints(rec, rules, { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
      const interior = rec.frames.filter((f: any) => f.elements.a?.rendered && f.elements.a.visibility !== 'hidden' && f.elements.a.height > ending!.height * 0.02 && f.elements.a.height < ending!.height * 0.98);
      const videoPath = await p.video()!.path();
      output.motion.push({ id, opening, ending, videoPath, analysis, intermediate: interior.map((f: any) => ({ time: f.time, groupHeight: f.elements.a.height, captionHeight: f.elements.caption?.height, opacity: f.elements.menu.opacity })), frames: rec.frames.length });
    } finally { await ctx.close(); await motionBrowser.close(); await save(); }
  }
}
output.completedAt = new Date().toISOString(); await save();
