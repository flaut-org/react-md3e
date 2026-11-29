import { chromium, firefox, webkit } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.resolve('test-results/ui-review/2026-11-28/tab');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab/harness-v2.html';
const engines = { chromium, firefox, webkit };
const only = process.argv[2];
const checks = [];
const add = (name, expected, actual, pass) => checks.push({ name, expected, actual, pass });
await mkdir(path.join(dir, 'videos'), { recursive: true });
await mkdir('/private/tmp/react-md3e-qa-firefox-tab', { recursive: true });
const adapter = { outputDir: dir, outputPath: (name) => path.join(dir, name), attach: async () => {} };
const sleep = (page, ms = 250) => page.waitForTimeout(ms);

async function snapshot(page) {
  return page.evaluate(() => ({
    viewport: { innerWidth, clientWidth: document.documentElement.clientWidth, scrollX, scrollY },
    version: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),
    active: document.activeElement?.id || document.activeElement?.tagName,
    events: window.qa?.events,
    refs: window.qa?.refs,
    tabs: [...document.querySelectorAll('[role=tab]')].map((n) => {
      const s = getComputedStyle(n); const label = n.querySelector('[data-md3-tab-label]'); const content = n.querySelector('[data-md3-tab-content]'); const icon = content?.firstElementChild?.matches('[data-md3-tab-label]') ? null : content?.firstElementChild;
      return { id: n.id, tag: n.tagName, type: n.getAttribute('type'), text: n.textContent, selected: n.getAttribute('aria-selected'), disabled: n.getAttribute('aria-disabled'), nativeDisabled: n.matches(':disabled'), hidden: n.hidden, tabIndex: n.tabIndex, controls: n.getAttribute('aria-controls'), controlsResolves: !!document.getElementById(n.getAttribute('aria-controls') || ''), rect: n.getBoundingClientRect().toJSON(), style: { display: s.display, color: s.color, fontSize: s.fontSize, fontWeight: s.fontWeight, lineHeight: s.lineHeight, direction: s.direction, transition: s.transition }, label: label && { rect: label.getBoundingClientRect().toJSON(), text: label.textContent, scrollWidth: label.scrollWidth, clientWidth: label.clientWidth }, content: content?.getBoundingClientRect().toJSON(), icon: icon?.getBoundingClientRect().toJSON(), hit: (() => { const r = n.getBoundingClientRect(); const hit = document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return !!hit && (hit === n || n.contains(hit)); })() };
    }),
    panels: [...document.querySelectorAll('[role=tabpanel]')].map(n => ({ id: n.id, hidden: n.hidden, labelledby: n.getAttribute('aria-labelledby'), labelledbyResolves: !!document.getElementById(n.getAttribute('aria-labelledby') || ''), text: n.textContent })),
    forcedColors: { media: matchMedia('(forced-colors: active)').matches, adjustment: CSS.supports('forced-color-adjust', 'none') },
  }));
}

async function go(page, scene, query = '') {
  await page.goto(`${base}?scene=${scene}${query}`, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-harness-version="tab-v2"]').waitFor();
  await page.evaluate(() => document.fonts.ready); await sleep(page, 180);
  const version = await page.locator('[data-harness-version]').getAttribute('data-harness-version');
  if (version !== 'tab-v2') { throw new Error(`Stale harness ${version}`); }
}

async function clickCenter(page, id) {
  const r = await page.locator(`#${id}`).boundingBox();
  if (r) { await page.mouse.click(r.x + r.width/2, r.y + r.height/2); }
}

for (const [name, engine] of Object.entries(engines)) {
  if (only && only !== name) { continue; }
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-tab' } } : {}) });
  const data = { name, version: browser.version(), startedAt: new Date().toISOString(), console: [], observations: {}, checks: [] };
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  page.on('console', m => { if (['error','warning'].includes(m.type())) { data.console.push({ type: m.type(), text: m.text(), url: page.url() }); } });
  page.on('pageerror', e => data.console.push({ type: 'pageerror', text: e.message, url: page.url() }));
  try {
    await go(page, 'basic');
    await page.locator('#basic-before').focus(); await page.keyboard.press('Tab');
    const keyboardInitial = await snapshot(page);
    if (name === 'webkit' && keyboardInitial.active !== 'basic-one') {
      await page.locator('#basic-before').focus(); await page.keyboard.press('Alt+Tab');
      data.observations.webkitOptionEntry = await snapshot(page);
    }
    add(`${name} keyboard-first entry`, 'basic-one', (await snapshot(page)).active, (await snapshot(page)).active === 'basic-one');
    await page.keyboard.press('ArrowRight'); data.observations.arrow = await snapshot(page);
    await page.keyboard.press('Enter'); data.observations.enter = await snapshot(page);
    await page.keyboard.press('Tab'); data.observations.keyboardExit = await snapshot(page);
    await page.keyboard.press('Shift+Tab'); data.observations.keyboardReentry = await snapshot(page);
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter'); data.observations.disabledKey = await snapshot(page);
    await page.keyboard.press('Home'); await page.keyboard.press('End'); await page.keyboard.press('Space'); data.observations.endSpace = await snapshot(page);
    await page.keyboard.press('Tab'); data.observations.endExit = await snapshot(page);
    await go(page, 'basic');
    await page.locator('#basic-two').click(); data.observations.pointerFirst = await snapshot(page);
    await page.keyboard.press('Tab'); data.observations.pointerExit = await snapshot(page);
    await page.keyboard.press('Shift+Tab'); data.observations.pointerReentry = await snapshot(page);
    await clickCenter(page,'basic-three'); data.observations.disabledPointer = await snapshot(page);
    await page.locator('#basic-four').click(); await sleep(page,50); data.observations.disableRipple = { snapshot: await snapshot(page), inkCount: await page.locator('#basic-four [data-md3-ripple-ink]').count() };
    await sleep(page,500);
    data.observations.basicAxe = await new AxeBuilder({ page }).analyze();
    if (name === 'chromium') { await page.screenshot({ path: path.join(dir, 'chromium-basic-keyboard-pointer.png'), animations: 'allow' }); }

    await go(page, 'cancellation');
    await page.locator('#held-two').click(); data.observations.controlledHeld = await snapshot(page);
    await page.locator('#click-prevent-two').click(); data.observations.clickPrevent = await snapshot(page);
    await page.locator('#click-prevent-three').click(); data.observations.clickAfterPrevent = await snapshot(page);
    await page.locator('#focus-prevent-one').click(); await page.keyboard.press('ArrowRight'); data.observations.focusPrevent = await snapshot(page);
    await page.keyboard.press('ArrowRight'); data.observations.focusAfterPrevent = await snapshot(page);

    await go(page,'natives');
    data.observations.nativeInitial = await snapshot(page);
    data.observations.hiddenNative = await page.locator('#hidden-native').evaluate(n=>({ hidden: n.hidden, display: getComputedStyle(n).display, rect: n.getBoundingClientRect().toJSON(), clientRects: n.getClientRects().length }));
    await page.screenshot({ path: path.join(dir, `${name}-native-hidden-fieldset.png`), fullPage: true, animations: 'allow' });
    await clickCenter(page,'hidden-tab'); data.observations.hiddenAfterClick = await snapshot(page);
    await clickCenter(page,'fieldset-native'); await clickCenter(page,'fieldset-tab-b'); data.observations.disabledFieldset = await snapshot(page);
    await page.locator('#legend-native').click(); await page.locator('#legend-tab-b').click(); data.observations.legendException = await snapshot(page);
    await page.locator('#form-two').click(); data.observations.formSelection = await snapshot(page);
    await page.locator('#native-submit').click(); data.observations.formSubmit = await snapshot(page);

    await go(page,'presentation');
    data.observations.presentation = await snapshot(page);
    data.observations.presentationAxe = await new AxeBuilder({ page }).analyze();
    await page.screenshot({ path: path.join(dir, `${name}-presentation-light.png`), fullPage:true, animations:'allow' });
    if (name === 'chromium') {
      await go(page,'presentation','&scheme=dark&brand=forest');
      await page.screenshot({ path:path.join(dir,'chromium-presentation-forest-dark.png'),fullPage:true,animations:'allow' }); data.observations.dark = await snapshot(page);
      data.observations.darkAxe = await new AxeBuilder({page}).analyze();
      await go(page,'presentation','&brand=expressive&big&width=280&dir=rtl');
      await page.screenshot({path:path.join(dir,'chromium-presentation-rtl-big-narrow.png'),fullPage:true,animations:'allow'}); data.observations.largeRtl = await snapshot(page);
    }
    await page.setViewportSize({width:320,height:700}); await go(page,'presentation','&width=288&dir=rtl');
    data.observations.compactRtl = await snapshot(page);
    await page.screenshot({path:path.join(dir,`${name}-compact-rtl.png`),fullPage:true,animations:'allow'});
    await page.setViewportSize({width:1280,height:900});

    for (const dirn of ['ltr','rtl']) {
      await go(page,'scroll',`&width=320&dir=${dirn}`);
      await page.locator('#outer-scroll').evaluate(n=>n.scrollTop=40);
      await page.locator('#scroll-0').click(); const before = await snapshot(page);
      await page.keyboard.press('End'); await page.keyboard.press('Enter'); await sleep(page,300);
      const after = await snapshot(page);
      const geometry = await page.locator('#scroll-list').evaluate(n=>({ scrollLeft:n.scrollLeft,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,outerScrollTop:document.querySelector('#outer-scroll').scrollTop,windowScrollY:scrollY,active:document.activeElement?.id,list:n.getBoundingClientRect().toJSON(),target:document.activeElement?.getBoundingClientRect().toJSON() }));
      data.observations[`scroll-${dirn}`] = { before,after,geometry };
      await page.screenshot({path:path.join(dir,`${name}-scroll-${dirn}-last.png`),animations:'allow'});
      await page.setViewportSize({width:320,height:700}); await sleep(page,200); await page.keyboard.press(dirn==='rtl'?'ArrowRight':'ArrowLeft'); await page.keyboard.press('Enter'); data.observations[`resize-${dirn}`]=await snapshot(page);
      await page.setViewportSize({width:1280,height:900});
    }

    for (const mode of ['generated','tab','panel','both']) {
      await go(page,'relations',`&relation=${mode}`); const initial=await snapshot(page);
      const accessibility = await new AxeBuilder({page}).analyze();
      data.observations[`relations-${mode}`] = { initial, violations:accessibility.violations, aria: await page.locator('#relation-root').ariaSnapshot() };
    }

    await go(page,'nested'); await page.locator('#open-dialog').click(); await page.locator('#open-popover').click(); await page.locator('#nested-two').click(); await sleep(page,300);
    data.observations.nested = {snapshot:await snapshot(page), dialogVisible:await page.getByRole('dialog',{name:'Tab integration',exact:true}).isVisible(),popoverVisible:await page.getByRole('dialog',{name:'Nested tab choices'}).isVisible()};
    await page.screenshot({path:path.join(dir,`${name}-nested-overlay.png`),animations:'allow'});
    await page.keyboard.press('Escape'); await page.keyboard.press('Escape');

    await go(page,'motion'); await page.emulateMedia({forcedColors:'active'});
    await page.locator('#motion-before').focus();await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');await sleep(page,550);
    data.observations.forced = await snapshot(page);
    data.observations.forcedNative = await page.evaluate(()=>{ const n=document.createElement('button');n.textContent='Native forced color control';n.style.cssText='color:rgb(230,10,10);background-color:rgb(10,230,10);';document.body.append(n);const s=getComputedStyle(n);const a={color:s.color,background:s.backgroundColor,supports:CSS.supports('forced-color-adjust','none'),media:matchMedia('(forced-colors:active)').matches};n.remove();return a;});
    await page.screenshot({path:path.join(dir,`${name}-forced-focus.png`),animations:'allow'});
    await page.emulateMedia({forcedColors:'none'});

    // Actual real-clock motion, with no concurrent screenshots during recording.
    for (const reduced of [false,true]) {
      const motionContext=await browser.newContext({viewport:{width:900,height:560},deviceScaleFactor:1,reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:path.join(dir,'videos'),size:{width:900,height:560}}});
      const mp=await motionContext.newPage();await go(mp,'motion','&width=720');
      const targets={row:'#motion-list',tab:'#motion-a',label:'#motion-a [data-md3-tab-label]',focus:'#motion-a [data-md3-tab-focus-ring]',indicator:'#motion-list > [data-md3-tab-indicator]'};
      const key=`${name}-${reduced?'reduced':'normal'}`;
      await mp.locator('#motion-before').focus();
      const recorder=await recordMotion(mp,targets,240);
      await mp.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');await sleep(mp,650);
      await mp.locator('#motion-b').click();await sleep(mp,90);await mp.locator('#motion-c').click();await sleep(mp,90);await mp.locator('#motion-b').click();await sleep(mp,650);
      const recording=await recorder.stop(adapter,`${key}-motion`);
      const rules=[{id:'TAB-08-label-contained',kind:'containment',target:'label',boundary:'tab'},{id:'TAB-08-focus-contained',kind:'containment',target:'focus',boundary:'tab'},{id:'TAB-09-indicator-contained',kind:'containment',target:'indicator',boundary:'row'},{id:'TAB-09-indicator-bottom',kind:'attachment',target:'indicator',boundary:'row',edge:'bottom'},{id:'TAB-09-indicator-height',kind:'range',target:'indicator',metric:'height',min:3,max:3}];
      const first=recording.frames[0].elements;
      for(const metric of ['x','y','width','height']){for(const target of ['tab','label']){rules.push({id:`TAB-08-${target}-${metric}`,kind:'range',target,metric,min:first[target][metric],max:first[target][metric]});}}
      const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:3});
      const poses=[...new Set(recording.frames.map(f=>f.elements.indicator?.x.toFixed(2)))];
      data.observations[key]={analysis,frameCount:recording.frames.length,distinctIndicatorX:poses.length,poses,snapshot:await snapshot(mp),focusStyles:await mp.locator('#motion-a [data-md3-tab-focus-ring]').evaluate(n=>({rect:n.getBoundingClientRect().toJSON(),border:getComputedStyle(n).borderWidth,animation:getComputedStyle(n).animation}))};
      await mp.screenshot({path:path.join(dir,`${key}-settled.png`),animations:'allow'});
      const video=mp.video();await motionContext.close();const videoPath=await video.path();data.observations[key].video=path.relative(process.cwd(),videoPath);
    }
    data.checks=checks.filter(c=>c.name.startsWith(name));
  } catch(error) { data.error={message:error.message,stack:error.stack,url:page.url()};console.error(name,error.message); }
  finally{ await context.close();await browser.close();data.endedAt=new Date().toISOString();await writeFile(path.join(dir,`${name}-matrix.json`),JSON.stringify(data,null,2));console.log(JSON.stringify({name,version:data.version,error:data.error,observations:Object.keys(data.observations),console:data.console})); }
}
