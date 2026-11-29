import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const out=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-list/controls-v2.html';
const results={startedAt:new Date().toISOString(),ids:[],hidden:[],direction:[],touch:[],resize:[],manualSpace:[]};
async function snapshot(page){return page.locator('#qa-list').evaluate(row=>({hidden:row.hidden,display:getComputedStyle(row).display,rect:row.getBoundingClientRect().toJSON(),direction:getComputedStyle(row).direction,active:document.activeElement.getAttribute('data-value'),tabs:[...row.querySelectorAll('[role="tab"]')].map(t=>({id:t.id,value:t.getAttribute('data-value'),selected:t.getAttribute('aria-selected'),controls:t.getAttribute('aria-controls'),targetExists:!!document.getElementById(t.getAttribute('aria-controls')),rect:t.getBoundingClientRect().toJSON()})),panels:[...document.querySelectorAll('[role="tabpanel"]')].map(t=>({id:t.id,labelledby:t.getAttribute('aria-labelledby'),targetExists:!!document.getElementById(t.getAttribute('aria-labelledby'))}))}));}
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
  await mkdir('/private/tmp/react-md3e-qa-firefox-tab-list',{recursive:true});
  const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab-list'}}:{});
  try{
    const context=await browser.newContext({viewport:{width:850,height:650},deviceScaleFactor:1});const page=await context.newPage();
    const load=async query=>{await page.goto(`${base}?${query}`,{waitUntil:'domcontentloaded'});await page.locator('[data-harness-version="tab-list-controls-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(700);};
    for(const custom of ['none','tab','panel','both']){
      await load(`custom=${custom}`);
      const axe=await new AxeBuilder({page}).include('#qa-list').analyze();
      const value={engine,custom,state:await snapshot(page),axe:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};
      results.ids.push(value);
      if(custom==='none')await page.screenshot({path:path.join(out,'images',`${engine}-generated-id-control.png`)});
    }
    await load('custom=none');
    const wide=await snapshot(page);await page.setViewportSize({width:320,height:650});await page.waitForTimeout(500);
    const compact=await snapshot(page);results.resize.push({engine,wide,compact,document:await page.evaluate(()=>({clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth}))});
    await page.screenshot({path:path.join(out,'images',`${engine}-live-resize320.png`)});await page.setViewportSize({width:850,height:650});
    await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-list/harness.html',{waitUntil:'domcontentloaded'});await page.locator('[data-harness-version="tab-list-v1"]').waitFor();await page.waitForTimeout(700);
    await page.locator('#before').click();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');await page.keyboard.press('ArrowRight');await page.keyboard.press('Space');
    results.manualSpace.push({engine,selected:await page.locator('#main-tab-1').getAttribute('aria-selected'),events:await page.evaluate(()=>window.qaEvents)});
    await load('mode=hidden');
    const before=await snapshot(page);
    const native=await page.locator('#bare-hidden').evaluate(e=>({display:getComputedStyle(e).display,rects:e.getClientRects().length,hidden:e.hidden}));
    await page.locator('#before').click();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
    const focused=await snapshot(page);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(450);
    const activated=await snapshot(page);
    const hit=await page.locator('#qa-list [role="tab"]').nth(2).evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));});
    await page.locator('#qa-list [role="tab"]').nth(2).click();
    const pointer=await snapshot(page);
    const aria=await page.locator('main').ariaSnapshot();
    await page.screenshot({path:path.join(out,'images',`${engine}-hidden-confirmed.png`),animations:'allow'});
    results.hidden.push({engine,before,native,focused,activated,hit,pointer,aria,events:await page.evaluate(()=>window.qaEvents)});

    for(const mode of ['static','live','explicitlive']){
      await load(`mode=${mode}&initial=${mode==='static'?'rtl':'ltr'}`);
      if(mode!=='static')await page.locator('#toggle-dir').click();
      await page.waitForTimeout(500);
      await page.locator('#before').click();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
      const before=await snapshot(page);await page.keyboard.press('ArrowLeft');await page.waitForTimeout(500);
      const after=await snapshot(page);
      results.direction.push({engine,mode,before,after});
      if(engine==='chromium')await page.screenshot({path:path.join(out,'images',`direction-${mode}.png`),animations:'allow'});
    }
    await context.close();
    if(engine==='webkit'){
      const touchContext=await browser.newContext({viewport:{width:320,height:700},isMobile:true,hasTouch:true});const p=await touchContext.newPage();
      await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-list/harness.html?scenario=manual',{waitUntil:'domcontentloaded'});await p.locator('[data-harness-version="tab-list-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);
      await p.locator('#main-tab-2').tap();await p.waitForTimeout(500);
      results.touch.push({engine,cssViewport:await p.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth})),selected:await p.locator('#main-tab-2').getAttribute('aria-selected'),events:await p.evaluate(()=>window.qaEvents),drag:'UNVERIFIED: mobile WebKit mouse.wheel unsupported; no synthetic scroll substituted'});
      await p.screenshot({path:path.join(out,'images','webkit-mobile-tap.png')});await touchContext.close();
    }
  }finally{await browser.close();await writeFile(path.join(out,'raw/controls-v2-results.json'),JSON.stringify(results,null,2));}
}
results.finishedAt=new Date().toISOString();await writeFile(path.join(out,'raw/controls-v2-results.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify({ids:results.ids.map(x=>({engine:x.engine,custom:x.custom,violations:x.axe.map(v=>v.id)})),hidden:results.hidden.map(x=>({engine:x.engine,display:x.before.display,native:x.native.display,focused:x.focused.active,pointerSelected:x.pointer.tabs.find(t=>t.selected==='true')?.value,hit:x.hit})),direction:results.direction.map(x=>({engine:x.engine,mode:x.mode,active:x.after.active,selected:x.after.tabs.find(t=>t.selected==='true')?.value})),touch:results.touch},null,2));
