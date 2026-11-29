import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-list/harness.html';
const results = { startedAt: new Date().toISOString(), browsers: {}, checks: [], observations: [], console: [], motion: [], production: {} };
const check = (name, pass, data = {}) => { results.checks.push({ name, pass, ...data }); console.log(JSON.stringify({ name, pass })); };
const save = async (name, value) => writeFile(path.join(dir, 'raw', name), JSON.stringify(value, null, 2));
const adapter = { outputDir: path.join(dir, 'raw'), outputPath: (name) => path.join(dir, 'raw', name), attach: async () => {} };
const pause = (page, ms = 700) => page.waitForTimeout(ms);

async function state(page, selector = '#main-list') {
  return page.locator(selector).evaluate((row) => {
    const rect = (e) => { const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height, right: b.right, bottom: b.bottom }; };
    const style = getComputedStyle(row);
    return { id: row.id, rect: rect(row), hidden: row.hidden, display: style.display, direction: style.direction, scrollLeft: row.scrollLeft, scrollWidth: row.scrollWidth, clientWidth: row.clientWidth, paddingInlineStart: style.paddingInlineStart, role: row.getAttribute('role'), name: row.getAttribute('aria-label'), ref: window.qaListRef, active: document.activeElement.id, windowScroll: {x: scrollX, y: scrollY}, tabs: [...row.querySelectorAll('[role="tab"]')].map(e => ({ id: e.id, name: e.textContent, selected: e.getAttribute('aria-selected'), tabIndex: e.tabIndex, disabled: e.getAttribute('aria-disabled'), rect: rect(e), color: getComputedStyle(e).color })), indicator: row.querySelector('[data-md3-tab-indicator]') ? rect(row.querySelector('[data-md3-tab-indicator]')) : null };
  });
}

async function ready(page, query = '') {
  await page.goto(`${base}?${query}`, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-harness-version="tab-list-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await pause(page);
  check(`fresh module marker ${query}`, await page.locator('main').getAttribute('data-harness-version') === 'tab-list-v1');
}

async function picture(page, name) {
  const file = path.join(dir, 'images', `${name}.png`);
  await page.screenshot({ path: file, animations: 'allow' });
  return file;
}

for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  let browser;
  try {
    const envPath = `/private/tmp/react-md3e-qa-firefox-tab-list`;
    await mkdir(envPath, { recursive: true });
    browser = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: envPath } } : {});
    results.browsers[engine] = browser.version();
    const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 1, locale: 'en-US' });
    const page = await context.newPage();
    page.on('console', msg => { if (msg.type() === 'error' || msg.type() === 'warning') results.console.push({ engine, type: msg.type(), text: msg.text(), url: page.url() }); });
    page.on('pageerror', error => results.console.push({ engine, type: 'pageerror', text: String(error), url: page.url() }));

    const timestamp = JSON.parse(await readFile(path.join(dir, 'raw/discovery-timestamp.json'), 'utf8'));
    if (!timestamp.firstUiCheckAt) {
      timestamp.firstUiCheckAt = new Date().toISOString();
      await save('discovery-timestamp.json', timestamp);
    }
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-tabs--primary&viewMode=story', { waitUntil: 'domcontentloaded' });
    await page.getByRole('tablist', { name: 'Travel' }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await pause(page);
    check(`${engine} Storybook built primary`, await page.getByRole('tab', { name: 'Flights' }).getAttribute('aria-selected') === 'true');
    await picture(page, `${engine}-storybook-primary`);
    await page.getByRole('tab', { name: 'Hotels' }).click();
    check(`${engine} Storybook click`, await page.getByRole('tab', { name: 'Hotels' }).getAttribute('aria-selected') === 'true');

    await ready(page);
    let s = await state(page);
    check(`${engine} fixed geometry`, Math.abs(s.rect.height - 48) <= .5 && Math.max(...s.tabs.map(t => t.rect.width)) - Math.min(...s.tabs.map(t => t.rect.width)) <= .5 && s.scrollWidth <= s.clientWidth + .5, { state: s });
    check(`${engine} name ref native props`, s.role === 'tablist' && s.name === 'main destinations' && s.ref && await page.locator('#main-list').getAttribute('data-consumer') === 'forwarded');
    await save(`${engine}-aria.json`, { snapshot: await page.locator('main').ariaSnapshot() });
    const axe = await new AxeBuilder({ page }).include('#boundary').analyze();
    await save(`${engine}-axe.json`, axe);
    check(`${engine} axe row`, axe.violations.length === 0, { violations: axe.violations.map(v => ({ id:v.id, impact:v.impact })) });
    await page.locator('#before').click();
    await page.keyboard.press('Tab');
    let entry = await state(page);
    if (engine === 'webkit' && entry.active !== 'main-tab-0') {
      await page.locator('#native-after').click();
      await page.keyboard.press('Shift+Tab');
      results.observations.push({ engine, kind: 'native-keyboard-preference-control', nativeBackwardActive: await page.evaluate(() => document.activeElement.id), entry });
      await page.locator('#before').click();
      await page.keyboard.press('Alt+Tab');
      entry = await state(page);
    }
    check(`${engine} keyboard first entry`, entry.active === 'main-tab-0', { state: entry });
    await page.keyboard.press('ArrowRight');
    s = await state(page);
    check(`${engine} manual arrow focus only`, s.active === 'main-tab-1' && s.tabs[0].selected === 'true' && s.tabs.filter(t => t.tabIndex === 0).length === 1, { state: s });
    await page.keyboard.press('Enter');
    check(`${engine} manual Enter selection once`, (await state(page)).tabs[1].selected === 'true' && await page.evaluate(() => window.qaEvents.filter(e => e.type === 'change').length) === 1);
    await page.keyboard.press('Tab');
    check(`${engine} keyboard Tab exits`, !(await page.evaluate(() => document.activeElement.closest('#main-list'))));
    await page.locator('#before').click();
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    await page.keyboard.press('Shift+Tab');
    check(`${engine} ShiftTab exits`, !(await page.evaluate(() => document.activeElement.closest('#main-list'))));
    await picture(page, `${engine}-keyboard-focus`);

    await ready(page);
    await page.locator('#main-tab-2').click();
    const pointerBefore = await state(page);
    await page.keyboard.press('Tab');
    const pointerAfter = await state(page);
    check(`${engine} pointer first Tab exits`, !pointerAfter.active.startsWith('main-tab-'), { before:pointerBefore, after:pointerAfter });
    await save(`${engine}-pointer-first.json`, { before:pointerBefore, after:pointerAfter, events: await page.evaluate(() => window.qaEvents) });

    await ready(page, 'disabled=1');
    await page.locator('#before').click();
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Space');
    s = await state(page);
    check(`${engine} disabled arrow focus no activation`, s.active === 'main-tab-1' && s.tabs[0].selected === 'true' && await page.evaluate(() => window.qaEvents.filter(e=>e.type==='change').length) === 0, { state:s });
    await page.keyboard.press('End');
    await page.keyboard.press('ArrowRight');
    check(`${engine} default wraps`, (await state(page)).active === 'main-tab-0');
    await page.keyboard.press('Home');
    check(`${engine} Home first`, (await state(page)).active === 'main-tab-0');

    await ready(page, 'auto=1&loop=0');
    await page.locator('#before').click();
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    await page.keyboard.press('ArrowRight');
    s = await state(page);
    check(`${engine} auto selection`, s.tabs[1].selected === 'true' && await page.evaluate(() => window.qaEvents.filter(e=>e.type==='change').length) === 1, {state:s});
    await page.keyboard.press('End');
    await page.keyboard.press('ArrowRight');
    check(`${engine} loop false boundary`, (await state(page)).active === 'main-tab-2');
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowLeft');
    check(`${engine} loop false start`, (await state(page)).active === 'main-tab-0');

    await page.setViewportSize({ width:320, height:700 });
    await ready(page, 'width=180');
    s=await state(page);
    check(`${engine} compact feasible fixed`, s.rect.width <= 180.5 && s.tabs.every(t=>t.rect.width>=47.5) && s.scrollWidth<=s.clientWidth+.5, { state:s, viewport:await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth})) });
    await picture(page, `${engine}-compact-fixed`);
    await ready(page, 'scenario=stack');
    s=await state(page);
    check(`${engine} stacked64`, Math.abs(s.rect.height-64)<=.5,{state:s});
    await page.setViewportSize({width:1000,height:800});
    await ready(page,'variant=secondary&color=dark&brand=forest');
    await page.locator('#before').click();
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    await picture(page,`${engine}-forest-dark-secondary-focus`);
    s=await state(page);
    check(`${engine} secondary row48`,Math.abs(s.rect.height-48)<=.5,{state:s});

    for(const direction of ['ltr','rtl']){
      await ready(page,`scenario=scroll&dir=${direction}&auto=1&constrained=1`);
      const before=await state(page);
      const leading=direction==='ltr'?before.tabs[0].rect.x-before.rect.x:before.rect.right-before.tabs[0].rect.right;
      check(`${engine} ${direction} scroll52 intrinsic`, Math.abs(leading-52)<=.5 && before.tabs.every(t=>t.rect.width>=89.5) && before.rect.width<=260.5,{state:before,leading});
      await page.locator('#before').click();
      await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
      await page.keyboard.press(direction==='ltr'?'ArrowRight':'ArrowLeft');
      const arrow=await state(page);
      check(`${engine} ${direction} logical arrow`,arrow.active==='main-tab-1' && arrow.tabs[1].selected==='true',{state:arrow});
      await page.keyboard.press('End');
      await pause(page);
      const after=await state(page);
      const last=after.tabs[7].rect;
      check(`${engine} ${direction} local reveal`,last.x>=after.rect.x-.5 && last.right<=after.rect.right+.5 && after.windowScroll.x===before.windowScroll.x && after.windowScroll.y===before.windowScroll.y,{before,after,outer:await page.locator('#outer').evaluate(e=>({left:e.scrollLeft,top:e.scrollTop}))});
      await picture(page,`${engine}-${direction}-scroll-end`);
    }

    await ready(page,'scenario=hidden');
    const hiddenBefore=await state(page);
    const nativeBefore=await page.locator('#native-control').evaluate(e=>({hidden:e.hidden,display:getComputedStyle(e).display,rects:e.getClientRects().length}));
    await page.locator('#before').click();
    await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
    const hiddenFocus=await page.evaluate(()=>document.activeElement.id);
    await picture(page,`${engine}-hidden-native-comparison`);
    check(`${engine} native hidden presentation`,hiddenBefore.rect.height===0 && hiddenBefore.display==='none' && nativeBefore.display==='none' && !hiddenFocus.startsWith('main-tab-'),{hiddenBefore,nativeBefore,hiddenFocus});
    await page.locator('#toggle-hidden').click();
    await pause(page);
    const shown=await state(page);
    await page.locator('#main-tab-2').click();
    check(`${engine} hidden show restores`,shown.rect.height>=48 && (await state(page)).tabs[2].selected==='true',{shown});

    await page.emulateMedia({ forcedColors:'active' });
    await ready(page,'');
    await page.locator('#before').click();
    await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
    const forced=await page.evaluate(()=>({matches:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','auto'),auto:{color:getComputedStyle(document.querySelector('#forced-auto')).color,background:getComputedStyle(document.querySelector('#forced-auto')).backgroundColor},none:{color:getComputedStyle(document.querySelector('#forced-none')).color,background:getComputedStyle(document.querySelector('#forced-none')).backgroundColor}}));
    await save(`${engine}-forced-control.json`,forced);
    await picture(page,`${engine}-forced-focus`);
    check(`${engine} forced colors substitution capability`,forced.auto.color!==forced.none.color || forced.auto.background!==forced.none.background,{forced});
    await page.emulateMedia({forcedColors:'none'});

    if(engine==='chromium'){
      await ready(page,'scenario=scroll&large=1&constrained=1');
      const large=await page.locator('#main-tab-0').evaluate(e=>({fontSize:getComputedStyle(e).fontSize,lineHeight:getComputedStyle(e).lineHeight}));
      await page.locator('#before').click();await page.keyboard.press('Tab');await page.keyboard.press('End');
      await pause(page);
      check('chromium enlarged text reached', (await state(page)).active==='main-tab-7' && large.fontSize==='28px',{state:await state(page),large});
      await picture(page,'chromium-enlarged-scroll');
      for(const scenario of ['empty','disabled']){
        await ready(page,`scenario=${scenario}`);
        const boundary=await state(page);
        check(`chromium ${scenario} no active enabled selection`,boundary.tabs.every(t=>t.disabled==='true')||boundary.tabs.length===0,{state:boundary});
      }
      await ready(page,'scenario=nested');
      await page.locator('#nested-tab-2').click();
      check('chromium nested list independence',(await state(page)).tabs[0].selected==='true' && (await state(page,'#nested-list')).tabs[2].selected==='true');
      await page.locator('#open-dialog').click();
      await page.locator('#dialog-list').waitFor();
      await page.locator('#dialog-tab-2').click();
      check('chromium dialog row usable',(await state(page,'#dialog-list')).tabs[2].selected==='true' && (await state(page)).tabs[0].selected==='true');
      await picture(page,'chromium-dialog-integration');
      await page.locator('#close-dialog').click();

      await ready(page,'scenario=scroll&auto=1');
      await page.locator('#toggle-direction').click();
      await page.locator('#before').click();await page.keyboard.press('Tab');await page.keyboard.press('ArrowLeft');
      const live=await state(page);
      results.observations.push({engine,kind:'live-inherited-direction-control',state:live});
      await save('live-direction-control.json', {live});
    }

    for(const reducedMotion of ['no-preference','reduce']){
      for(const scheme of engine==='chromium'?['expressive','standard']:['expressive']){
        const videoContext=await browser.newContext({viewport:{width:900,height:500},deviceScaleFactor:1,reducedMotion,recordVideo:{dir:path.join(dir,'videos'),size:{width:900,height:500}}});
        const p=await videoContext.newPage();
        await ready(p,`motion=${scheme}`);
        const start=await state(p);
        const name=`${engine}-${scheme}-${reducedMotion}`;
        const recorder=await recordMotion(p,{row:'#main-list',indicator:'#main-list [data-md3-tab-indicator]',first:'#main-tab-0',last:'#main-tab-2',panel:'#main-tabs > [role="tabpanel"]:not([hidden])'},240);
        await p.locator('#main-tab-2').click();
        await pause(p,500);
        await p.locator('#main-tab-0').click();
        await pause(p,95);
        await p.locator('#main-tab-2').click();
        await pause(p,700);
        const recording=await recorder.stop(adapter,`${name}-motion`);
        const rules=[...['x','y','width','height'].map(metric=>({id:`TL-09-row-${metric}`,kind:'range',target:'row',metric,min:start.rect[metric],max:start.rect[metric]})),{id:'TL-09-indicator-containment',kind:'containment',target:'indicator',boundary:'row'},{id:'TL-09-bottom',kind:'attachment',target:'indicator',boundary:'row',edge:'bottom'},{id:'TL-09-positive-width',kind:'range',target:'indicator',metric:'width',min:.01,max:start.rect.width},{id:'TL-09-no-panel-overlap',kind:'gap',target:'row',other:'panel',axis:'y',min:0,max:Number.MAX_SAFE_INTEGER}];
        const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});
        let spatialAssertion;
        try{expectSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});spatialAssertion='PASS';}catch(error){spatialAssertion=String(error);}
        const xs=recording.frames.map(f=>f.elements.indicator?.x).filter(Number.isFinite);
        const lo=Math.min(...xs),hi=Math.max(...xs);
        const poses=[...new Set(xs.filter(x=>x>lo+.5&&x<hi-.5).map(x=>Math.round(x*100)/100))];
        const geometry=await state(p);
        const video=p.video();
        const nativeVideoStart=await p.evaluate(()=>performance.now());
        await p.locator('#main-tab-0').click();
        await pause(p,500);
        await p.locator('#main-tab-2').click();
        await pause(p,600);
        await picture(p,`${name}-final`);
        await videoContext.close();
        const videoPath=path.join(dir,'videos',`${name}.webm`);
        await video.saveAs(videoPath);
        const row={engine,scheme,reducedMotion,analysis,spatialAssertion,intermediatePoseCount:poses.length,poses:poses.slice(0,8),final:geometry,videoPath:path.relative(process.cwd(),videoPath),nativeVideoStart};
        results.motion.push(row);await save(`${name}-analysis.json`,row);
        check(`${name} spatial`,analysis.samplingAdequate&&analysis.violations.length===0,{intermediatePoseCount:poses.length,maxFrameGapMs:analysis.maxFrameGapMs});
        check(`${name} intermediate poses`,reducedMotion==='reduce'||poses.length>=2,{poses:poses.slice(0,8)});
      }
    }

    if(engine!=='firefox'){
      const touchContext=await browser.newContext({viewport:{width:320,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1});
      const p=await touchContext.newPage();await ready(p,'scenario=scroll');
      const cssViewport=await p.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth}));
      check(`${engine} touch viewport actual320`,cssViewport.innerWidth===320&&cssViewport.clientWidth===320,{cssViewport});
      await p.locator('#main-tab-0').tap();
      const rowRect=await p.locator('#main-list').boundingBox();
      if(engine==='chromium'){
        const cdp=await touchContext.newCDPSession(p);
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rowRect.x+230,y:rowRect.y+24}]});
        for(let x=210;x>=30;x-=20){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:rowRect.x+x,y:rowRect.y+24}]});await p.waitForTimeout(18);}
        await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pause(p);
      }else{
        await p.mouse.move(rowRect.x+220,rowRect.y+24);await p.mouse.wheel(450,0);await pause(p);
      }
      const moved=await state(p);
      check(`${engine} touch tap selection`,moved.tabs[0].selected==='true',{state:moved,physicalDevice:false,scrollInput:engine==='chromium'?'CDP actual touch drag':'touch tap plus real mouse wheel; touch drag unverified'});
      if(engine==='chromium')check('chromium native touch drag scrolls',moved.scrollLeft>0,{state:moved});
      await picture(p,`${engine}-mobile-scroll`);await touchContext.close();
    }

    if(engine==='chromium'){
      const nojs=await browser.newContext({javaScriptEnabled:false});const p=await nojs.newPage();
      const response=await p.goto('http://127.0.0.1:3100/tabs',{waitUntil:'domcontentloaded'});
      results.production.status=response.status();results.production.contentType=response.headers()['content-type'];
      await writeFile(path.join(dir,'raw/production-nojs.html'),await response.text());
      if(response.ok()){
        results.production.ssrLists=await p.getByRole('tablist').count();
        results.production.ssrTravel=await p.getByRole('tablist',{name:'Travel'}).ariaSnapshot();
        results.production.streamed=await p.locator('[data-testid="streamed-tab-content"]').textContent();
        await picture(p,'production-nojs-tabs');
      }
      await nojs.close();
      await page.goto('http://127.0.0.1:3100/tabs',{waitUntil:'domcontentloaded'});
      await page.getByRole('tablist',{name:'Travel'}).waitFor();await pause(page);
      await page.getByRole('tablist',{name:'Travel'}).getByRole('tab',{name:'Hotels'}).click();
      results.production.hydratedSelection=await page.getByRole('tablist',{name:'Travel'}).getByRole('tab',{name:'Hotels'}).getAttribute('aria-selected');
      const rsc=await context.request.get('http://127.0.0.1:3100/tabs?_rsc=tablist-qa',{headers:{RSC:'1'}});
      results.production.rsc={status:rsc.status(),contentType:rsc.headers()['content-type'],bytes:(await rsc.body()).length};
      await writeFile(path.join(dir,'raw/production-rsc.txt'),await rsc.text());
      await picture(page,'production-hydrated-tabs');
      check('production SSR hydrated RSC composition',results.production.status===200&&results.production.ssrLists>0&&results.production.hydratedSelection==='true'&&results.production.rsc.contentType?.includes('text/x-component'),{production:results.production});
    }
    await context.close();
  } catch(error){results.observations.push({engine,error:String(error),stack:error.stack});console.log(`ENGINE ERROR ${engine} ${error}`);}
  finally{if(browser)await browser.close();await save('audit-results.json',results);}
}
results.finishedAt=new Date().toISOString();await save('audit-results.json',results);
console.log(JSON.stringify({done:true,browsers:results.browsers,failedChecks:results.checks.filter(c=>!c.pass).map(c=>c.name),observations:results.observations,console:results.console}));
