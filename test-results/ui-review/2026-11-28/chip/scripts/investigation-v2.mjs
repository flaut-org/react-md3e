import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
const dir = new URL('../', import.meta.url).pathname;
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip/harness-v1.html';
const results = [];
for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-chip', { recursive: true });
  const browser = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip' } } : {});
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, hasTouch: true });
  const page = await context.newPage(); const result = { engine, version: browser.version(), targets: [] };
  await page.goto(base); await page.locator('[data-harness-version="chip-v1"]').waitFor(); await page.evaluate(() => document.fonts.ready);
  for (const id of ['short', 'compound', 'protected']) {
    const target = await page.locator('#' + id).evaluate(root => {
      const del = root.querySelector('[data-md3-chip-delete]'), r = root.getBoundingClientRect(), d = del.getBoundingClientRect();
      const lines = [];
      for (const dy of [-23.5, 0, 23.5]) {
        const hits = [];
        for (let x = r.x - 16; x <= r.right + 16; x += .5) {
          const el = document.elementFromPoint(x, r.y + r.height / 2 + dy)?.closest('[data-md3-chip-action],[data-md3-chip-delete]');
          hits.push({ x, kind: el?.closest('[data-md3-chip]') === root ? (el?.hasAttribute('data-md3-chip-delete') ? 'remove' : 'primary') : 'none' });
        }
        const domains = {};
        for (const kind of ['primary', 'remove']) { const xs = hits.filter(h => h.kind === kind).map(h => h.x); domains[kind] = xs.length ? { min: Math.min(...xs), max: Math.max(...xs), sampledSpan: Math.max(...xs) - Math.min(...xs) + .5 } : null; }
        lines.push({ dy, domains, hits });
      }
      return { id: root.id, root: { x: r.x, y: r.y, width: r.width, height: r.height }, delete: { x: d.x, y: d.y, width: d.width, height: d.height }, lines };
    });
    const probes = [];
    for (const [input, x] of [['mouse-left-of-delete', target.delete.x - 2], ['mouse-inside-delete', target.delete.x + 2], ['touch-inside-delete', target.delete.x + target.delete.width - .5], ['touch-vertical-extension', target.delete.x + target.delete.width / 2]]) {
      const y = input === 'touch-vertical-extension' ? target.root.y - 6 : target.root.y + 16;
      const before = await page.evaluate(() => window.qaEvents.length);
      if (input.startsWith('touch')) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
      probes.push({ input, x, y, events: await page.evaluate(n => window.qaEvents.slice(n), before) });
    }
    result.targets.push({ ...target, probes });
  }
  const beforeHidden = await page.evaluate(() => window.qaEvents.length);
  await page.locator('#hidden-chip button').click(); await page.locator('#hidden-chip button').press('Space');
  result.hidden = { events: await page.evaluate(n => window.qaEvents.slice(n), beforeHidden), ax: await page.locator('[data-scene="boundary"]').ariaSnapshot(), nativeVisible: await page.locator('#hidden-native').isVisible(), chipVisible: await page.locator('#hidden-chip').isVisible() };
  await page.locator('[data-scene="boundary"]').screenshot({ path: dir + `images/${engine}-hidden-proof-v2.png` });
  await page.goto(base); await page.locator('[data-harness-version]').waitFor();
  await page.locator('#compound [data-md3-chip-delete]').hover(); await page.waitForTimeout(200);
  result.removeHover = await page.locator('#compound').evaluate(root => { const face=root.querySelector('[data-md3-chip-delete-surface]'), label=root.querySelector('[data-md3-chip-label]'); const r=root.getBoundingClientRect(), f=face.getBoundingClientRect(), l=label.getBoundingClientRect(); return { face: { width:f.width,height:f.height,radius:getComputedStyle(face).borderRadius }, opacity:getComputedStyle(face,'::before').opacity, rootOpacity:getComputedStyle(root,'::before').opacity,labelGap:f.x-(l.x+l.width),edgeGap:r.right-f.right }; });
  await page.locator('[data-scene="remove"]').screenshot({ path: dir + `images/${engine}-remove-hover-v2.png` });
  await page.keyboard.press('Tab'); await page.locator('#compound [data-md3-chip-delete]').focus();
  result.removeFocus=await page.locator('#compound').evaluate(root => {const f=root.querySelector('[data-md3-chip-delete-surface]'),s=getComputedStyle(f);return{width:s.outlineWidth,style:s.outlineStyle,offset:s.outlineOffset,rootOpacity:getComputedStyle(root,'::before').opacity};});
  await page.locator('[data-scene="remove"]').screenshot({ path: dir + `images/${engine}-remove-focus-v2.png` });
  await page.goto(base+'?dark=1&brand=1');await page.locator('[data-harness-version]').waitFor();await page.emulateMedia({forcedColors:'active'});await page.waitForTimeout(500);
  result.forcedColorsSettled=await page.evaluate(()=>({matches:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','none'),chip:{bg:getComputedStyle(document.querySelector('#controlled')).backgroundColor,variable:getComputedStyle(document.querySelector('#controlled')).getPropertyValue('--_chip-bg'),fg:getComputedStyle(document.querySelector('#controlled')).color},nativeAuto:getComputedStyle(document.querySelector('#forced-auto')).backgroundColor,nativeNone:getComputedStyle(document.querySelector('#forced-none')).backgroundColor}));
  await context.close();await browser.close();results.push(result);console.log(engine,JSON.stringify({targets:result.targets.map(t=>({id:t.id,domains:t.lines.map(l=>l.domains),probes:t.probes})),hidden:result.hidden.events,forced:result.forcedColorsSettled}));
}
await writeFile(dir+'raw/investigation-v2-results.json',JSON.stringify(results,null,2));
