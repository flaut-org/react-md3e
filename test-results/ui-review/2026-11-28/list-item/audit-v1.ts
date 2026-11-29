import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = 'test-results/ui-review/2026-11-28/list-item';
const base = 'http://127.0.0.1:6206/' + root + '/harness.html';
const result:any = { startedAt:new Date().toISOString(), browsers:[], checks:[], console:[], pages:[] };
const save = async () => writeFile(`${root}/raw/audit-v1.json`, JSON.stringify(result,null,2));
const check = (id:string, ok:boolean, observed:any) => result.checks.push({ id, ok, observed });
const focus = (page:any) => page.evaluate(() => document.activeElement?.id || document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName);
const eventCounts = (page:any) => page.evaluate(() => window.events.reduce((out:any,e:any) => { out[e.type]=(out[e.type]||0)+1; return out; }, {}));
const snap = (page:any,name:string,fullPage=true) => page.screenshot({ path:`${root}/images/${name}.png`, fullPage, animations:'allow' });
const harness = async (page:any,search:string) => {
  const response = await page.goto(base+search, { waitUntil:'networkidle' });
  await page.locator('[data-harness-version="v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  result.pages.push({ url:page.url(), status:response.status(), loadedAt:new Date().toISOString(), meta:await page.evaluate(() => ({ version:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'), innerWidth, clientWidth:document.documentElement.clientWidth })) });
};
const metrics = (page:any,selector='[data-md3-list-item]') => page.locator(selector).evaluateAll((nodes:any[]) => nodes.map((n:any) => {
  const s=getComputedStyle(n); const r=n.getBoundingClientRect();
  return { id:n.id, tag:n.tagName, hidden:n.hidden, rendered:!!n.getClientRects().length, rect:{x:r.x,y:r.y,width:r.width,height:r.height}, display:s.display, color:s.color, bg:s.backgroundColor, padding:s.padding, radius:s.borderRadius, overflow:s.overflow, scrollWidth:n.scrollWidth, clientWidth:n.clientWidth, children:[...n.children].map((c:any) => { const r=c.getBoundingClientRect();const s=getComputedStyle(c); return { tag:c.tagName, role:c.getAttribute('role'), leading:c.dataset.leadingKind, rect:{x:r.x,y:r.y,width:r.width,height:r.height}, color:s.color, font:s.fontSize, opacity:s.opacity }; }) };
}));
const getEvents = (page:any) => page.evaluate(() => window.events);

for (const [name,type] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const) {
  await mkdir(`/private/tmp/react-md3e-qa-firefox-list-item`,{recursive:true});
  const browser = await type.launch({ headless:true, ...(name==='firefox' ? { env:{ ...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-list-item' } } : {}) });
  result.browsers.push({ name, version:browser.version(), os:process.platform, arch:process.arch });
  const context=await browser.newContext({ viewport:{ width:1000,height:900 },locale:'en-US',timezoneId:'UTC',deviceScaleFactor:1 });
  const page=await context.newPage();
  page.on('console',(m:any) => { if (['warning','error'].includes(m.type())) result.console.push({ browser:name,type:m.type(),text:m.text(),url:page.url() }); });
  page.on('pageerror',(e:any) => result.console.push({ browser:name,type:'pageerror',text:e.message,url:page.url() }));
  try {
    if (name==='chromium') {
      const timeline=JSON.parse(await readFile(`${root}/raw/timeline.json`,'utf8'));
      timeline.firstUiCheckAt=new Date().toISOString();
      await writeFile(`${root}/raw/timeline.json`,JSON.stringify(timeline,null,2));
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-listitem--playground&viewMode=story',{waitUntil:'networkidle'});
      await page.locator('[data-md3-list-item]').waitFor();
      await page.evaluate(() => document.fonts.ready);
      result.storybook={ url:page.url(), metrics:await metrics(page) };
      await snap(page,'storybook-playground');
    }

    await harness(page,'?case=static');
    const stat=await metrics(page);
    result.checks.push({ id:`${name}-static-metrics`, observed:stat });
    check(`${name}-LI-G1-heights`,stat.find((x:any)=>x.id==='one').rect.height>=55.5 && stat.find((x:any)=>x.id==='two').rect.height>=71.5 && stat.find((x:any)=>x.id==='three').rect.height>=87.5,stat.filter((x:any)=>['one','two','three'].includes(x.id)));
    check(`${name}-LI-N1-hidden`,!stat.find((x:any)=>x.id==='hidden-static').rendered,{library:stat.find((x:any)=>x.id==='hidden-static'),native:await page.locator('#hidden-native').evaluate((n:any)=>({ rendered:!!n.getClientRects().length,display:getComputedStyle(n).display }))});
    check(`${name}-LI-N1-ref`,await page.evaluate(()=>window.refs.one.tag==='LI' && document.querySelector('#one').getAttribute('data-consumer')==='yes'),await page.evaluate(()=>window.refs));
    await snap(page,`${name}-static-desktop`);
    if (name==='chromium') {
      result.staticAxe=await new AxeBuilder({page}).include('#allocated-parent').analyze();
      for (const search of ['?case=static&width=240','?case=static&width=180&dir=rtl','?case=static&width=320&font200','?case=static&width=400&scheme=dark&brand=forest','?case=static&variant=standard']) {
        await harness(page,search);
        result.checks.push({ id:`static-boundary-${search}`, observed:await metrics(page), pageOverflow:await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth})) });
        await snap(page,`chromium-static-${search.includes('font200')?'font200':search.includes('dark')?'dark-forest':search.includes('standard')?'standard':search.includes('rtl')?'180-rtl':'240'}`);
      }
    }

    await harness(page,'?case=actions');
    const initial=await page.locator('#actions button,#actions a,#actions input').evaluateAll((nodes:any[])=>nodes.map((n:any)=>({id:n.id,tabIndex:n.tabIndex,disabled:n.disabled,ariaDisabled:n.getAttribute('aria-disabled'),hidden:!!n.closest('[hidden]'),inert:!!n.closest('[inert]')})));
    result.checks.push({ id:`${name}-initial-action-tabs`, observed:initial });
    await page.locator('#before').focus();
    await page.keyboard.press('Tab');
    check(`${name}-LI-I3-entry`,(await focus(page))==='offline',await focus(page));
    await page.keyboard.press('ArrowRight');
    check(`${name}-LI-I3-next-primary`,(await focus(page))==='primary',await focus(page));
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowDown');
    check(`${name}-LI-I3-next-secondary`,(await focus(page))==='save',await focus(page));
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    check(`${name}-LI-I3-exit`,(await focus(page))==='native-button',await focus(page));
    await page.keyboard.press('Shift+Tab');
    check(`${name}-LI-I3-reentry`,(await focus(page))==='offline',await focus(page));
    await page.keyboard.press('End');
    check(`${name}-LI-I3-end`,(await focus(page))==='dynamic-action',await focus(page));
    await page.keyboard.press('ArrowDown');
    check(`${name}-LI-I3-wrap`,(await focus(page))==='offline',await focus(page));
    await page.locator('#offline').click();
    await page.locator('#save').click();
    await page.locator('#primary').click();
    check(`${name}-LI-I1-counts`,(await eventCounts(page)).primary===3 && !(await eventCounts(page)).submit,{ counts:await eventCounts(page) });
    await page.locator('#link').focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('Enter');
    await page.locator('#link').click();
    check(`${name}-LI-I1-link`,(await eventCounts(page)).link===3,{counts:await eventCounts(page),href:await page.locator('#link').getAttribute('href'),name:await page.locator('#link').getAttribute('aria-label')});
    const disBox=await page.locator('#disabled-link').boundingBox();
    await page.mouse.click(disBox.x+disBox.width/2,disBox.y+disBox.height/2);
    await page.mouse.click(disBox.x+disBox.width/2,disBox.y+disBox.height/2,{button:'middle'});
    const slotBox=await page.locator('#disabled-save').boundingBox();
    await page.mouse.click(slotBox.x+slotBox.width/2,slotBox.y+slotBox.height/2);
    check(`${name}-LI-I2-disabled`,!(await eventCounts(page))['disabled-link'] && !(await eventCounts(page))['disabled-aux'] && !(await eventCounts(page))['disabled-save'],await eventCounts(page));
    const slots=await page.locator('#multi [data-action-position],#multi [data-md3-list-action],#multi #offline,#multi #save').evaluateAll((nodes:any[])=>nodes.map((n:any)=>({id:n.id,position:n.dataset.actionPosition,rect:n.getBoundingClientRect().toJSON(),inert:!!n.closest('[inert]')})));
    result.checks.push({id:`${name}-LI-I2-targets`,observed:slots});
    await page.locator('#edit-input').click();
    await page.keyboard.press('ArrowLeft');
    check(`${name}-LI-I3-edit-owner`,(await focus(page))==='edit-input',await focus(page));
    await page.locator('#remove').click();
    await page.locator('#disable').click();
    await page.locator('#before').focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('End');
    check(`${name}-LI-I3-dynamic`,(await focus(page))==='edit-input',await focus(page));
    result.checks.push({id:`${name}-action-events`,observed:await getEvents(page)});
    await snap(page,`${name}-actions`);
    if (name==='chromium') result.actionAxe=await new AxeBuilder({page}).include('#allocated-parent').analyze();

    await harness(page,'?case=actions');
    await page.locator('#save').click();
    await page.keyboard.press('Tab');
    check(`${name}-LI-I3-pointer-first-exit`,(await focus(page))==='native-button',await focus(page));
    await page.keyboard.press('Shift+Tab');
    check(`${name}-LI-I3-pointer-first-reentry`,(await focus(page))==='offline',await focus(page));

    await harness(page,'?case=selection');
    await page.locator('#select-b [role=option]').click();
    check(`${name}-LI-S1-selection`,await page.locator('#select-b [role=option]').getAttribute('aria-selected')==='true',await page.locator('#single').ariaSnapshot());
    await page.locator('#select-b [role=option]').click();
    check(`${name}-LI-S1-no-clear`,await page.locator('#single-value').textContent()==='b',await eventCounts(page));
    await page.locator('#select-d [role=option]').click();
    check(`${name}-LI-S1-readonly`,await page.locator('#single-value').textContent()==='b',await eventCounts(page));
    await page.locator('#multi-b [role=option]').click();
    check(`${name}-LI-S1-multiple`,await page.locator('#multi-a [role=option]').getAttribute('aria-selected')==='true' && await page.locator('#multi-b [role=option]').getAttribute('aria-selected')==='true',await getEvents(page));
    await snap(page,`${name}-selection`);
    if (name==='chromium') {
      result.selectionAxe=await new AxeBuilder({page}).include('#allocated-parent').analyze();
      for (const query of ['?case=selection&fixed','?case=selection&readonly','?case=selection&disabled']) {
        await harness(page,query);
        const row=page.locator('#select-b [role=option]');
        if (query.includes('disabled')) {
          const box=await row.boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
        } else { await row.click(); }
        check(`LI-S1-${query}`,await page.locator('#single-value').textContent()==='a',{events:await getEvents(page),aria:await page.locator('#single').ariaSnapshot()});
      }
    }

    await harness(page,'?case=expansion&keep');
    const trigger=page.locator('#expand-trigger');
    await trigger.click();
    await page.waitForTimeout(650);
    check(`${name}-LI-S2-open`,await trigger.getAttribute('aria-expanded')==='true',{controls:await trigger.getAttribute('aria-controls'),panel:await page.locator('#expand-panel').count()});
    await page.locator('#panel-input').fill('Saved note');
    await page.locator('#nested-action').click();
    await trigger.click();
    check(`${name}-LI-S2-immediate-inert`,await page.locator('#expand-panel').getAttribute('inert')!==null && await page.locator('#expand-panel').getAttribute('aria-hidden')==='true',await page.locator('#expand-panel').evaluate((n:any)=>({inert:n.inert,aria:n.getAttribute('aria-hidden')})));
    await page.waitForTimeout(650);
    await trigger.click();
    await page.waitForTimeout(650);
    check(`${name}-LI-S2-keep`,await page.locator('#panel-input').inputValue()==='Saved note',await page.locator('#panel-input').inputValue());
    await page.locator('#cancel-trigger').click();
    await page.locator('#prevent-trigger').click();
    check(`${name}-LI-S2-cancel`,await page.locator('#cancel-trigger').getAttribute('aria-expanded')==='false' && await page.locator('#prevent-trigger').getAttribute('aria-expanded')==='false',await getEvents(page));
    await page.locator('#controlled-trigger').click();
    check(`${name}-LI-S2-controlled`,await page.locator('#controlled-trigger').getAttribute('aria-expanded')==='true',await getEvents(page));
    await page.locator('#popover-trigger').click();
    await page.locator('#popover-action').click();
    await page.keyboard.press('Escape');
    result.checks.push({id:`${name}-popover-focus`,observed:await focus(page)});
    await page.locator('#open-dialog').click();
    await page.locator('#dialog-expansion-trigger').click();
    await page.locator('#dialog-popover-trigger').click();
    await page.locator('#dialog-popover-action').click();
    await page.setViewportSize({width:400,height:600});
    await snap(page,`${name}-nested-overlays`,false);
    await page.keyboard.press('Escape');
    await page.locator('#dialog-close').click();
    check(`${name}-LI-T1-overlay-events`,(await eventCounts(page))['dialog-popover']===1,{counts:await eventCounts(page),focus:await focus(page)});
    await page.setViewportSize({width:1000,height:900});
    if (name==='chromium') {
      await harness(page,'?case=expansion');
      await page.locator('#expand-trigger').click();await page.waitForTimeout(650);await page.locator('#panel-input').fill('Reset test');
      await page.locator('#expand-trigger').click();await page.waitForTimeout(650);
      check('LI-S2-unmount',await page.locator('#panel-input').count()===0,await page.locator('#panel-input').count());
      await page.locator('#expand-trigger').click();await page.waitForTimeout(650);
      check('LI-S2-reset',await page.locator('#panel-input').inputValue()==='Initial note',await page.locator('#panel-input').inputValue());
      result.disclosureAxe=await new AxeBuilder({page}).include('#allocated-parent').analyze();
    }
  } catch(e:any) { result.checks.push({id:`${name}-run-error`,ok:false,error:e.stack}); await snap(page,`${name}-error`).catch(()=>{}); }
  await save();
  await context.close();

  for (const reduced of name==='chromium' ? [false,true] : [false]) {
    const ctx=await browser.newContext({ viewport:{width:900,height:600},reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:`${root}/videos`,size:{width:900,height:600}} });
    const p=await ctx.newPage();
    await harness(p,'?case=motion&keep');
    const info:any={ outputDir:`${root}/raw`,outputPath:(f:string)=>`${root}/raw/${name}-${reduced?'reduced':'normal'}-${f}`,attach:async()=>{} };
    const targets={root:'#expand',header:'#expand > [data-md3-list-item-actions]',panel:'#expand-panel',following:'#following',parent:'#expansions',payload:'#payload'};
    const rules:any=[
      {id:'header-x',kind:'relative',target:'header',other:'parent',metric:'x',min:0,max:0},
      {id:'header-width',kind:'relative',target:'header',other:'parent',metric:'width',min:0,max:0},
      {id:'panel-x',kind:'relative',target:'panel',other:'header',metric:'x',min:0,max:0},
      {id:'panel-width',kind:'relative',target:'panel',other:'header',metric:'width',min:0,max:0},
      {id:'panel-header-gap',kind:'gap',target:'header',other:'panel',axis:'y',min:0,max:0},
      {id:'following-root-gap',kind:'gap',target:'root',other:'following',axis:'y',min:2,max:2},
      {id:'panel-height',kind:'range',target:'panel',metric:'height',min:0,max:209},
      {id:'panel-containment',kind:'containment',target:'panel',boundary:'root'},
    ];
    for (const transition of ['open','close','rapid']) {
      const recorder=await recordMotion(p,targets,360);
      await p.locator('#expand-trigger').click();
      if(transition==='rapid') { await p.waitForTimeout(80);await p.locator('#expand-trigger').click();await p.waitForTimeout(80);await p.locator('#expand-trigger').click(); }
      await p.waitForTimeout(850);
      const data=await recorder.stop(info,transition);
      const analysis=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,maxFrameGapMs:100,minSamples:reduced?2:10});
      let assertion='PASS';try{expectSpatialConstraints(data,rules,{tolerancePx:0.5,maxFrameGapMs:100,minSamples:reduced?2:10});}catch(e:any){assertion=e.message;}
      const heights=data.frames.map((f:any)=>f.elements.panel?.height).filter((v:any)=>v!==undefined);
      const intermediates=[...new Set(heights.filter((h:number)=>h>0.5 && h<189.5).map((h:number)=>Math.round(h*10)/10))];
      result.checks.push({id:`${name}-${reduced?'reduced':'normal'}-LI-M1-${transition}`,analysis,assertion,intermediateCount:intermediates.length,minHeight:Math.min(...heights),maxHeight:Math.max(...heights),totalFrames:data.frames.length});
    }
    await snap(p,`${name}-${reduced?'reduced':'normal'}-motion-final`);
    const video=p.video();await ctx.close();
    result.checks.push({id:`${name}-${reduced?'reduced':'normal'}-video`,path:await video.path()});
  }
  await browser.close();
  await save();
}
result.finishedAt=new Date().toISOString();
await save();
console.log(JSON.stringify({browsers:result.browsers,checks:result.checks.map((r:any)=>({id:r.id,ok:r.ok,error:r.error,assertion:r.assertion,intermediateCount:r.intermediateCount,analysis:r.analysis})),console:result.console,finishedAt:result.finishedAt},null,2));
