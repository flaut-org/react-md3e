import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/card-action-area'; const engine = process.argv[2] || 'chromium'; const out = `${dir}/${engine}/layout-v5`; await mkdir(out, { recursive: true });
const browser = await ({ chromium, firefox, webkit })[engine].launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-card-action-area' } } : {}) });
const context = await browser.newContext({ viewport: { width: 320, height: 700 } }); const page = await context.newPage();
const report = { engine, version: browser.version(), startedAt: new Date().toISOString(), checks: [], images: [], console: [] }; page.on('pageerror', e => report.console.push(String(e)));
const capture = async name => { const path = `${out}/${name}.png`; await page.screenshot({ path }); report.images.push(path); };
try {
  for (const theme of ['light', 'dark']) {
    try {
      await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-action-area/harness-v5.html?mode=layout&theme=${theme}&dir=rtl&scale=2`); await page.locator('[data-harness-version="card-action-area-v5"]').waitFor(); await page.evaluate(() => document.fonts.ready); await page.locator('#layout-filled').focus();
      const data = await page.evaluate(() => ({ viewport: innerWidth, pageWidth: document.documentElement.scrollWidth, rows: ['filled', 'elevated', 'outlined'].map(variant => { const a = document.getElementById(`layout-${variant}`); const text = a.querySelector('.long'); const r = a.getBoundingClientRect(); const range = document.createRange(); range.selectNodeContents(text); const boxes = [...range.getClientRects()]; return { variant, fontSize: getComputedStyle(a).fontSize, direction: getComputedStyle(a).direction, textAlign: getComputedStyle(a).textAlign, action: r.toJSON(), textWidth: text.clientWidth, scrollWidth: text.scrollWidth, textHeight: text.clientHeight, scrollHeight: text.scrollHeight, lineBoxes: boxes.map(b => b.toJSON()), allTextWithinAction: boxes.every(b => b.x >= r.x + 16 - .5 && b.right <= r.right - 16 + .5 && b.y >= r.y + 16 - .5 && b.bottom <= r.bottom - 16 + .5), nextActionsTop: a.nextElementSibling.getBoundingClientRect().top }; }) }));
      await capture(`${theme}-top`); await page.locator('#layout-filled').evaluate(n => scrollTo(0, n.getBoundingClientRect().bottom + scrollY - innerHeight + 70)); await capture(`${theme}-last-lines-sibling`);
      if (!(data.viewport === 320 && data.pageWidth <= 320.5 && data.rows.every(r => r.fontSize === '32px' && r.direction === 'rtl' && r.scrollWidth <= r.textWidth + .5 && r.scrollHeight <= r.textHeight + .5 && r.allTextWithinAction && r.nextActionsTop >= r.action.bottom - .5))) throw new Error(`Enlarged layout invalid: ${JSON.stringify(data)}`);
      await page.locator('#layout-filled').click(); await page.locator('#layout-filled').focus(); await page.setViewportSize({ width: 780, height: 500 }); const focusAfter = await page.evaluate(() => document.activeElement?.id); if (focusAfter !== 'layout-filled') throw new Error(`Focus lost on resize: ${focusAfter}`); await page.setViewportSize({ width: 320, height: 700 });
      report.checks.push({ theme, status: 'PASS', data, focusAfter });
    } catch (e) { report.checks.push({ theme, status: 'FAIL', error: String(e) }); }
  }
} finally { report.finishedAt = new Date().toISOString(); await writeFile(`${out}/results.json`, JSON.stringify(report, null, 2)); await context.close(); await browser.close(); }
console.log(JSON.stringify({ engine, checks: report.checks.map(({theme,status,error}) => ({theme,status,error})) }, null, 2));
