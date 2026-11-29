import { chromium, firefox, webkit } from 'playwright';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/harness-v2.html';
const rows = [];
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-fab-menu-item' } } : {}) });
  const context = await browser.newContext({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const mode of ['corner', 'short', 'hidden']) {
    const r = { browser: name, mode }; rows.push(r);
    try {
      await page.goto(`${base}?mode=${mode}&scale=${mode === 'corner' ? '2' : '1'}`); await page.waitForSelector('[data-harness-version="fab-menu-item-v2"]'); await page.evaluate(() => document.fonts.ready);
      await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await page.keyboard.press('Home'); await page.waitForTimeout(500);
      r.before = await page.evaluate(() => {
        const item = document.querySelector('#item-one'); const l = item.querySelector('[data-md3-list-primary]'); const range = document.createRange(); range.selectNodeContents(l); const rect = (e) => { const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height, right: b.right, bottom: b.bottom }; };
        const hits = [];
        for (const b of range.getClientRects()) {
          for (const f of [0.1,0.5,0.9]) { const x = b.x + f * b.width; const y = b.y + b.height / 2; const hit = document.elementFromPoint(x,y); hits.push({ x, y, contained: item.contains(hit), tag: hit?.tagName, id: hit?.id }); }
        }
        return { active: document.activeElement?.id, item: rect(item), second: rect(document.querySelector('#item-two') || document.querySelector('#item-last')), label: rect(l), style: { overflow: getComputedStyle(item).overflow, radius: getComputedStyle(item).borderRadius }, hits, aria: item.getAttribute('aria-labelledby'), version: window.audit.version, text: item.innerText, popup: rect(document.querySelector('[data-testid=popup]')) };
      });
      r.defaultImage = `images/${name}-${mode}-control-default.png`; await page.screenshot({ path: path.join(dir,r.defaultImage), animations: 'allow' });
      if (mode === 'corner') {
        await page.evaluate(() => { const i = document.querySelector('#item-one'); i.style.overflow = 'visible'; });
        r.visibleOverflowImage = `images/${name}-corner-overflow-visible-diagnostic.png`; await page.screenshot({ path: path.join(dir,r.visibleOverflowImage), animations: 'allow' });
        r.after = await page.evaluate(() => ({ overflow: getComputedStyle(document.querySelector('#item-one')).overflow, width: document.querySelector('#item-one').getBoundingClientRect().width }));
      }
      if (mode === 'hidden') {
        await page.keyboard.press('ArrowDown'); r.afterArrow = await page.evaluate(() => document.activeElement?.id);
        await page.keyboard.press('Home'); r.afterHome = await page.evaluate(() => document.activeElement?.id);
        await page.keyboard.press('End'); r.afterEnd = await page.evaluate(() => document.activeElement?.id);
      }
    } catch (e) { r.error = String(e); }
    await writeFile(path.join(dir, 'investigation.json'), JSON.stringify(rows,null,2));
  }
  await context.close(); await browser.close();
}
console.log(JSON.stringify(rows.map((r) => ({ browser:r.browser,mode:r.mode,error:r.error,failedHitSamples:r.before?.hits.filter((h)=>!h.contained).length,before:r.before?.item,afterArrow:r.afterArrow }))));
