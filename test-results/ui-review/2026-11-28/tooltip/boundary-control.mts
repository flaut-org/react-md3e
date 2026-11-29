import {chromium,firefox,webkit,expect} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('test-results/ui-review/2026-11-28/tooltip/boundary-control');await mkdir(root,{recursive:true});const results=[];
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tooltip/harness-v2.html';
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tooltip'}}:{})});const context=await browser.newContext({viewport:{width:320,height:180}});const page=await context.newPage();const row={browser:name,version:browser.version(),cases:[],errors:[]};results.push(row);
 await page.addInitScript(()=>{window.__rawErrors=[];window.addEventListener('error',e=>window.__rawErrors.push({message:e.message,filename:e.filename,line:e.lineno,column:e.colno,error:String(e.error)}));window.addEventListener('unhandledrejection',e=>window.__rawErrors.push({rejection:String(e.reason)}));});
 page.on('pageerror',e=>row.errors.push({name:e.name,message:e.message,stack:e.stack,string:String(e),url:page.url()}));
 const load=async(q)=>{await page.goto(base+'?'+q);await expect(page.locator('[data-harness-version]')).toHaveAttribute('data-harness-version','tooltip-v2')};
 const geom=async()=>page.evaluate(()=>{const rect=(s)=>{const n=document.querySelector(s),r=n?.getBoundingClientRect();return n&&r?{x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right,scrollTop:n.scrollTop,scrollHeight:n.scrollHeight,clientHeight:n.clientHeight,html:n.outerHTML}:null};return{tip:rect('#audit-tip'),body:rect('[data-md3-tooltip-body]'),actions:rect('[data-md3-tooltip-actions]'),trigger:rect('#trigger'),active:document.activeElement?.id,errors:window.__rawErrors,events:window.__tooltipAudit.events}});
 for(const q of ['variant=rich&fast','variant=rich&fast&long','variant=rich&fast&noactions','variant=rich&fast&font2']){
  await load(q);await page.locator('#trigger').hover();await expect(page.getByRole('dialog')).toBeVisible();await page.waitForTimeout(900);const before=await geom();const box=await page.getByRole('dialog').boundingBox();await page.mouse.move(box.x+box.width/2,box.y+Math.min(box.height-1,45));await page.mouse.wheel(0,400);await page.waitForTimeout(300);const afterWheel=await geom();await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.waitForTimeout(100);const afterTab=await geom();const shot=name+'-'+(q.includes('font2')?'font2':q.includes('long')?'long':q.includes('noactions')?'noactions':'short')+'.png';await page.screenshot({path:path.join(root,shot),animations:'allow'});
  row.cases.push({query:q,before,afterWheel,afterTab,screenshot:shot});
 }
 await page.setViewportSize({width:320,height:640});await load('variant=rich&fast');await page.locator('#trigger').hover();await expect(page.getByRole('dialog')).toBeVisible();await page.waitForTimeout(800);row.adequateHeightControl=await geom();await page.screenshot({path:path.join(root,name+'-adequate-height.png'),animations:'allow'});
 if(name==='webkit'){
  row.dynamicRepeats=[];for(let i=0;i<5;i++){await load('variant=rich&dynamic');await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.keyboard.press('Enter');await page.waitForTimeout(600);row.dynamicRepeats.push(await geom());await page.keyboard.press('Enter');await page.waitForTimeout(600);}
 }
 await context.close();await browser.close();await writeFile(path.join(root,'results.json'),JSON.stringify(results,null,2));console.log(name+' boundary controls complete');
}
