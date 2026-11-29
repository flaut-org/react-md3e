import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/collapsible');const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/collapsible/harness.html';const out={startedAt:new Date().toISOString(),checks:[],production:[],errors:[]};
for(const[engine,launcher]of[['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 const browser=await launcher.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-collapsible'}}:{})});
 const context=await browser.newContext({viewport:{width:390,height:1400},deviceScaleFactor:1,hasTouch:true});const page=await context.newPage();
 try{
  await page.goto(base+'?dark=1&rtl=1&large=1');await page.locator('[data-harness-version="collapsible-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(800);await page.locator('#narrow-parent').scrollIntoViewIfNeeded();await page.locator('#narrow-parent').screenshot({path:path.join(dir,'images',`${engine}-narrow-tall-control.png`),animations:'allow'});
  out.checks.push({engine,kind:'narrow-tall-viewport-control',geometry:await page.locator('#narrow-parent').evaluate((n)=>({viewport:{innerWidth,innerHeight},parent:n.getBoundingClientRect().toJSON(),panel:n.querySelector('[data-md3-collapsible-panel]').getBoundingClientRect().toJSON(),inner:n.querySelector('[data-md3-collapsible-panel] > div').getBoundingClientRect().toJSON(),button:n.querySelector('button:last-child').getBoundingClientRect().toJSON()}))});
  await page.setViewportSize({width:1000,height:800});await page.goto(base);await page.locator('[data-harness-version="collapsible-v1"]').waitFor();
  for(const id of ['cancel-false','cancel-event','reject','disabled-root','trigger-disabled','fieldset-disclosure']){
   const target=page.locator(`#${id} > button`);await target.focus();await page.keyboard.press('Enter');await page.keyboard.press('Space');await page.waitForTimeout(220);const keyboard=await target.getAttribute('aria-expanded');await target.scrollIntoViewIfNeeded();const box=await target.boundingBox();await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);await page.waitForTimeout(220);out.checks.push({engine,kind:'keyboard-touch-cancel-disabled',id,keyboard,afterTouch:await target.getAttribute('aria-expanded'),events:await page.evaluate(()=>window.__qa.events)});
  }
  await page.getByTestId('main-trigger').click();await page.waitForTimeout(800);await page.locator('#retained-note').focus();await page.getByTestId('main-trigger').click();await page.waitForTimeout(800);
  const hit=await page.locator('#retained-note').evaluate((n)=>{const r=n.getBoundingClientRect();return {rect:r.toJSON(),clientRects:n.getClientRects().length,hiddenAncestor:!!n.closest('[hidden]'),active:n===document.activeElement,pointTarget:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id};});out.checks.push({engine,kind:'closed-hit-test',hit});
 }catch(e){out.errors.push({engine,error:String(e),stack:e.stack});}
 await context.close();
 const pc=await browser.newContext({viewport:{width:1000,height:800}});const pp=await pc.newPage();const errors=[];const console=[];pp.on('pageerror',(e)=>errors.push(String(e)));pp.on('console',(m)=>{if(m.type()==='error'||m.type()==='warning')console.push({type:m.type(),text:m.text(),url:pp.url()});});
 try{
  const response=await pp.goto('http://127.0.0.1:3100/essentials');await pp.getByRole('button',{name:'Travel details',exact:true}).click();await pp.getByLabel('Retained travel note',{exact:true}).fill('Clean production hydration');await pp.getByRole('button',{name:'Travel details',exact:true}).click();await pp.waitForTimeout(800);await pp.getByRole('button',{name:'Travel details',exact:true}).click();await pp.waitForTimeout(800);const value=await pp.getByLabel('Retained travel note',{exact:true}).inputValue();
  await pp.goto('http://127.0.0.1:3100/streaming');await pp.getByRole('button',{name:'Streamed disclosure',exact:true}).click();await pp.waitForTimeout(800);const region=await pp.getByRole('region',{name:'Streamed disclosure',exact:true}).ariaSnapshot();out.production.push({engine,status:response.status(),value,streamingRegion:region,console,errors});
 }catch(e){out.errors.push({engine,production:true,error:String(e)});}
 await pc.close();await browser.close();
}
out.finishedAt=new Date().toISOString();await writeFile(path.join(dir,'raw','final-checks.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out));
