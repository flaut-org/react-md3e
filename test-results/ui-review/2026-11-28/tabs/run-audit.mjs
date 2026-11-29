import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tabs/harness.html';
const results = { startedAt: new Date().toISOString(), browsers: [], checks: [], console: [] };
const save = () => writeFile(path.join(dir,'raw/audit-results.json'),JSON.stringify(results,null,2));
let page;
const check = async (engine, name, fn) => {
  try { const evidence = await fn(); results.checks.push({engine,name,status:'PASS',evidence}); console.log(`${engine} ${name}: PASS`); }
  catch(error) { results.checks.push({engine,name,status:'FAIL',error:String(error),stack:error.stack}); console.log(`${engine} ${name}: FAIL ${error}`); if(page) { await page.screenshot({path:path.join(dir,`images/${engine}-${name}-failure.png`),fullPage:true}).catch(()=>{}); } }
  await save();
};
const selected = async(id) => page.locator(`[data-testid="${id}"] [role="tab"][aria-selected="true"]`).allTextContents();
const state = async(id) => page.locator(`[data-testid="${id}"]`).evaluate(node=>({
  tabs: [...node.querySelectorAll(':scope > [role="tablist"] > [role="tab"]')].map(n=>({id:n.id,text:n.textContent,selected:n.getAttribute('aria-selected'),disabled:n.getAttribute('aria-disabled'),tabIndex:n.tabIndex,controls:n.getAttribute('aria-controls')})),
  panels:[...node.querySelectorAll(':scope > [role="tabpanel"]')].map(n=>({id:n.id,text:n.textContent,hidden:n.hidden,display:getComputedStyle(n).display,labelledby:n.getAttribute('aria-labelledby')}))
}));
const open = async(query) => { await page.goto(`${base}?${query}`); await page.locator('[data-harness-version="tabs-v1"]').waitFor(); await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(120); };

for (const [engine, type] of Object.entries({chromium,firefox,webkit})) {
  const browser = await type.launch({ headless:true, ...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tabs'}}:{}) });
  results.browsers.push({engine,version:browser.version()});
  const context = await browser.newContext({viewport:{width:960,height:760},locale:'en-US',timezoneId:'UTC'});
  context.on('page',p=>{p.on('console',msg=>{if(['error','warning'].includes(msg.type())){results.console.push({engine,type:msg.type(),text:msg.text(),url:p.url()});}});p.on('pageerror',e=>results.console.push({engine,type:'pageerror',text:String(e),url:p.url()}));});
  page = await context.newPage();
  try {
    const timestamps = JSON.parse(await readFile(path.join(dir,'raw/timestamps.json'),'utf8'));
    if(!timestamps.firstUiCheckAt){timestamps.firstUiCheckAt=new Date().toISOString();await writeFile(path.join(dir,'raw/timestamps.json'),JSON.stringify(timestamps,null,2));}
    await check(engine,'storybook',async()=>{
      const index = await (await page.request.get('http://127.0.0.1:6106/index.json')).json();
      const stories=Object.values(index.entries).filter(e=>e.title==='Components/Tabs' && ['Primary','Secondary'].includes(e.name));
      assert.equal(stories.length,2);
      const out=[];
      for(const story of stories){await page.goto(`http://127.0.0.1:6106/iframe.html?id=${story.id}&viewMode=story`);await page.getByRole('tab',{name:'Flights',exact:true}).waitFor();await page.evaluate(()=>document.fonts.ready);await page.getByRole('tab',{name:'Hotels',exact:true}).click();await page.getByRole('tabpanel').filter({hasText:'Find a hotel'}).waitFor();await page.waitForTimeout(450);await page.screenshot({path:path.join(dir,`images/${engine}-storybook-${story.name.toLowerCase()}.png`)});out.push({id:story.id,name:story.name,selected:await page.locator('[role=tab][aria-selected=true]').textContent()});}
      return out;
    });
    await check(engine,'selection-cancellation',async()=>{
      await open('case=state');const initial={};for(const id of ['controlled','frozen','false','prevent','null','implicit','invalid','numeric','dynamic']){initial[id]=await state(id);}
      assert.deepEqual(await selected('null'),[]);assert.deepEqual(await selected('implicit'),['Alpha']);assert.deepEqual(await selected('invalid'),['Alpha']);assert.deepEqual(await selected('numeric'),['Number zero']);
      await page.getByTestId('numeric-tab-1').click();assert.deepEqual(await selected('numeric'),['String zero']);
      await page.getByTestId('controlled-tab-1').click();assert.deepEqual(await selected('controlled'),['Beta section']);
      await page.getByTestId('controlled-tab-1').click();
      await page.getByRole('button',{name:'Set controlled null',exact:true}).click();assert.deepEqual(await selected('controlled'),[]);
      await page.getByRole('button',{name:'Set controlled gamma',exact:true}).click();assert.deepEqual(await selected('controlled'),['Gamma']);
      await page.getByTestId('frozen-tab-1').click();assert.deepEqual(await selected('frozen'),['Alpha']);
      for(const id of ['false','prevent']){await page.getByTestId(`${id}-tab-1`).click();assert.deepEqual(await selected(id),['Alpha']);await page.getByTestId(`${id}-tab-1`).focus();await page.keyboard.press('Enter');assert.deepEqual(await selected(id),['Alpha']);await page.keyboard.press('Space');assert.deepEqual(await selected(id),['Alpha']);}
      const log=await page.evaluate(()=>window.__events);assert.equal(log.filter(e=>e.id==='controlled').length,1);assert.equal(log.filter(e=>e.id==='frozen').length,1);
      return {initial,events:log};
    });
    await check(engine,'fallbacks',async()=>{
      await open('case=state');await page.getByRole('button',{name:'Disable alpha',exact:true}).click();await page.waitForTimeout(70);assert.deepEqual(await selected('dynamic'),['Beta']);const afterDisable=await state('dynamic');
      await page.getByRole('button',{name:'Disable all',exact:true}).click();await page.waitForTimeout(70);assert.deepEqual(await selected('dynamic'),[]);
      const allDisabled=await state('dynamic');const disableEvents=await page.evaluate(()=>window.__events);
      await open('case=state');await page.getByRole('button',{name:'Remove alpha',exact:true}).click();await page.waitForTimeout(70);assert.deepEqual(await selected('dynamic'),['Beta']);
      return {afterDisable,allDisabled,disableEvents,afterRemoval:await state('dynamic'),removalEvents:await page.evaluate(()=>window.__events)};
    });
    await check(engine,'keyboard-entry',async()=>{
      const rows=[];
      for(const first of ['pointer','keyboard']){
        await open('case=motion');await page.getByTestId('before').click();
        if(first==='pointer'){await page.getByTestId('motion-tab-1').click();}else{await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');}
        rows.push({first,entry:await page.evaluate(()=>({active:document.activeElement?.getAttribute('data-testid'),tabs:[...document.querySelectorAll('[role=tab]')].map(n=>({id:n.getAttribute('data-testid'),tabIndex:n.tabIndex,selected:n.getAttribute('aria-selected')}))}))});
        const active=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));assert.equal(active,first==='pointer'?'motion-tab-1':'motion-tab-0');
        await page.keyboard.press('ArrowRight');const before=await selected('motion');await page.keyboard.press('Enter');const after=await selected('motion');assert.notDeepEqual(before,after);
        await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');const exit=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));assert.match(exit,/motion .* detail/);
        await page.keyboard.press(engine==='webkit'?'Alt+Shift+Tab':'Shift+Tab');const returned=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));assert.match(returned,/motion-tab/);
        await page.keyboard.press(engine==='webkit'?'Alt+Shift+Tab':'Shift+Tab');assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('data-testid')),'before');rows.push({first,before,after,exit,returned});
      }
      return rows;
    });
    await check(engine,'nested-accessibility',async()=>{
      await open('case=nested');await page.getByTestId('inner-beta').click();assert.deepEqual(await page.locator('[data-testid=outer] > [role=tablist] > [aria-selected=true]').allTextContents(),['Outer Alpha']);
      assert.deepEqual(await page.evaluate(()=>window.__events.map(e=>e.id)),['inner']);const nested=await state('inner');
      const associations=await page.locator('[role=tabpanel]').evaluateAll(nodes=>nodes.filter(n=>!n.hidden).map(n=>({panel:n.id,label:n.getAttribute('aria-labelledby'),labelExists:!!document.getElementById(n.getAttribute('aria-labelledby')),selected:document.getElementById(n.getAttribute('aria-labelledby'))?.getAttribute('aria-selected')})));assert(associations.every(a=>a.labelExists&&a.selected==='true'));
      const axe=await new AxeBuilder({page}).analyze();await writeFile(path.join(dir,`raw/${engine}-axe.json`),JSON.stringify(axe.violations,null,2));assert.equal(axe.violations.length,0);
      await page.screenshot({path:path.join(dir,`images/${engine}-nested.png`)});
      return {nested,associations,axeViolations:axe.violations.length};
    });
    await check(engine,'native-props',async()=>{
      await open('case=native');await page.getByRole('button',{name:'Check root ref',exact:true}).click();assert.equal((await page.evaluate(()=>window.__events))[0].tag,'DIV');assert.equal(await page.getByTestId('native').getAttribute('data-extra'),'forwarded');
      await page.getByTestId('native-tab-1').click();assert.equal(await page.getByTestId('submissions').textContent(),'0');
      await page.getByRole('button',{name:'Toggle hidden roots',exact:true}).click();const hidden=await page.locator('[data-testid=native],[data-testid=bare]').evaluateAll(ns=>ns.map(n=>({id:n.getAttribute('data-testid'),hidden:n.hidden,display:getComputedStyle(n).display,rects:n.getClientRects().length})));assert(hidden.every(n=>n.hidden&&n.rects===0));
      await page.getByRole('button',{name:'Toggle hidden roots',exact:true}).click();await page.getByRole('button',{name:'Toggle inert roots',exact:true}).click();
      const inert=await page.locator('[data-testid=native],[data-testid=bare]').evaluateAll(ns=>ns.map(n=>{n.querySelector('button')?.focus();return{id:n.getAttribute('data-testid'),inert:n.inert,focused:n.contains(document.activeElement)};}));assert(inert.every(n=>n.inert&&!n.focused));
      return{hidden,inert,ref:await page.evaluate(()=>window.__events)};
    });
    await check(engine,'live-direction',async()=>{
      const observations=[];
      for(const initialDir of ['ltr','rtl']){
        await open(`case=direction&initialDir=${initialDir}`);
        const directionState=async(id)=>page.getByTestId(id).evaluate(n=>({dir:getComputedStyle(n).direction,first:n.querySelector('[role=tab]')?.getBoundingClientRect().x,last:[...n.querySelectorAll('[role=tab]')].at(-1)?.getBoundingClientRect().x}));
        await page.getByTestId('inherited-tab-0').click();await page.keyboard.press(initialDir==='ltr'?'ArrowRight':'ArrowLeft');const staticFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));assert.equal(staticFocus,'inherited-tab-1');
        await page.getByTestId('toggle-dir').click();const next=initialDir==='ltr'?'rtl':'ltr';
        await page.getByTestId('inherited-tab-0').click();await page.keyboard.press(next==='ltr'?'ArrowRight':'ArrowLeft');const inheritedFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
        await page.getByTestId('explicit-tab-0').click();await page.keyboard.press(next==='ltr'?'ArrowRight':'ArrowLeft');const explicitFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
        observations.push({initialDir,next,staticFocus,inheritedFocus,explicitFocus,inherited:await directionState('inherited'),explicit:await directionState('explicit'),nativeDirection:await page.getByTestId('native-dir').evaluate(n=>getComputedStyle(n).direction)});
      }
      await writeFile(path.join(dir,`raw/${engine}-live-direction.json`),JSON.stringify(observations,null,2));await page.screenshot({path:path.join(dir,`images/${engine}-live-direction.png`)});
      assert(observations.every(o=>o.inheritedFocus==='inherited-tab-1'&&o.explicitFocus==='explicit-tab-1'),JSON.stringify(observations));return observations;
    });
    await check(engine,'constrained-resize-rtl',async()=>{
      await page.setViewportSize({width:320,height:680});await open('case=layout&rtl=1&large=1');
      const initial=await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,pageX:scrollX,pageY:scrollY,font:getComputedStyle(document.querySelector('[role=tab]')).fontSize}));assert.equal(initial.innerWidth,320);assert.equal(initial.font,'28px');
      await page.getByTestId('scroll-tab-0').click();await page.keyboard.press('End');await page.keyboard.press('Enter');await page.waitForTimeout(200);
      const after=await page.getByTestId('scroll').evaluate(n=>({list:n.querySelector('[role=tablist]').getBoundingClientRect().toJSON(),selected:n.querySelector('[aria-selected=true]').getBoundingClientRect().toJSON(),pageX:scrollX,pageY:scrollY,listScroll:n.querySelector('[role=tablist]').scrollLeft,ancestor:document.querySelector('[data-testid=layout-ancestor]').getBoundingClientRect().toJSON()}));assert.equal(after.pageX,0);assert.equal(after.pageY,0);assert(after.selected.x>=after.list.x-0.5&&after.selected.right<=after.list.right+0.5);
      await page.screenshot({path:path.join(dir,`images/${engine}-constrained-rtl-large.png`),fullPage:true});await page.setViewportSize({width:700,height:500});const resized=await page.getByTestId('scroll').boundingBox();return{initial,after,resized};
    });
    await check(engine,'overlay-integration',async()=>{
      await page.setViewportSize({width:960,height:760});await open('case=overlay&dark=1&theme=forest');await page.getByTestId('open-dialog').click();await page.getByRole('dialog',{name:'Tabs integration'}).waitFor();await page.getByTestId('overlay-tab-1').click();await page.getByRole('button',{name:'Open tab options',exact:true}).click();await page.getByRole('textbox',{name:'Popover field'}).fill('Nested content');await page.keyboard.press('Escape');assert.deepEqual(await selected('overlay'),['Beta section']);await page.screenshot({path:path.join(dir,`images/${engine}-overlay-dark.png`)});await page.getByRole('button',{name:'Close Tabs dialog',exact:true}).click();return{selected:'Beta section',overlayDismissed:true};
    });
    await check(engine,'next-ssr-hydration',async()=>{
      const response=await page.request.get('http://127.0.0.1:3100/tabs');const html=await response.text();await writeFile(path.join(dir,'source-local',`${engine}-next-tabs.html`),html);assert.equal(response.status(),200);assert(html.includes('Server streamed tab content'));assert(html.includes('data-testid="server-tabs"'));assert(html.includes('aria-selected="true"'));
      await page.goto('http://127.0.0.1:3100/tabs');await page.getByTestId('streamed-tab-content').waitFor();await page.getByTestId('server-tabs').getByRole('tab',{name:'Hotels',exact:true}).click();await page.getByTestId('server-tabs').getByRole('tabpanel').filter({hasText:'Hotel search'}).waitFor();return{status:response.status(),serverExplicitSelected:true,serverStreamedContent:true,hydratedSelection:'Hotels'};
    });
    await check(engine,'forced-colors',async()=>{
      await page.emulateMedia({forcedColors:'active'});await open('case=motion');await page.getByTestId('motion-tab-1').focus();await page.keyboard.press('Enter');await page.waitForTimeout(500);const control=await page.evaluate(()=>({matches:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','auto'),indicator:getComputedStyle(document.querySelector('[data-md3-tab-indicator]')).backgroundColor,body:getComputedStyle(document.body).color}));await page.screenshot({path:path.join(dir,`images/${engine}-forced-colors.png`)});await page.emulateMedia({forcedColors:'none'});return control;
    });
  } finally {await context.close();await browser.close();await save();}
}
// Emulated-touch input and actual CSS viewport are distinct from physical-device claims.
const browser=await chromium.launch({headless:true});const ctx=await browser.newContext({viewport:{width:375,height:667},isMobile:true,hasTouch:true});page=await ctx.newPage();
await check('chromium-touch','tap-selection',async()=>{await open('case=motion');assert.equal(await page.evaluate(()=>innerWidth),375);await page.getByTestId('motion-tab-1').tap();assert.deepEqual(await selected('motion'),['Beta section']);await page.screenshot({path:path.join(dir,'images/chromium-touch.png')});return{innerWidth:await page.evaluate(()=>innerWidth),selected:await selected('motion')};});await ctx.close();await browser.close();
results.completedAt=new Date().toISOString();await save();
