import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const base = new URL('./', import.meta.url).pathname;
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu/harness.html';
const records = [];
const errors = [];
const checks = [];
const versions = {};
const check = (id, name, actual, expected = true) => checks.push({ id, name, pass: JSON.stringify(actual) === JSON.stringify(expected), actual, expected });
const save = async () => writeFile(`${base}audit-results.json`, JSON.stringify({ versions, checks, records, errors }, null, 2));
const sleep = (page, ms = 850) => page.waitForTimeout(ms);
const snapshot = (page) => page.evaluate(() => {
  const box = (element) => {
    if (!element) return null;
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, right: rect.right, bottom: rect.bottom, visibility: style.visibility, display: style.display, opacity: style.opacity, scrollTop: element.scrollTop, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth, scrollHeight: element.scrollHeight, clientHeight: element.clientHeight, color: style.color, background: style.backgroundColor, outline: style.outline, theme: element.closest('[data-md3-theme]')?.getAttribute('data-color-scheme') };
  };
  const toggle = document.querySelector('#fab-toggle');
  const popup = document.querySelector('[data-testid="popup"]');
  const toggleRect = toggle?.getBoundingClientRect();
  const hit = toggleRect ? document.elementFromPoint(toggleRect.x + toggleRect.width / 2, toggleRect.y + toggleRect.height / 2) : null;
  return { marker: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'), dir: document.querySelector('[data-testid="subject"]')?.getAttribute('dir'), size: document.querySelector('[data-testid="subject"]')?.getAttribute('data-fab-size'), wrapper: box(document.querySelector('[data-testid="subject"]')), toggle: box(toggle), expanded: toggle?.getAttribute('aria-expanded'), label: toggle?.getAttribute('aria-label'), type: toggle?.getAttribute('type'), haspopup: toggle?.getAttribute('aria-haspopup'), popup: box(popup), popupName: popup?.getAttribute('aria-label'), popupSide: popup?.getAttribute('data-side'), active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.id || document.activeElement?.tagName, hitToggle: hit === toggle || Boolean(toggle?.contains(hit)), rows: [...document.querySelectorAll('[data-testid="popup"] [role="menuitem"]')].map(row => ({ text: row.innerText, disabled: row.getAttribute('aria-disabled'), ...box(row), body: box(row.querySelector('[data-md3-menu-item-body]')), icon: box(row.querySelector('svg')), textBox: box(row.querySelector('[data-md3-list-primary]')) })), events: window.qaEvents, refs: window.qaRefs, pageOverflow: document.documentElement.scrollWidth > innerWidth + 1, viewport: { width: innerWidth, height: innerHeight }, running: [...document.getAnimations()].filter(a => a.playState === 'running').map(a => ({ property: a.transitionProperty || a.animationName, target: a.effect?.target?.getAttribute('data-testid') || a.effect?.target?.tagName })) };
});
async function go(page, query = '', viewport = { width: 1000, height: 800 }) {
  await page.setViewportSize(viewport);
  await page.goto(`${url}?${query}`);
  await page.locator('[data-harness-version="fab-menu-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
}
async function shot(page, name) {
  await page.screenshot({ path: `${base}${name}.png`, animations: 'allow' });
}
async function step(name, callback) {
  try { await callback(); } catch (error) { errors.push({ name, error: String(error), stack: error.stack }); }
  await save();
}
const adapter = { outputDir: base, outputPath: (name) => `${base}${name}`, attach: async () => {} };

for (const [engine, browserType] of Object.entries({ chromium, firefox, webkit })) {
  await mkdir(`/private/tmp/react-md3e-qa-firefox-fab-menu`, { recursive: true });
  const browser = await browserType.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-fab-menu' } } : {});
  versions[engine] = browser.version();
  const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, locale: 'en-US', timezoneId: 'UTC', recordVideo: { dir: `${base}videos`, size: { width: 1000, height: 800 } } });
  const page = await context.newPage();
  page.on('pageerror', error => errors.push({ engine, kind: 'pageerror', error: String(error) }));
  page.on('console', message => { if (message.type() === 'error') errors.push({ engine, kind: 'console', error: message.text() }); });

  for (const config of (engine === 'chromium'
    ? [{ size: 'regular', dir: 'ltr', motion: 'expressive' }, { size: 'medium', dir: 'ltr', motion: 'expressive' }, { size: 'large', dir: 'ltr', motion: 'expressive' }, { size: 'large', dir: 'rtl', motion: 'expressive' }, { size: 'large', dir: 'ltr', motion: 'standard' }]
    : [{ size: 'large', dir: 'ltr', motion: 'expressive' }, { size: 'large', dir: 'rtl', motion: 'standard' }])) {
    const name = `${engine}-${config.size}-${config.dir}-${config.motion}`;
    await step(name, async () => {
      await go(page, new URLSearchParams(config).toString());
      const before = await snapshot(page);
      const recording = await recordMotion(page, { wrapper: '[data-testid="subject"]', toggle: '#fab-toggle', popup: '[data-testid="popup"]', first: '[data-testid="action-0"]', last: '[data-testid="action-5"]', icon: '[data-testid="action-0"] svg', before: '#before' });
      await page.locator('#fab-toggle').click();
      await sleep(page, 950);
      const motion = await recording.stop(adapter, `${name}-enter`);
      const opened = await snapshot(page);
      const rules = [
        { id: 'corner-top', kind: 'relative', target: 'toggle', other: 'wrapper', metric: 'y', min: 0, max: 0 },
        { id: 'corner-trailing', kind: 'relative', target: 'toggle', other: 'wrapper', metric: config.dir === 'rtl' ? 'x' : 'right', min: 0, max: 0 },
        { id: 'popup-viewport', kind: 'containment', target: 'popup', boundary: 'viewport' },
        { id: 'popup-close-gap', kind: 'gap', target: 'popup', other: 'toggle', axis: 'y', min: 0, max: 20 },
        { id: 'glyph-width', kind: 'range', target: 'icon', metric: 'width', min: 24, max: 24 },
        { id: 'glyph-height', kind: 'range', target: 'icon', metric: 'height', min: 24, max: 24 },
      ];
      const spatial = analyzeSpatialConstraints(motion, rules, { tolerancePx: 1, maxFrameGapMs: 50, minSamples: 8 });
      const unique = (key, metric) => [...new Set(motion.frames.flatMap(f => f.elements[key]?.rendered ? [Math.round(f.elements[key][metric] * 100) / 100] : []))];
      const firstWidths = unique('first', 'width');
      const toggleWidths = unique('toggle', 'width');
      await shot(page, `${name}-open`);
      const exitRecording = await recordMotion(page, { wrapper: '[data-testid="subject"]', toggle: '#fab-toggle', popup: '[data-testid="popup"]', first: '[data-testid="action-0"]', last: '[data-testid="action-5"]', icon: '[data-testid="action-0"] svg' });
      await page.keyboard.press('Escape');
      await sleep(page, 950);
      const exitMotion = await exitRecording.stop(adapter, `${name}-exit`);
      const exitSpatial = analyzeSpatialConstraints(exitMotion, rules, { tolerancePx: 1, maxFrameGapMs: 50, minSamples: 8 });
      const closed = await snapshot(page);
      check('FM-01', `${name} wrapper closed size`, Math.round(before.wrapper.width), { regular: 56, medium: 80, large: 96 }[config.size]);
      check('FM-01', `${name} expanded size`, Math.round(opened.toggle.width), 56);
      check('FM-01', `${name} reserved footprint`, Math.abs(before.wrapper.y - opened.wrapper.y) <= 1 && before.wrapper.width === opened.wrapper.width);
      check('FM-02', `${name} spatial violations`, spatial.violations.length, 0);
      check('FM-03', `${name} close hit`, opened.hitToggle);
      check('FM-03', `${name} final gap`, Math.abs(opened.toggle.y - opened.popup.bottom - 8) <= 1);
      check('FM-06', `${name} first width intermediate poses`, firstWidths.length >= 5);
      check('FM-06', `${name} sampling`, spatial.samplingAdequate);
      check('FM-07', `${name} completed exit`, closed.expanded, 'false');
      records.push({ name, before, opened, closed, spatial, exitSpatial, firstWidths, toggleWidths, enterFrames: motion.frames.length, exitFrames: exitMotion.frames.length, enterStart: motion.frames[0].time, enterEnd: motion.frames.at(-1).time });
    });
  }

  await step(`${engine}-keyboard`, async () => {
    await go(page);
    await page.locator('#fab-toggle').press('Enter');
    await sleep(page);
    const sequence = [await snapshot(page)];
    for (const key of ['ArrowDown', 'ArrowDown', 'Enter', 'ArrowDown', 'Enter', 'Home', 'End', 'f', 'Escape']) {
      await page.keyboard.press(key);
      await page.waitForTimeout(key === 'Escape' ? 850 : 80);
      sequence.push({ key, ...(await snapshot(page)) });
    }
    check('FM-13', `${engine} Enter focuses first`, sequence[0].active, 'action-0');
    check('FM-13', `${engine} disabled focus`, sequence[2].active, 'action-2');
    check('FM-13', `${engine} disabled no activation`, sequence[3].events.filter(e => e.kind === 'action').length, 0);
    check('FM-13', `${engine} canceled action stays open`, sequence[5].expanded, 'true');
    check('FM-13', `${engine} Escape focus return`, sequence.at(-1).active, 'fab-toggle');
    await page.locator('#fab-toggle').press('ArrowUp');
    await sleep(page);
    const up = await snapshot(page);
    check('FM-13', `${engine} ArrowUp focuses last`, up.active, 'action-5');
    await page.keyboard.press('Tab');
    await sleep(page);
    const tab = await snapshot(page);
    check('FM-13', `${engine} Tab dismiss`, tab.expanded, 'false');
    records.push({ name: `${engine}-keyboard`, sequence, up, tab });
  });

  await step(`${engine}-short-rtl`, async () => {
    await go(page, 'size=large&dir=rtl&long=1', { width: 320, height: 256 });
    await page.locator('#fab-toggle').press('ArrowDown');
    await sleep(page);
    const first = await snapshot(page);
    await shot(page, `${engine}-short-rtl-first`);
    await page.keyboard.press('End');
    await page.waitForTimeout(200);
    const last = await snapshot(page);
    await shot(page, `${engine}-short-rtl-last`);
    check('FM-04', `${engine} short first focus`, first.active, 'action-0');
    check('FM-04', `${engine} short last focus`, last.active, 'action-5');
    check('FM-04', `${engine} short scroll`, last.popup.scrollTop > 0);
    check('FM-04', `${engine} close unobstructed`, last.hitToggle);
    check('FM-04', `${engine} no horizontal page overflow`, last.pageOverflow, false);
    await page.locator('#fab-toggle').click();
    await sleep(page);
    check('FM-14', `${engine} short real close`, (await snapshot(page)).expanded, 'false');
    records.push({ name: `${engine}-short-rtl`, first, last });
  });

  await step(`${engine}-reduced`, async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await go(page, 'size=large&scheme=dark&color=tertiary&count=2');
    const recording = await recordMotion(page, { wrapper: '[data-testid="subject"]', toggle: '#fab-toggle', popup: '[data-testid="popup"]' });
    await page.locator('#fab-toggle').press('ArrowDown');
    await page.waitForTimeout(110);
    const opened = await snapshot(page);
    await shot(page, `${engine}-reduced-dark`);
    const motion = await recording.stop(adapter, `${engine}-reduced`);
    const spatial = analyzeSpatialConstraints(motion, [{ id: 'corner-top', kind: 'relative', target: 'toggle', other: 'wrapper', metric: 'y', min: 0, max: 0 }, { id: 'popup-viewport', kind: 'containment', target: 'popup', boundary: 'viewport' }], { tolerancePx: 1, maxFrameGapMs: 50, minSamples: 2 });
    check('FM-08', `${engine} reduced finite animations`, opened.running.filter(a => !/ripple|ink/i.test(a.property)).length, 0);
    check('FM-08', `${engine} reduced spatial`, spatial.violations.length, 0);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(130);
    const chosen = await snapshot(page);
    check('FM-08', `${engine} reduced activation`, chosen.events.filter(e => e.kind === 'action').length, 1);
    check('FM-08', `${engine} reduced dismissal`, chosen.expanded, 'false');
    records.push({ name: `${engine}-reduced`, opened, chosen, spatial });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  if (engine === 'chromium') {
    for (const mode of ['held-closed', 'held-open', 'veto-open-false', 'veto-open-prevent', 'veto-close-false', 'veto-close-prevent', 'tracked']) {
      await step(mode, async () => {
        await go(page, `mode=${mode}&count=2`);
        await sleep(page, 300);
        await page.locator('#fab-toggle').click();
        await sleep(page);
        const afterClick = await snapshot(page);
        if (mode.startsWith('veto-close') || mode === 'tracked') {
          await page.keyboard.press('Escape');
          await sleep(page);
        }
        const afterEscape = await snapshot(page);
        if (['held-closed','veto-open-false','veto-open-prevent'].includes(mode)) check('FM-11', `${mode} retained closed`, afterClick.expanded, 'false');
        if (mode === 'held-open' || mode.startsWith('veto-close')) check('FM-11', `${mode} retained open`, afterEscape.expanded, 'true');
        if (mode === 'tracked') check('FM-10', `${mode} close`, afterEscape.expanded, 'false');
        records.push({ name: mode, afterClick, afterEscape });
      });
    }

    await step('semantics-axe', async () => {
      await go(page, 'popupName=1&count=2');
      await page.locator('#fab-toggle').press('Space');
      await sleep(page);
      const opened = await snapshot(page);
      const axe = await new AxeBuilder({ page }).analyze();
      await writeFile(`${base}axe-open.json`, JSON.stringify(axe, null, 2));
      check('FM-15', 'toggle type button', opened.type, 'button');
      check('FM-15', 'toggle menu semantics', opened.haspopup, 'menu');
      check('FM-15', 'popup naming override', opened.popupName, 'Custom action popup');
      check('FM-15', 'native refs', opened.refs, { wrapper: 'DIV', toggle: 'BUTTON' });
      check('FM-15', 'no form submit', opened.events.filter(e => e.kind === 'submit').length, 0);
      await shot(page, 'chromium-keyboard-focus');
      await page.keyboard.press('Escape');
      await sleep(page);
      const closedAxe = await new AxeBuilder({ page }).analyze();
      await writeFile(`${base}axe-closed.json`, JSON.stringify(closedAxe, null, 2));
      records.push({ name: 'semantics-axe', opened, violations: axe.violations.map(v => ({id:v.id,impact:v.impact,nodes:v.nodes.map(n => ({html:n.html,target:n.target,failureSummary:n.failureSummary}))})), closedViolations: closedAxe.violations.map(v=>v.id) });
    });

    for (const scheme of ['light','dark']) for (const color of ['primary','secondary','tertiary']) {
      await step(`theme-${scheme}-${color}`, async () => {
        await go(page, `scheme=${scheme}&color=${color}&count=2&lowered=1`);
        await page.locator('#fab-toggle').press('ArrowDown'); await sleep(page);
        await shot(page, `theme-${scheme}-${color}`);
        records.push({ name: `theme-${scheme}-${color}`, ...(await snapshot(page)) });
      });
    }

    await step('forced-colors', async () => {
      await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
      await go(page, 'count=2');
      await page.locator('#fab-toggle').press('ArrowDown'); await sleep(page, 150);
      await shot(page, 'forced-colors-focus');
      records.push({ name: 'forced-colors', ...(await snapshot(page)) });
      await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' });
    });

    await step('responsive-text', async () => {
      await go(page, 'long=1');
      await page.locator('#fab-toggle').press('ArrowDown'); await sleep(page);
      const sequence = [];
      for (const viewport of [{width:320,height:568},{width:568,height:256},{width:1280,height:800}]) {
        await page.setViewportSize(viewport); await page.waitForTimeout(250);
        sequence.push(await snapshot(page));
        await shot(page, `resize-${viewport.width}-${viewport.height}`);
      }
      await page.evaluate(() => document.querySelector('[data-harness-version]').classList.add('text-scale'));
      await page.waitForTimeout(250); await shot(page, 'large-text');
      records.push({ name: 'responsive-text', sequence, enlarged: await snapshot(page) });
    });

    for (const customPortal of [false,true]) await step(`constrained-${customPortal}`, async () => {
      await go(page, `parent=constrained&size=medium&count=2${customPortal?'&customPortal=1':''}`);
      await page.locator('#fab-toggle').scrollIntoViewIfNeeded();
      await page.locator('#fab-toggle').click(); await sleep(page);
      const before = await snapshot(page);
      await page.locator('[data-testid="scroll-parent"]').evaluate(el => {el.scrollTop -= 40;});
      await page.waitForTimeout(200);
      const after = await snapshot(page);
      await shot(page, `constrained-${customPortal}`);
      await page.locator('[data-testid="action-1"]').click(); await sleep(page);
      const chosen = await snapshot(page);
      check('FM-16', `constrained ${customPortal} action`, chosen.events.filter(e=>e.kind==='action').length,1);
      records.push({ name: `constrained-${customPortal}`, before, after, chosen });
    });

    for (const nested of ['dialog','popover']) await step(`nested-${nested}`, async () => {
      await go(page, `${nested}=1&count=2&parent=nested`);
      if (nested === 'popover') await page.getByTestId('parent-popover-toggle').click();
      await sleep(page, 400);
      await page.locator('#fab-toggle').press('ArrowDown'); await sleep(page);
      const before = await snapshot(page);
      await shot(page, `nested-${nested}`);
      await page.keyboard.press('Escape'); await sleep(page);
      const after = await snapshot(page);
      check('FM-17', `${nested} menu Escape first`, after.expanded, 'false');
      check('FM-17', `${nested} no parent close`, after.events.filter(e=>e.kind==='parent-close').length,0);
      await page.locator('#fab-toggle').click(); await sleep(page);
      await page.locator('[data-testid="action-0"]').click(); await sleep(page);
      records.push({ name: `nested-${nested}`, before, after, chosen:await snapshot(page) });
    });

    await step('action-dialog', async () => {
      await go(page, 'resultDialog=1&count=2');
      await page.locator('#fab-toggle').press('ArrowDown'); await sleep(page);
      await page.keyboard.press('Enter'); await sleep(page);
      const active = await page.evaluate(()=>({active:document.activeElement?.outerHTML,dialogs:[...document.querySelectorAll('[role="dialog"]')].map(el=>({text:el.innerText,hidden:getComputedStyle(el).visibility}))}));
      await shot(page, 'action-result-dialog');
      records.push({ name:'action-dialog',active,...await snapshot(page) });
    });

    await step('rapid-and-dynamic', async () => {
      await go(page);
      const recording=await recordMotion(page,{wrapper:'[data-testid="subject"]',toggle:'#fab-toggle',popup:'[data-testid="popup"]',first:'[data-testid="action-0"]'});
      for(let i=0;i<4;i++) {
        await page.locator('#fab-toggle').press('ArrowDown'); await page.waitForTimeout(50);
        await page.keyboard.press('Escape'); await page.waitForTimeout(45);
      }
      await page.locator('#fab-toggle').press('ArrowDown'); await sleep(page);
      const reopened=await snapshot(page);
      await page.evaluate(()=>window.qaSetExtra(false)); await page.waitForTimeout(150);
      await page.keyboard.press('End');
      const dynamic=await snapshot(page);
      const motion=await recording.stop(adapter,'rapid');
      check('FM-07','rapid final state',reopened.expanded,'true');
      check('FM-12','dynamic item count',dynamic.rows.length,5);
      records.push({name:'rapid-and-dynamic',reopened,dynamic,frames:motion.frames.length,truncated:motion.truncated});
    });

    await step('disabled', async () => {
      await go(page,'disabled=1&count=2');
      await page.locator('#fab-toggle').press('Enter'); await sleep(page,150);
      records.push({name:'disabled',...await snapshot(page)});
      check('FM-12','disabled retains closed',(await snapshot(page)).expanded,'false');
    });

    await step('production-next', async () => {
      const response=await page.request.get('http://127.0.0.1:3100/fabs');
      const html=await response.text();
      await writeFile(`${base}next-fabs-server.html`,html);
      await page.goto('http://127.0.0.1:3100/fabs');
      const toggle=page.getByTestId('server-fab-menu').getByRole('button');
      await toggle.scrollIntoViewIfNeeded();
      await toggle.press('ArrowDown'); await sleep(page);
      const focus=await page.evaluate(()=>document.activeElement?.textContent);
      await page.keyboard.press('Escape'); await sleep(page);
      check('FM-18','Next server includes root',html.includes('server-fab-menu'));
      check('FM-18','Next hydrated keyboard focus',focus?.trim(),'Server document');
      records.push({name:'production-next',status:response.status(),focus,serverToggle:html.includes('aria-label="Server create actions"')});
    });
  }
  const video = page.video();
  await context.close();
  const videoPath = await video.path();
  records.push({name:`${engine}-native-video`,path:videoPath});
  await browser.close();
  await save();
}

await step('emulated-touch', async () => {
  const browser=await chromium.launch();
  const context=await browser.newContext({viewport:{width:360,height:640},hasTouch:true,isMobile:true,deviceScaleFactor:1});
  const page=await context.newPage();
  await go(page,'size=large&count=2',{width:360,height:640});
  await page.locator('#fab-toggle').tap(); await sleep(page);
  const opened=await snapshot(page);
  await page.locator('[data-testid="action-1"]').tap(); await sleep(page);
  const chosen=await snapshot(page);
  await shot(page,'touch-selected');
  check('FM-14','touch opens',opened.expanded,'true');
  check('FM-14','touch single action',chosen.events.filter(e=>e.kind==='action').length,1);
  check('FM-14','touch dismiss',chosen.expanded,'false');
  await go(page,'long=1',{width:320,height:256});
  await page.locator('#fab-toggle').tap(); await sleep(page);
  const short=await snapshot(page);
  await page.locator('[data-testid="popup"]').evaluate(el=>{el.scrollTop=el.scrollHeight;});
  await page.locator('#fab-toggle').tap(); await sleep(page);
  const closed=await snapshot(page);
  check('FM-14','touch short closes',closed.expanded,'false');
  records.push({name:'emulated-touch',opened,chosen,short,closed});
  await context.close();await browser.close();
});
await save();
console.log(JSON.stringify({versions,checks:checks.length,failed:checks.filter(x=>!x.pass),errors,records:records.length},null,2));
