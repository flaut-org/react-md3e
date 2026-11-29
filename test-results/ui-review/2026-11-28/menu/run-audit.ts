import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = resolve('test-results/ui-review/2026-11-28/menu');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu/harness.html';
await mkdir(out, { recursive: true });
const results: any = { startedAt: new Date().toISOString(), cases: [], errors: [], browsers: {}, firstUiCheckAt: null };
const save = async () => writeFile(resolve(out, 'audit-results.json'), JSON.stringify(results, null, 2));
const box = async (page: any, selector: string) => page.locator(selector).evaluate((node: HTMLElement) => {
  const b = node.getBoundingClientRect(); const s = getComputedStyle(node);
  return { x: b.x, y: b.y, width: b.width, height: b.height, right: b.right, bottom: b.bottom, scrollHeight: node.scrollHeight, clientHeight: node.clientHeight, scrollWidth: node.scrollWidth, clientWidth: node.clientWidth, bg: s.backgroundColor, display: s.display, visibility: s.visibility, font: s.fontSize, radius: s.borderRadius, focusVisible: node.matches(':focus-visible'), outline: s.outline, role: node.getAttribute('role') };
});
const state = async (page: any) => page.evaluate(() => ({ events: (window as any).qaMenu.events, active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.textContent?.slice(0, 80), expanded: document.querySelector('[data-testid=trigger]')?.getAttribute('aria-expanded'), visibleMenus: Array.from(document.querySelectorAll('[role=menu]')).filter((n: any) => n.getClientRects().length && getComputedStyle(n).visibility !== 'hidden').length, version: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version') }));
async function scenario(name: string, browserName: string, page: any, fn: () => Promise<any>) {
  try { const data = await fn(); results.cases.push({ name, browser: browserName, data }); console.log(`${browserName}: ${name}`); }
  catch (error) { results.cases.push({ name, browser: browserName, error: String(error) }); console.log(`${browserName}: ${name}: ERROR ${String(error).slice(0, 180)}`); }
  await save();
}
async function goto(page: any, params = '') {
  if (!results.firstUiCheckAt) { results.firstUiCheckAt = new Date().toISOString(); }
  await page.goto(base + params); await page.locator('[data-harness-version="menu-v1"]').waitFor(); await page.evaluate(() => document.fonts.ready);
}
async function settle(page: any) { await page.waitForTimeout(550); }
async function shot(page: any, name: string) { const file = `${name}.png`; await page.screenshot({ path: resolve(out, file), animations: 'allow', fullPage: false }); return file; }

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const ffhome = `/private/tmp/react-md3e-qa-firefox-menu`;
  if (name === 'firefox') { await mkdir(ffhome, { recursive: true }); }
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: ffhome } } : {}) });
  results.browsers[name] = browser.version();
  const context = await browser.newContext({ viewport: { width: 1000, height: 850 }, reducedMotion: 'no-preference', colorScheme: 'light', locale: 'en-US', timezoneId: 'UTC', recordVideo: { dir: resolve(out, `videos-${name}`), size: { width: 1000, height: 850 } } });
  const page = await context.newPage();
  page.on('pageerror', (e) => results.errors.push({ browser: name, page: page.url(), type: 'pageerror', text: String(e) }));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') { results.errors.push({ browser: name, page: page.url(), type: m.type(), text: m.text() }); } });

  await scenario('storybook-public-package', name, page, async () => {
    if (!results.firstUiCheckAt) { results.firstUiCheckAt = new Date().toISOString(); }
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--playground&viewMode=story'); await page.getByRole('button').first().waitFor();
    const buttons = await page.getByRole('button').allTextContents(); await page.getByRole('button').first().click(); await settle(page);
    const menus = await page.getByRole('menu').allTextContents(); const image = await shot(page, `${name}-storybook`); await page.keyboard.press('Escape'); return { buttons, menus, image };
  });
  await scenario('keyboard-lifecycle-semantics', name, page, async () => {
    await goto(page); const closed = await state(page); const before = await box(page, '[data-testid=neighbor]');
    await page.getByTestId('trigger').focus(); await page.keyboard.press('Enter'); await settle(page); const enter = await state(page);
    const aria = await page.getByRole('menu').ariaSnapshot(); const first = await box(page, '[data-testid=menu]'); const after = await box(page, '[data-testid=neighbor]');
    const focuses = [];
    for (const key of ['ArrowDown', 'Enter', 'End', 'ArrowDown', 'Home', 'b']) { await page.keyboard.press(key); focuses.push({ key, ...await state(page) }); }
    const image = await shot(page, `${name}-keyboard-focus`); await page.keyboard.press('Escape'); await settle(page); const escaped = await state(page);
    await page.keyboard.press('ArrowUp'); await settle(page); const up = await state(page); await page.keyboard.press('Tab'); await settle(page); const tab = await state(page);
    return { closed, enter, aria, surface: first, neighbor: { before, after }, focuses, escaped, up, tab, image };
  });
  await scenario('loop-false-disabled-empty', name, page, async () => {
    await goto(page, '?loop=false'); await page.getByTestId('trigger').focus(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('End'); const end = await state(page); await page.keyboard.press('ArrowDown'); const stopped = await state(page); await page.keyboard.press('Escape');
    await goto(page, '?disabled=true'); await page.getByTestId('trigger').click({ force: true }); const disabled = await state(page);
    await goto(page, '?content=empty'); await page.getByTestId('trigger').focus(); await page.keyboard.press('Enter'); await settle(page); const empty = await state(page); await page.keyboard.press('Escape'); await settle(page); const emptyExit = await state(page);
    return { end, stopped, disabled, empty, emptyExit };
  });
  await scenario('controlled-hold-external', name, page, async () => {
    await goto(page, '?controlled=hold'); await page.getByTestId('trigger').click(); await settle(page); const held = await state(page);
    await page.evaluate(() => (window as any).qaMenu.setOpen(true)); await settle(page); const externalOpen = await state(page); await page.keyboard.press('Escape'); await settle(page); const heldClose = await state(page);
    await page.evaluate(() => (window as any).qaMenu.setOpen(false)); await settle(page); const externalClose = await state(page);
    return { held, externalOpen, heldClose, externalClose };
  });
  await scenario('cancel-requests', name, page, async () => {
    const cases=[];
    for (const query of ['?cancel=open', '?cancel=open&prevent=true', '?cancel=close:escapeKeyDown', '?cancel=close:escapeKeyDown&prevent=true', '?cancel=close:clickAway', '?cancel=close:itemClick', '?cancel=close:triggerClick']) {
      await goto(page, query); await page.getByTestId('trigger').click(); await settle(page);
      if (query.includes('escape')) { await page.keyboard.press('Escape'); } else if (query.includes('clickAway')) { await page.mouse.click(900, 600); } else if (query.includes('itemClick')) { await page.getByTestId('alpha').click(); } else if (query.includes('triggerClick')) { await page.getByTestId('trigger').click(); }
      await settle(page); cases.push({ query, ...await state(page) });
    } return cases;
  });
  await scenario('retained-content-and-final-focus', name, page, async () => {
    const cases=[];
    for (const query of ['', '?keep=false', '?final=true']) {
      await goto(page, query); await page.getByTestId('trigger').click(); await settle(page); await page.getByTestId('check').click(); await page.keyboard.press('Escape'); await settle(page); const closed = await state(page); const closedA11y = await page.locator('main').ariaSnapshot();
      await page.getByTestId('trigger').click(); await settle(page); cases.push({ query, checked: await page.getByTestId('check').getAttribute('aria-checked'), closed, closedA11y });
    } return cases;
  });
  await scenario('long-short-resize', name, page, async () => {
    await page.setViewportSize({ width: 320, height: 240 }); await goto(page, '?content=long&edge=bottom-right'); await page.getByTestId('trigger').focus(); await page.keyboard.press('Enter'); await settle(page); const initial = await box(page, '[data-testid=menu]'); await page.keyboard.press('End'); await settle(page); const last = await box(page, '[data-testid=row-39]'); const image = await shot(page, `${name}-short-long`);
    const hit = await page.getByTestId('row-39').evaluate((n: HTMLElement) => { const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)); });
    await page.getByTestId('row-39').click(); await settle(page); const selected=await state(page);
    await page.setViewportSize({ width: 500, height: 480 }); await page.getByTestId('trigger').click(); await settle(page); await page.setViewportSize({ width: 280, height: 200 }); await settle(page); const resized=await box(page,'[data-testid=menu]'); await page.keyboard.press('Escape'); await page.setViewportSize({ width: 1000, height: 850 });
    return { initial, last, hit, image, selected, resized };
  });
  await scenario('placements-and-separate-anchor', name, page, async () => {
    const placements=[];
    for (const placement of ['bottom-start','bottom-end','top-start','top-end','left-start','left-end','right-start','right-end']) {
      await goto(page, `?placement=${placement}`); await page.getByTestId('trigger').click(); await settle(page); placements.push({placement,trigger:await box(page,'[data-testid=trigger]'),surface:await box(page,'[data-testid=menu]')});
    }
    const corners=[];
    for(const edge of ['top-left','top-right','bottom-left','bottom-right']) { await goto(page,`?edge=${edge}`);await page.getByTestId('trigger').click();await settle(page);corners.push({edge,surface:await box(page,'[data-testid=menu]')}); }
    await goto(page,'?anchor=true'); await page.getByTestId('trigger').click(); await settle(page); const separate = {anchor:await box(page,'[data-testid=separate-anchor]'),trigger:await box(page,'[data-testid=trigger]'),surface:await box(page,'[data-testid=menu]'),state:await state(page)};
    return { placements, corners, separate };
  });
  await scenario('theme-rtl-grouped-large-constrained', name, page, async () => {
    const cases=[];
    for (const query of ['?scheme=dark&variant=vibrant&layout=grouped','?dir=rtl&layout=grouped','?constrained=true','?scale=2&longlabel=true']) {
      await goto(page,query);await page.getByTestId('trigger').click();await settle(page); const menu=await box(page,'[data-testid=menu]'); const trigger=await box(page,'[data-testid=trigger]'); const image=await shot(page,`${name}-${query.includes('dark')?'dark-grouped':query.includes('rtl')?'rtl-grouped':query.includes('constrained')?'constrained':'large-text'}`);
      cases.push({query,menu,trigger,image,aria:await page.getByRole('menu').ariaSnapshot()});
    }
    await page.emulateMedia({forcedColors:'active'});await goto(page);await page.getByTestId('trigger').focus();await page.keyboard.press('Enter');await settle(page);const forced={menu:await box(page,'[data-testid=menu]'),image:await shot(page,`${name}-forced-colors`)};await page.emulateMedia({forcedColors:'none'});
    return {cases,forced};
  });
  await scenario('modal-outside-scroll', name, page, async () => {
    const cases=[];
    for(const query of ['?scrollpage=true','?scrollpage=true&modal=false']) {await goto(page,query);await page.getByTestId('trigger').click();await settle(page);await page.mouse.move(800,700);await page.mouse.wheel(0,400);await page.waitForTimeout(150);const scroll=await page.evaluate(()=>({y:scrollY,overflow:getComputedStyle(document.body).overflow}));await page.getByTestId('after').click({force:true});await settle(page);cases.push({query,scroll,...await state(page)});}
    return cases;
  });
  await scenario('nested-overlay-tree', name, page, async () => {
    const cases=[];
    for(const parent of ['dialog','popover']) {await goto(page,`?parent=${parent}`);await page.getByTestId('parent-trigger').click();await settle(page);await page.getByTestId('trigger').focus();await page.keyboard.press('Enter');await settle(page);await page.keyboard.press('Escape');await settle(page);const first=await state(page);const parentVisible=await page.getByTestId('parent').isVisible();await page.keyboard.press('Escape');await settle(page);cases.push({parent,first,parentVisible,second:await state(page)});}
    await goto(page);await page.getByTestId('trigger').focus();await page.keyboard.press('Enter');await page.keyboard.press('End');await page.keyboard.press('ArrowUp');await page.keyboard.press('ArrowRight');await settle(page);const childOpen=await state(page);await page.getByTestId('child').click();await settle(page);return {cases,childOpen,childSelected:await state(page)};
  });
  await scenario('custom-container-later-ref', name, page, async()=>{
    await goto(page,'?container=true');const before=await page.getByTestId('custom-container').count();await page.getByTestId('trigger').click();await settle(page);const first=await page.getByTestId('menu').evaluate((n:HTMLElement)=>({inCustom:!!n.closest('[data-testid=custom-container]'),parents:Array.from((function*(e:any){while(e){yield e.tagName+(e.getAttribute('data-testid')?`:${e.getAttribute('data-testid')}`:'');e=e.parentElement;}})(n)),bg:getComputedStyle(n).backgroundColor}));const image=await shot(page,`${name}-custom-container`);await page.keyboard.press('Escape');await settle(page);await page.getByTestId('trigger').click();await settle(page);const reopened=await page.getByTestId('menu').evaluate((n:HTMLElement)=>!!n.closest('[data-testid=custom-container]'));return {before,first,reopened,image};
  });
  await scenario('axe-open-and-hidden', name, page, async()=>{
    await goto(page);await page.getByTestId('trigger').focus();await page.keyboard.press('Enter');await settle(page);const open=await new AxeBuilder({page}).analyze();await page.keyboard.press('Escape');await settle(page);const closed=await new AxeBuilder({page}).analyze();return {open:open.violations,closed:closed.violations,openPasses:open.passes.length,closedPasses:closed.passes.length};
  });
  await scenario('normal-motion-entry-exit-rapid', name, page, async()=>{
    await goto(page);const adapter:any={outputDir:out,outputPath:(n:string)=>resolve(out,n),attach:async()=>{}};const recorder=await recordMotion(page,{surface:'[data-testid=menu]',trigger:'[data-testid=trigger]',label:'[data-testid=label-alpha]',neighbor:'[data-testid=neighbor]'});
    await page.getByTestId('trigger').click();const motionImages=[];for(let i=0;i<5;i++){await page.waitForTimeout(25);motionImages.push(await shot(page,`${name}-motion-${i}`));}await settle(page);const final=await box(page,'[data-testid=menu]');await page.keyboard.press('Escape');await settle(page);const recording=await recorder.stop(adapter,`${name}-normal-motion`);
    const rules:any=[{id:'MNU-08-x',kind:'range',target:'surface',metric:'x',min:final.x,max:final.x},{id:'MNU-08-y',kind:'range',target:'surface',metric:'y',min:final.y,max:final.y},{id:'MNU-08-width',kind:'range',target:'surface',metric:'width',min:final.width,max:final.width},{id:'MNU-08-height',kind:'range',target:'surface',metric:'height',min:0,max:1.05*final.height},{id:'MNU-08-viewport',kind:'containment',target:'surface',boundary:'viewport'},{id:'MNU-07-neighbor',kind:'range',target:'neighbor',metric:'x',min:64,max:64}];
    const spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});await writeFile(resolve(out,`${name}-spatial.json`),JSON.stringify({rules,spatial,final},null,2));
    const poses=recording.frames.filter((f:any)=>f.elements.surface?.rendered && f.elements.surface.visibility!=='hidden' && f.elements.surface.height>final.height*.1 && f.elements.surface.height<final.height*.95).map((f:any)=>({time:f.time,height:f.elements.surface.height,label:f.elements.label}));
    await page.getByTestId('trigger').click();await page.waitForTimeout(35);await page.keyboard.press('Escape');await page.waitForTimeout(35);await page.getByTestId('trigger').click();await settle(page);const rapid=await state(page);await page.getByTestId('alpha').click();await settle(page);return {final,spatial,poses,motionImages,rapid,postRapid:await state(page)};
  });
  await scenario('reduced-motion', name, page,async()=>{
    await page.emulateMedia({reducedMotion:'reduce'});await goto(page);const recorder=await recordMotion(page,{surface:'[data-testid=menu]',trigger:'[data-testid=trigger]'});await page.getByTestId('trigger').click();await page.waitForTimeout(50);const open=await state(page);const animations=await page.getByTestId('menu').evaluate((n:HTMLElement)=>n.getAnimations({subtree:true}).map(a=>({state:a.playState,timing:a.effect?.getComputedTiming()})));const image=await shot(page,`${name}-reduced`);await page.keyboard.press('Escape');await page.waitForTimeout(50);const closed=await state(page);const recording=await recorder.stop({outputDir:out,outputPath:(n:string)=>resolve(out,n),attach:async()=>{}} as any,`${name}-reduced-motion`);const spatial=analyzeSpatialConstraints(recording,[{id:'MNU-09-viewport',kind:'containment',target:'surface',boundary:'viewport'}],{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});await page.emulateMedia({reducedMotion:'no-preference'});return {open,closed,animations,image,spatial};
  });
  if(name==='chromium') {
    await scenario('production-next-ssr-hydration', name,page,async()=>{
      const response=await page.request.get('http://127.0.0.1:3100/menus');const html=await response.text();await writeFile(resolve(out,'next-ssr-summary.json'),JSON.stringify({status:response.status(),hasMenuText:html.includes('Menu'),hasButton:html.includes('<button'),hasMenuRole:html.includes('role="menu"')},null,2));await page.goto('http://127.0.0.1:3100/menus');await page.getByRole('button').first().waitFor();const buttons=await page.getByRole('button').allTextContents();const trigger=page.getByRole('button',{name:'Document actions',exact:true});const candidate=await trigger.count()?trigger:page.getByRole('button').first();await candidate.click();await settle(page);const menus=await page.getByRole('menu').allTextContents();const image=await shot(page,'chromium-next-menus');await page.goto('http://127.0.0.1:3100/streaming');await page.waitForTimeout(1000);return {status:response.status(),buttons,menus,image,streamingMenus:await page.getByRole('button').allTextContents()};
    });
    const touchContext=await browser.newContext({viewport:{width:390,height:750},isMobile:true,hasTouch:true});const touch=await touchContext.newPage();
    await scenario('emulated-touch-coarse-density',name,touch,async()=>{await goto(touch,'?density=-3');await touch.getByTestId('trigger').tap();await settle(touch);const first=await box(touch,'[data-testid=alpha]');const coarse=await touch.evaluate(()=>({coarse:matchMedia('(pointer:coarse)').matches,hover:matchMedia('(hover:none)').matches}));const image=await shot(touch,'chromium-touch');await touch.getByTestId('alpha').tap();await settle(touch);const selected=await state(touch);await touch.getByTestId('trigger').tap();await settle(touch);await touch.touchscreen.tap(350,600);await settle(touch);return{first,coarse,image,selected,dismissed:await state(touch)};});await touchContext.close();
  }
  const video = page.video();await context.close();results[`${name}Video`]=await video?.path();await browser.close();await save();
}
results.finishedAt=new Date().toISOString();await save();console.log('AUDIT COMPLETE');
