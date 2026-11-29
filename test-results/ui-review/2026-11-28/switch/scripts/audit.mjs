import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import { recordMotion } from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
import path from 'node:path';

const base = 'test-results/ui-review/2026-11-28/switch';
const url = 'http://127.0.0.1:6206/' + base + '/harness.html';
const qa = id => `[data-qa="${id}"]`;
const results = { startedAt: new Date().toISOString(), checks: [], browsers: {}, console: [], anomalies: [] };
await writeFile(base + '/raw/run-start.json', JSON.stringify({ firstUiCheckAt: results.startedAt }, null, 2));
const save = async () => writeFile(base + '/raw/results.json', JSON.stringify(results, null, 2));
async function check(name, fn) {
  try { const value = await fn(); results.checks.push({ name, value, status: 'EXECUTED' }); }
  catch (error) { results.checks.push({ name, status: 'ERROR', error: String(error), stack: error.stack }); }
  await save();
}
async function shot(page, name, selector) {
  const target = selector ? page.locator(selector) : page;
  await target.screenshot({ path: `${base}/images/${name}.png`, animations: 'allow' });
}
async function load(page, suffix = '') {
  await page.goto(url + suffix);
  await page.waitForFunction(() => window.qa?.version === 'switch-v1');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(100);
}
async function state(page) { return page.evaluate(() => window.qa.snapshot()); }
async function form(page) { return page.evaluate(() => ({ data: [...new FormData(document.getElementById('audit-form'))], valid: document.getElementById('audit-form').checkValidity() })); }
async function settle(page) { await page.waitForTimeout(650); }
async function drag(page, id, dx, cancel = false) {
  const root = page.locator(qa(id)); await root.scrollIntoViewIfNeeded();
  const b = await root.boundingBox(); const x = b.x + 26, y = b.y + 24;
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx, y, { steps: 6 });
  if (cancel) { await root.evaluate(n => n.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 1 }))); }
  await page.mouse.up(); await settle(page);
}
async function rects(page, id) {
  return page.locator(qa(id)).evaluate(root => {
    const get = node => { const r = node.getBoundingClientRect(), c = getComputedStyle(node); return { x:r.x,y:r.y,width:r.width,height:r.height,display:c.display,background:c.backgroundColor,border:c.borderTopWidth,color:c.color,transition:c.transition,outline:c.outline,direction:c.direction }; };
    return { root: get(root), track: get(root.querySelector('[data-md3-switch-track]')), handle: get(root.querySelector('[data-md3-switch-handle]')), position: get(root.querySelector('[data-md3-switch-position]')), icon: root.querySelector('svg') ? get(root.querySelector('svg')) : null, checked: root.getAttribute('aria-checked') };
  });
}
const adapter = name => ({ outputDir: path.resolve(base + '/raw'), outputPath: f => path.resolve(base + '/raw/' + name + '-' + f), attach: async () => {} });

for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  await check(engine + ':launch-and-core', async () => {
    const ffHome = '/private/tmp/react-md3e-qa-firefox-switch';
    await mkdir(ffHome, { recursive: true });
    const browser = await type.launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: ffHome } } : {}) });
    results.browsers[engine] = browser.version();
    const context = await browser.newContext({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1, locale: 'en-US', recordVideo: { dir: path.resolve(base + '/videos/' + engine), size: { width:1280,height:1000 } } });
    const page = await context.newPage();
    page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') results.console.push({ engine, type: m.type(), text: m.text(), url: page.url() }); });
    page.on('pageerror', e => results.console.push({ engine, type:'pageerror', text: String(e), url: page.url() }));
    await load(page);

    await check(engine + ':initial-geometry', async () => {
      const all = {};
      for (const id of ['plain','selected','selected-icon','both-icons','disabled','readonly','nested']) all[id] = await rects(page, id);
      await shot(page, engine + '-core-light', qa('core'));
      return all;
    });
    await check(engine + ':keyboard-fresh-entry', async () => {
      await load(page); await page.locator(qa('before')).focus(); await page.keyboard.press('Tab');
      const initialFocus = await page.evaluate(() => document.activeElement?.getAttribute('data-qa'));
      await page.keyboard.press('Space'); await page.keyboard.press('Enter');
      const after = await state(page);
      await shot(page, engine + '-keyboard-focus', qa('core'));
      await page.keyboard.press('Tab'); const forward = await page.evaluate(() => document.activeElement?.getAttribute('data-qa'));
      await page.keyboard.press('Shift+Tab'); const back = await page.evaluate(() => document.activeElement?.getAttribute('data-qa'));
      return { initialFocus, forward, back, after, aria: await page.locator(qa('plain')).ariaSnapshot() };
    });
    await check(engine + ':pointer-first-state-and-labels', async () => {
      await load(page);
      for (const id of ['plain','controlled','frozen','veto','readonly']) await page.locator(qa(id)).click();
      await page.locator(qa('disabled')).evaluate(n => n.click());
      await page.getByText('Wrapping label setting', { exact: true }).click();
      await page.getByText('Sibling label setting', { exact: true }).click();
      await page.locator(qa('code-update')).click();
      await page.locator(qa('readonly')).focus(); await page.keyboard.press('Space');
      return await state(page);
    });
    await check(engine + ':form-and-fieldset', async () => {
      await load(page); const initial = { state: await state(page), form: await form(page) };
      await page.locator(qa('fieldset-switch')).click();
      const afterPointer = { state: await state(page), form: await form(page) };
      await page.locator(qa('fieldset-switch')).focus(); await page.keyboard.press('Space');
      const afterKeyboard = { state: await state(page), form: await form(page), focused: await page.locator(qa('fieldset-switch')).evaluate(n => n === document.activeElement) };
      await page.locator(qa('fieldset-native')).evaluate(n => n.click());
      await page.locator(qa('legend-switch')).click(); await page.locator(qa('legend-native')).click();
      const afterLegend = { state: await state(page), form: await form(page), bare: await page.locator(qa('fieldset-native')).evaluate(n => ({ checked:n.checked, disabled:n.matches(':disabled'), willValidate:n.willValidate })) };
      await shot(page, engine + '-disabled-fieldset', qa('forms'));
      await page.locator(qa('fieldset-switch')).click();
      await page.locator(qa('toggle-fieldset')).click();
      const afterReenable = { state: await state(page), form: await form(page) };
      await page.locator(qa('required')).click();
      const afterRequired = { state: await state(page), form: await form(page) };
      await page.locator(qa('reset')).click(); const afterReset = { state: await state(page), form: await form(page) };
      return { initial, afterPointer, afterKeyboard, afterLegend, afterReenable, afterRequired, afterReset };
    });
    await check(engine + ':native-hidden-and-forwarding', async () => {
      await load(page);
      const hidden = {};
      for (const id of ['hidden-switch','hidden-span','hidden-native']) hidden[id] = await page.locator(qa(id)).evaluate(n => ({ tag:n.tagName, hidden:n.hidden, display:getComputedStyle(n).display, rects:n.getClientRects().length, width:n.getBoundingClientRect().width, height:n.getBoundingClientRect().height, tabindex:n.tabIndex }));
      await shot(page, engine + '-hidden-control', qa('native-props'));
      await page.locator(qa('hidden-switch')).focus(); hidden.focused = await page.evaluate(() => document.activeElement?.getAttribute('data-qa'));
      hidden.forwarding = await page.locator(qa('plain')).evaluate(n => ({ tag:n.tagName, title:n.title, prop:n.getAttribute('data-native-prop') }));
      return hidden;
    });
    await check(engine + ':drag-rtl-veto-cancel', async () => {
      await load(page);
      await drag(page,'plain',20); const on = await state(page);
      await drag(page,'plain',-6); const small = await state(page);
      await drag(page,'plain',-20); const off = await state(page);
      await drag(page,'veto',20); const veto = await state(page);
      await drag(page,'plain',20,true); const cancel = await state(page);
      await load(page,'?rtl=1'); await drag(page,'plain',-20); const rtl = { state:await state(page), geometry:await rects(page,'plain') };
      await shot(page, engine + '-rtl', qa('core'));
      return { on, small, off, veto, cancel, rtl };
    });
    await check(engine + ':reduced-motion', async () => {
      await page.emulateMedia({ reducedMotion:'reduce' }); await load(page);
      await page.locator(qa('plain')).click(); const g = await rects(page,'plain');
      const media = await page.evaluate(() => ({ reduced:matchMedia('(prefers-reduced-motion: reduce)').matches, ripple:document.querySelectorAll('[data-md3-ripple-ink]').length }));
      await shot(page, engine + '-reduced', qa('core'));
      await page.emulateMedia({ reducedMotion:'no-preference' }); return { g, media };
    });
    await check(engine + ':dark-standard-and-layout', async () => {
      await load(page,'?dark=1&scheme=standard');
      await shot(page, engine + '-dark-standard', qa('core'));
      const before = await rects(page,'narrow'); await page.locator(qa('narrow')).click(); await settle(page); const after = await rects(page,'narrow');
      await shot(page, engine + '-layout', qa('layout'));
      await page.setViewportSize({ width:320, height:800 }); await page.locator(qa('toggle-large')).click();
      await shot(page, engine + '-320-large', qa('layout'));
      const narrow = await rects(page,'narrow'), viewport = await page.evaluate(() => ({ innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth }));
      await page.setViewportSize({ width:1280,height:1000 }); return { before,after,narrow,viewport, nested:await rects(page,'nested') };
    });
    if (engine === 'chromium') {
      await check('chromium:story-read', async () => {
        const entries = await (await page.request.get('http://127.0.0.1:6106/index.json')).json();
        const stories = Object.values(entries.entries).filter(x => x.title === 'Components/Switch' && x.type === 'story');
        for (const id of ['components-switch--playground','components-switch--selected-icon','components-switch--both-icons']) {
          await page.goto('http://127.0.0.1:6106/iframe.html?id=' + id + '&viewMode=story&globals=a11y.manual:!true');
          await page.getByRole('switch').first().waitFor(); await settle(page); await shot(page,id);
        }
        return stories.map(x=>({ id:x.id,name:x.name }));
      });
      await check('chromium:axe', async () => { await load(page); return (await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations; });
      await check('chromium:forced-colors', async () => { await page.emulateMedia({ forcedColors:'active' }); await load(page); await page.locator(qa('plain')).focus(); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab'); await shot(page,'chromium-forced-colors',qa('core')); const g = await rects(page,'plain'); const enabled = await page.evaluate(()=>matchMedia('(forced-colors: active)').matches); await page.emulateMedia({forcedColors:'none'}); return { enabled,g }; });
      await check('chromium:overlay-integration', async () => { await load(page); await page.locator(qa('open-dialog')).click(); await page.locator(qa('dialog-switch')).click(); await page.locator(qa('popover-trigger')).click(); await page.locator(qa('popover-switch')).click(); await shot(page,'chromium-nested-overlay'); await page.setViewportSize({width:390,height:740}); await page.locator(qa('popover-switch')).click(); await shot(page,'chromium-nested-overlay-resize'); const s = await state(page); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await page.setViewportSize({width:1280,height:1000}); return s; });
    }
    await context.close(); await browser.close();
    return { version: results.browsers[engine] };
  });
}
await save();
console.log(JSON.stringify({ browsers:results.browsers, checks: results.checks.map(({name,status,error})=>({name,status,error})), console:results.console },null,2));
