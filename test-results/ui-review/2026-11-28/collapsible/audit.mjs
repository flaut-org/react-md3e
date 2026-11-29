import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/collapsible');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/collapsible/harness.html';
await mkdir(path.join(dir, 'images'), { recursive: true });
await mkdir(path.join(dir, 'raw'), { recursive: true });
const out = { startedAt: new Date().toISOString(), firstUiCheckAt: null, browsers: [], checks: [], consoles: [], errors: [], images: [] };
const check = (engine, scenario, ok, data) => { out.checks.push({ engine, scenario, ok, data }); console.log(JSON.stringify({ engine, scenario, ok, data })); };
const wait = (page) => page.waitForTimeout(800);
const state = (page, id) => page.locator(id).evaluate((root) => {
  const trigger = root.querySelector('[aria-expanded]');
  const panel = root.querySelector('[data-md3-collapsible-panel]');
  const style = panel && getComputedStyle(panel);
  return { trigger: trigger && { tag: trigger.tagName, id: trigger.id, role: trigger.getAttribute('role'), tabindex: trigger.getAttribute('tabindex'), expanded: trigger.getAttribute('aria-expanded'), controls: trigger.getAttribute('aria-controls'), disabled: trigger.matches(':disabled'), ariaDisabled: trigger.getAttribute('aria-disabled') }, panel: panel && { id: panel.id, role: panel.getAttribute('role'), labelledby: panel.getAttribute('aria-labelledby'), hidden: panel.hidden, display: style.display, visibility: style.visibility, height: panel.getBoundingClientRect().height }, active: document.activeElement?.id || document.activeElement?.textContent?.slice(0,50) };
});
const image = async (page, name, locator) => {
  const file = path.join(dir, 'images', `${name}.png`);
  if (locator) { await locator.screenshot({ path: file, animations: 'allow' }); } else { await page.screenshot({ path: file, animations: 'allow' }); }
  out.images.push(`test-results/ui-review/2026-11-28/collapsible/images/${name}.png`);
};

for (const [engine, launcher] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  await mkdir(`/private/tmp/react-md3e-qa-firefox-collapsible`, { recursive: true });
  const browser = await launcher.launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-collapsible' } } : {}) });
  out.browsers.push({ name: engine, version: browser.version() });
  const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') out.consoles.push({ engine, type: msg.type(), text: msg.text(), url: page.url() }); });
  page.on('pageerror', (error) => out.errors.push({ engine, error: String(error), url: page.url() }));
  try {
    if (engine === 'chromium') {
      const index = await (await context.request.get('http://127.0.0.1:6106/index.json')).json();
      const stories = Object.values(index.entries).filter((x) => x.title === 'Components/Collapsible');
      out.stories = stories.map((x) => ({ id: x.id, name: x.name }));
      out.firstUiCheckAt = new Date().toISOString();
      await writeFile(path.join(dir, 'first-ui-check.json'), JSON.stringify({ firstUiCheckAt: out.firstUiCheckAt, url: `http://127.0.0.1:6106/iframe.html?id=${stories.find((x) => x.name === 'Playground').id}&viewMode=story` }, null, 2), { flag: 'wx' });
      await page.goto(`http://127.0.0.1:6106/iframe.html?id=${stories.find((x) => x.name === 'Playground').id}&viewMode=story`);
      await page.getByRole('button', { name: 'Travel details', exact: true }).waitFor();
      await page.evaluate(() => document.fonts.ready);
      await image(page, 'storybook-closed');
      await page.getByRole('button', { name: 'Travel details', exact: true }).click();
      await wait(page);
      await image(page, 'storybook-open');
      check(engine, 'built-storybook-open', await page.getByLabel('Travel note', { exact: true }).isVisible(), { stories: out.stories });
    }
    await page.goto(base);
    await page.locator('[data-harness-version="collapsible-v1"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    check(engine, 'fixture-freshness-and-refs', await page.evaluate(() => window.__qa.version === 'collapsible-v1' && window.__qa.refs.root === 'main-root' && window.__qa.refs.panel === 'main-panel' && window.__qa.refs.trigger === 'BUTTON'), await page.evaluate(() => ({ version: window.__qa.version, refs: window.__qa.refs, viewport: { innerWidth, clientWidth: document.documentElement.clientWidth } })));
    check(engine, 'initial-state', (await state(page, '#main-root')).trigger.expanded === 'false' && (await state(page, '#initial-open')).trigger.expanded === 'true', { main: await state(page, '#main-root'), initial: await state(page, '#initial-open') });
    const mainTrigger = page.getByTestId('main-trigger');
    await mainTrigger.click(); await wait(page);
    await page.locator('#retained-note').fill('Preserved edit');
    await page.locator('#main-action').click();
    check(engine, 'pointer-first-open-content', (await state(page, '#main-root')).trigger.expanded === 'true', { state: await state(page, '#main-root'), clicks: await page.evaluate(() => window.__qa.clicks), events: await page.evaluate(() => window.__qa.events) });
    await mainTrigger.click(); await wait(page);
    await mainTrigger.focus(); await page.keyboard.press('Tab');
    check(engine, 'closed-kept-content-excluded', !(await page.locator('#retained-note').isVisible()) && await page.locator('#after-input').evaluate((n) => n === document.activeElement), { state: await state(page, '#main-root'), active: await page.evaluate(() => document.activeElement.id), retainedCount: await page.locator('#retained-note').count() });
    await mainTrigger.click(); await wait(page);
    check(engine, 'keepMounted-edit-persistence', await page.locator('#retained-note').inputValue() === 'Preserved edit', { value: await page.locator('#retained-note').inputValue() });
    await image(page, `${engine}-expanded`, page.locator('#motion-case'));

    for (const [id, name, expected] of [['#controlled','controlled','true'], ['#reject','reject','false'], ['#cancel-false','false','false'], ['#cancel-event','prevent','false']]) {
      await page.locator(`${id} > button`).click(); await wait(page);
      const s = await state(page, id);
      check(engine, `state-${name}`, s.trigger.expanded === expected, { state: s, events: await page.evaluate((key) => window.__qa.events.filter((x) => x.key === key), name) });
    }
    for (const [id, name] of [['#disabled-root', 'disabled'], ['#trigger-disabled','trigger-disabled'], ['#fieldset-disclosure','fieldset']]) {
      const button = page.locator(`${id} > button`); await button.scrollIntoViewIfNeeded();
      const box = await button.boundingBox(); await page.mouse.click(box.x + box.width/2, box.y + box.height/2); await button.press('Enter'); await wait(page);
      check(engine, `disabled-${name}`, (await state(page,id)).trigger.expanded === 'false' && (await page.evaluate((key) => window.__qa.events.filter((x) => x.key === key).length, name)) === 0, { state: await state(page,id), events: await page.evaluate((key) => window.__qa.events.filter((x) => x.key === key), name) });
    }
    await page.locator('#unmounted > button').click(); await wait(page);
    await page.getByLabel('Unmounted note', { exact: true }).fill('New unmounted edit');
    await page.locator('#unmounted > button').click(); await wait(page);
    check(engine, 'unmounted-after-exit', await page.getByLabel('Unmounted note', { exact: true }).count() === 0, { count: await page.getByLabel('Unmounted note', { exact: true }).count() });
    await page.locator('#unmounted > button').click(); await wait(page);
    check(engine, 'unmounted-remount-default', await page.getByLabel('Unmounted note', { exact: true }).inputValue() === 'Default unmounted', { value: await page.getByLabel('Unmounted note', { exact: true }).inputValue() });
    await page.locator('#programmatic-toggle').click(); await wait(page);
    check(engine, 'no-trigger-programmatic', await page.getByRole('region', { name:'Programmatic details' }).isVisible(), await state(page,'#programmatic'));
    await page.getByRole('button',{name:'Close from content',exact:true}).click(); await wait(page); await page.keyboard.press('Tab');
    check(engine,'focused-content-close-continued-navigation', await page.evaluate(() => !document.querySelector('#external-close [data-md3-collapsible-panel]').contains(document.activeElement)), { active: await page.evaluate(() => ({ tag:document.activeElement.tagName,id:document.activeElement.id, text:document.activeElement.textContent?.slice(0,80)})) });

    for (const [id,key] of [['#intrinsic-span','span'],['#function-div','function'],['#function-button','native-function']]) {
      const button = page.locator(`${id} > [aria-expanded]`);
      const before = await state(page,id);
      await button.click(); await wait(page); const afterPointer = await state(page,id);
      await button.click(); await wait(page); await button.focus();
      const focused = await button.evaluate((n) => n === document.activeElement);
      await page.keyboard.press('Enter'); await wait(page); const afterEnter = await state(page,id);
      await page.keyboard.press('Space'); await wait(page); const afterSpace = await state(page,id);
      check(engine,`trigger-composition-${key}`, (before.trigger.tag==='BUTTON'||before.trigger.role==='button') && focused && afterPointer.trigger.expanded==='true' && afterEnter.trigger.expanded==='true' && afterSpace.trigger.expanded==='false', { before,afterPointer,focused,afterEnter,afterSpace,events: await page.evaluate((name) => window.__qa.events.filter((x) => x.key===name),key) });
    }
    await page.locator('#custom-id > button').click(); await wait(page);
    const custom = await state(page,'#custom-id');
    check(engine,'custom-trigger-id-name-linkage', await page.evaluate(() => {const panel=document.querySelector('#custom-id [role="region"]');return !!document.getElementById(panel.getAttribute('aria-labelledby'));}),custom);
    const nativeData=await page.evaluate(() => {
      const ids=['root-hidden','bare-hidden','native-hidden-panel','bare-panel-hidden'];
      return Object.fromEntries(ids.map((id)=>{const n=document.getElementById(id);return [id,{hidden:n.hidden,display:getComputedStyle(n).display,height:n.getBoundingClientRect().height,rendered:n.getClientRects().length>0}];}));
    });
    check(engine,'native-hidden-semantics', !nativeData['root-hidden'].rendered && !nativeData['native-hidden-panel'].rendered,nativeData);
    check(engine,'native-attrs-forwarded', await page.locator('#main-root').getAttribute('data-native') === 'root-value' && await page.locator('#main-panel').getAttribute('data-native') === 'panel-value', { rootTitle:await page.locator('#main-root').getAttribute('title'), panelTitle:await page.locator('#main-panel').getAttribute('title') });
    await page.getByRole('button',{name:'Form disclosure',exact:true}).click(); await wait(page);
    check(engine,'form-default-trigger-no-submit', await page.evaluate(() => !window.__qa.clicks['form-submit']), {submits:await page.evaluate(()=>window.__qa.clicks['form-submit']||0),type:await page.locator('#form-disclosure > button').getAttribute('type')});
    await page.getByRole('button',{name:'Explicit submit disclosure',exact:true}).click(); await wait(page);
    check(engine,'explicit-submit-native-override', await page.evaluate(() => window.__qa.clicks['form-submit']===1), {submits:await page.evaluate(()=>window.__qa.clicks['form-submit']||0),type:await page.locator('#submit-disclosure > button').getAttribute('type')});
    await page.locator('#inner > button').click(); await wait(page); await page.locator('#inner-action').click();
    check(engine,'nested-disclosure-isolation', (await state(page,'#outer')).trigger.expanded==='true' && (await page.evaluate(()=>window.__qa.events.filter((x)=>x.key==='outer').length))===0, {outer:await state(page,'#outer'),inner:await state(page,'#inner'),events:await page.evaluate(()=>window.__qa.events.filter((x)=>x.key==='outer'||x.key==='inner')),clicks:await page.evaluate(()=>window.__qa.clicks)});
    await page.locator('#scroll-action').click();
    check(engine,'constrained-scrolling-child-action',await page.evaluate(()=>window.__qa.clicks.scroll===1),await page.locator('#scroll-parent').evaluate((n)=>({scrollTop:n.scrollTop,scrollHeight:n.scrollHeight,clientHeight:n.clientHeight})));
    await page.getByRole('button',{name:'Open nested popup',exact:true}).click();
    await page.getByLabel('Popup input',{exact:true}).fill('Nested popup text');
    await page.getByRole('button',{name:'Popup action',exact:true}).click();
    await page.keyboard.press('Escape'); await wait(page);
    check(engine,'nested-popup-integration',await page.evaluate(()=>window.__qa.clicks.popup===1)&&(await state(page,'#outer')).trigger.expanded==='true',{clicks:await page.evaluate(()=>window.__qa.clicks),outer:await state(page,'#outer')});
    await page.locator('#open-dialog').click();
    await page.getByRole('button',{name:'Modal details',exact:true}).click(); await wait(page);
    await page.getByLabel('Modal detail input',{exact:true}).fill('Modal edit');
    await page.getByRole('button',{name:'Modal detail action',exact:true}).click();
    await image(page,`${engine}-dialog-integration`);
    await page.getByRole('button',{name:'Finish dialog',exact:true}).click(); await wait(page);
    check(engine,'dialog-integration',await page.evaluate(()=>window.__qa.clicks.modal===1)&&await page.getByRole('dialog').count()===0&&await page.getByRole('alertdialog').count()===0,{clicks:await page.evaluate(()=>window.__qa.clicks),active:await page.evaluate(()=>document.activeElement.id)});
    const axe=await new AxeBuilder({page}).include('#motion-case').analyze();
    await writeFile(path.join(dir,'raw',`${engine}-axe-open.json`),JSON.stringify(axe,null,2));
    check(engine,'axe-open-scoped',axe.violations.length===0,axe.violations.map((x)=>({id:x.id,impact:x.impact,targets:x.nodes.map((n)=>n.target)})));
    await page.goto(base); await page.locator('[data-harness-version="collapsible-v1"]').waitFor();
    await page.locator('#before-main').focus(); await page.keyboard.press('Tab');
    const firstTab=await page.evaluate(()=>({id:document.activeElement.id,tag:document.activeElement.tagName}));
    await mainTrigger.focus(); await page.keyboard.press('Enter'); await wait(page); const enter=await state(page,'#main-root');
    await page.keyboard.press('Tab'); const openTab=await page.evaluate(()=>document.activeElement.id);
    await page.keyboard.press('Shift+Tab'); const shiftTab=await page.evaluate(()=>document.activeElement.id);
    await mainTrigger.focus(); await page.keyboard.press('Space'); await wait(page); const space=await state(page,'#main-root');
    check(engine,'keyboard-first-enter-space-tab',enter.trigger.expanded==='true'&&space.trigger.expanded==='false'&&openTab==='retained-note',{firstTab,enter,openTab,shiftTab,space,events:await page.evaluate(()=>window.__qa.events)});
    const axeClosed=await new AxeBuilder({page}).include('#motion-case').analyze();
    await writeFile(path.join(dir,'raw',`${engine}-axe-closed.json`),JSON.stringify(axeClosed,null,2));
    check(engine,'axe-closed-scoped',axeClosed.violations.length===0,axeClosed.violations.map((x)=>({id:x.id,impact:x.impact})));
    await mainTrigger.focus(); await image(page,`${engine}-keyboard-focus`,page.locator('#motion-case'));
    await page.emulateMedia({forcedColors:'active'});
    await page.locator('#bare-button').scrollIntoViewIfNeeded(); await page.locator('#bare-button').focus(); await page.keyboard.press('Tab');
    const nativeFocus=await page.evaluate(()=>({active:document.activeElement.id,auto:getComputedStyle(document.querySelector('#auto-color')).backgroundColor,none:getComputedStyle(document.querySelector('#none-color')).backgroundColor,supports:CSS.supports('forced-color-adjust','none'),matches:matchMedia('(forced-colors: active)').matches}));
    await image(page,`${engine}-forced-colors`,page.locator('#native-cases'));
    check(engine,'forced-colors-native-control',nativeFocus.auto!==nativeFocus.none&&nativeFocus.supports,nativeFocus);
    await page.emulateMedia({forcedColors:'none'});
    for(const [variant, query, viewport] of [['dark-rtl-large','?dark=1&rtl=1&large=1',{width:390,height:700}],['forest','?forest=1',{width:1000,height:800}]]){
      await page.setViewportSize(viewport);await page.goto(base+query);await page.locator('[data-harness-version="collapsible-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
      await page.locator('#narrow-action').click();await wait(page);
      const geometry=await page.locator('#narrow-parent').evaluate((n)=>({innerWidth,clientWidth:document.documentElement.clientWidth,parentWidth:n.getBoundingClientRect().width,scrollWidth:n.scrollWidth,client:n.clientWidth,panel:n.querySelector('[data-md3-collapsible-panel]').getBoundingClientRect().toJSON(),child:n.querySelector('[data-md3-collapsible-panel] > div').getBoundingClientRect().toJSON(),dir:getComputedStyle(n).direction,font:getComputedStyle(n).fontSize}));
      check(engine,`layout-${variant}`,geometry.scrollWidth<=geometry.client+1&&await page.evaluate(()=>window.__qa.clicks.narrow===1),geometry);
      await image(page,`${engine}-${variant}-narrow`,page.locator('#narrow-parent'));
      await mainTrigger.click();await wait(page);await page.locator('#add-extra').click();await wait(page);await page.setViewportSize({width:320,height:600});await wait(page);
      const growth=await page.locator('#main-panel').evaluate((n)=>({panel:n.getBoundingClientRect().toJSON(),inner:n.firstElementChild.getBoundingClientRect().toJSON(),scrollHeight:n.scrollHeight,clientHeight:n.clientHeight,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth}));
      await page.locator('#main-action').click();
      check(engine,`dynamic-resize-${variant}`,growth.scrollHeight<=growth.clientHeight+1&&growth.scrollWidth<=growth.clientWidth+1&&await page.evaluate(()=>window.__qa.clicks['main-action']===1),growth);
      await image(page,`${engine}-${variant}-resized`,page.locator('#motion-case'));
    }
  } catch(error) { out.errors.push({engine,error:String(error),stack:error.stack,url:page.url()});console.log(JSON.stringify({engine,error:String(error)})); }
  await context.close();
  const touch=await browser.newContext({viewport:{width:390,height:700},hasTouch:true,...(engine==='firefox'?{}:{isMobile:true}),reducedMotion:'reduce',deviceScaleFactor:1});
  const tp=await touch.newPage();
  try{
    await tp.goto(base);await tp.locator('[data-harness-version="collapsible-v1"]').waitFor();await tp.evaluate(()=>document.fonts.ready);
    const viewport=await tp.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,touch:navigator.maxTouchPoints,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches}));
    await tp.getByTestId('main-trigger').tap();await wait(tp);await tp.locator('#retained-note').fill('Touch note');await tp.getByTestId('main-trigger').tap();await wait(tp);await tp.getByTestId('main-trigger').tap();await wait(tp);
    check(engine,'emulated-touch-reduced',viewport.innerWidth===390&&await tp.locator('#retained-note').inputValue()==='Touch note'&&(await state(tp,'#main-root')).trigger.expanded==='true',{viewport,state:await state(tp,'#main-root'),events:await tp.evaluate(()=>window.__qa.events)});
    await image(tp,`${engine}-touch-reduced`,tp.locator('#motion-case'));
  }catch(error){out.errors.push({engine,touch:true,error:String(error)});}
  await touch.close(); await browser.close();
  await writeFile(path.join(dir,'raw','audit-results.json'),JSON.stringify(out,null,2));
}
out.finishedAt=new Date().toISOString();
await writeFile(path.join(dir,'raw','audit-results.json'),JSON.stringify(out,null,2));
console.log(JSON.stringify({finishedAt:out.finishedAt,checks:out.checks.length,failures:out.checks.filter((x)=>!x.ok).map((x)=>({engine:x.engine,scenario:x.scenario})),errors:out.errors,consoles:out.consoles}));
