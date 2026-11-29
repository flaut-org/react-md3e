import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-group/harness-v3.html';
const out={startedAt:new Date().toISOString(),inventory:'v1+A1-A5',rows:[]};
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-group'}}:{});
 try{
  const cases=engine==='chromium'?[['german','?unbroken=1'],['german-wrap-control','?unbroken=1&wrap=1'],['grouped-rest',''],['dark-standard','?dark=1'],['dark-vibrant','?dark=1&vibrant=1'],['hidden-touch','?hidden=1']]:[['german','?unbroken=1']];
  for(const [name,query] of cases){
   const context=await browser.newContext({viewport:{width:320,height:640},hasTouch:name==='hidden-touch',isMobile:name==='hidden-touch'});const page=await context.newPage();const row={engine,name,query,errors:[]};page.on('pageerror',e=>row.errors.push(e.message));
   try{
    await page.goto(base+query,{waitUntil:'networkidle'});await page.locator('[data-harness-version="menu-group-v3"]').waitFor();if(name==='hidden-touch')await page.getByTestId('opener').tap();else await page.getByTestId('opener').click();await page.waitForTimeout(650);
    row.aria=await page.getByTestId('qa-menu').ariaSnapshot();
    row.geometry=await page.evaluate(()=>{const info=n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,overflowX:s.overflowX,overflowWrap:s.overflowWrap,display:s.display,hidden:n.hidden,color:s.color,bg:s.backgroundColor}};const ranges=n=>{const r=document.createRange();r.selectNodeContents(n);return[...r.getClientRects()].map(x=>({x:x.x,y:x.y,width:x.width,height:x.height,right:x.right,bottom:x.bottom}))};return{marker:document.querySelector('[data-harness-version]').dataset.harnessVersion,innerWidth,clientWidth:document.documentElement.clientWidth,menu:info(document.querySelector('[data-testid="qa-menu"]')),group:info(document.querySelector('#group-one')),caption:info(document.querySelector('#group-one > :first-child')),body:info(document.querySelector('#group-one > :first-child > span')),captionRanges:ranges(document.querySelector('[data-testid="caption1-text"]')),item:info(document.querySelector('[data-testid="item-1"]')),itemRanges:ranges(document.querySelector('[data-testid="item-1"]')),bare:info(document.querySelector('#bare-group')),ref:window.qaRef()}});
    row.screenshot=`artifacts/${engine}-validate-${name}.png`;await page.screenshot({path:root+row.screenshot});
    if(name==='hidden-touch'){await page.getByTestId('item-1').tap();row.events=await page.evaluate(()=>window.qaEvents);await page.waitForTimeout(650);row.closedAfterAction=!(await page.getByTestId('qa-menu').isVisible());}
    if(name==='grouped-rest'){
     await page.keyboard.press('Escape');await page.waitForTimeout(650);row.cycles=[];for(let i=0;i<3;i++){await page.getByTestId('opener').click();await page.waitForTimeout(550);row.cycles.push({groups:await page.locator('[data-md3-menu-group]').count(),aria:await page.getByTestId('qa-menu').ariaSnapshot()});await page.keyboard.press('Escape');await page.waitForTimeout(550)}
     await page.getByTestId('update').click();await page.getByTestId('opener').click();await page.waitForTimeout(650);row.updatedAria=await page.getByTestId('qa-menu').ariaSnapshot();
    }
   }catch(e){row.error=String(e)}finally{out.rows.push(row);await context.close();await writeFile(root+'artifacts/validation.json',JSON.stringify(out,null,2))}
  }
 }finally{await browser.close()}
}
out.finishedAt=new Date().toISOString();await writeFile(root+'artifacts/validation.json',JSON.stringify(out,null,2));console.log(JSON.stringify(out.rows.map(x=>({engine:x.engine,name:x.name,error:x.error,menu:x.geometry?.menu,captionRanges:x.geometry?.captionRanges,events:x.events}))));
