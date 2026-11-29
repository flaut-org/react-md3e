import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const out=path.resolve('test-results/ui-review/2026-11-28/dialog-title');
const harness='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-title/harness-v1.html';
const results={startedAt:new Date().toISOString(),cases:[]};
for(const [engine,type] of Object.entries({chromium,firefox,webkit})) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-dialog-title',{recursive:true});
  const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-dialog-title'}}:{});
  for(const {name,query,viewport} of [
    {name:'short-200-compact',query:'mode=basic&scale=2',viewport:{width:320,height:740}},
    {name:'short-200-short',query:'mode=basic&scale=2',viewport:{width:320,height:400}},
    {name:'focused-long-200',query:'mode=focus&scale=2',viewport:{width:320,height:400}},
    {name:'keyboard-focus-settled',query:'mode=focus',viewport:{width:640,height:600}},
    {name:'hidden-full-hit',query:'mode=full-hidden',viewport:{width:320,height:740}},
  ]) {
    const context=await browser.newContext({viewport});
    const page=await context.newPage();
    await page.goto(`${harness}?${query}`,{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    await page.getByTestId('open').click();
    await page.waitForTimeout(700);
    const measure=()=>page.evaluate(()=>{
      const rect=el=>{if(!el)return null;const r=el.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
      const title=document.querySelector('[data-testid="title"]');
      const popup=document.querySelector('[data-testid="popup"]');
      const content=document.querySelector('[data-testid="content"]');
      const text=document.querySelector('[data-testid="headline-text"]');
      return {title:rect(title),popup:rect(popup),content:rect(content),text:rect(text),popupScrollTop:popup?.scrollTop,contentScrollTop:content?.scrollTop,titleHidden:title?.hidden,titleDisplay:title&&getComputedStyle(title).display,active:document.activeElement?.outerHTML,ref:window.__dialogTitleQA.currentRef(),events:window.__dialogTitleQA.log};
    });
    const initial=await measure();
    let afterInput;
    if(name==='keyboard-focus-settled') {
      await page.keyboard.press('Tab'); await page.waitForTimeout(100);
      const forward=await measure();
      await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(150);
      const backward=await measure();
      afterInput={forward,backward};
    } else if(name==='hidden-full-hit') {
      const native=await page.getByTestId('native-hidden').evaluate(el=>({hidden:el.hidden,display:getComputedStyle(el).display,rects:el.getClientRects().length}));
      const hit=await page.getByTestId('header-close').evaluate(el=>{const r=el.getBoundingClientRect();return {center:{x:r.x+r.width/2,y:r.y+r.height/2},hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.outerHTML};});
      await page.getByTestId('header-close').click();
      await page.waitForTimeout(650);
      afterInput={native,hit,closed:await measure()};
    } else {
      await page.getByTestId('title').hover({force:true});
      await page.mouse.wheel(0,-1500);
      await page.waitForTimeout(200);
      afterInput=await measure();
    }
    await page.screenshot({path:path.join(out,'images',`${engine}-investigation-${name}.png`)});
    results.cases.push({engine,name,query,viewport,initial,afterInput});
    await context.close();
  }
  await browser.close();
}
results.finishedAt=new Date().toISOString();
await writeFile(path.join(out,'raw','investigate-v1.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results.cases.map(c=>({engine:c.engine,name:c.name,title:c.initial.title,popup:c.initial.popup,scroll:c.initial.popupScrollTop,afterScroll:c.afterInput.popupScrollTop,hiddenDisplay:c.initial.titleDisplay,hidden:c.initial.titleHidden,afterActive:c.afterInput.backward?.active})),null,2));
