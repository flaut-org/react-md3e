import { chromium,firefox,webkit } from '@playwright/test';
import { readFile,writeFile } from 'node:fs/promises';
const root=new URL('../',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-group/harness-v2.html';
const output={at:new Date().toISOString(),fixtureVersion:'menu-group-v2',rows:[]};
const sleep=page=>page.waitForTimeout(650);
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-group'}}:{});
 try{
  for(const scenario of ['fresh-keyboard','hidden-standard','nested','unbroken']){
   if(engine!=='chromium'&&['nested','unbroken'].includes(scenario))continue;
   const context=await browser.newContext({viewport:{width:scenario==='unbroken'?320:800,height:640}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const query=scenario==='hidden-standard'?'?hidden=1&layout=standard':scenario==='nested'?'?nested=1&constrained=1':scenario==='unbroken'?'?unbroken=1':'';
   const row={engine,scenario,query,errors};
   try{
    await page.goto(base+query,{waitUntil:'networkidle'});await page.locator('[data-harness-version="menu-group-v2"]').waitFor();
    if(scenario==='nested')await page.getByTestId('open-dialog').click();
    if(scenario==='fresh-keyboard'){
     row.tabEntry=[];for(let i=0;i<6;i++){await page.keyboard.press('Tab');row.tabEntry.push(await page.evaluate(()=>document.activeElement?.getAttribute('data-testid')||document.activeElement?.tagName));if(row.tabEntry.at(-1)==='opener')break;}
     await page.getByTestId('opener').press('ArrowDown');
    }else await page.getByTestId('opener').click();
    await sleep(page);row.aria=await page.getByTestId('qa-menu').ariaSnapshot();
    row.geometry=await page.evaluate(()=>{const info=n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return{tag:n.tagName,hidden:n.hidden,display:s.display,x:r.x,y:r.y,width:r.width,height:r.height,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,color:s.color,bg:s.backgroundColor}};return{menu:info(document.querySelector('[data-testid="qa-menu"]')),group:info(document.querySelector('#group-one')),bare:info(document.querySelector('#bare-group')),caption:info(document.querySelector('#group-one > :first-child')),body:info(document.querySelector('#group-one > :first-child > span')),events:window.qaEvents,dialogs:[...document.querySelectorAll('[role=dialog],[role=alertdialog]')].map(n=>({role:n.getAttribute('role'),hidden:n.getAttribute('aria-hidden'),inert:n.inert,testId:n.getAttribute('data-testid')}))}});
    if(scenario==='fresh-keyboard'){
     row.first=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');row.boundary=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
     await page.keyboard.press('Tab');await sleep(page);row.tabExit={open:await page.getByTestId('qa-menu').isVisible(),focus:await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'))};
     await page.getByTestId('opener').press('ArrowDown');await sleep(page);await page.keyboard.press('Shift+Tab');await sleep(page);row.shiftTabExit={open:await page.getByTestId('qa-menu').isVisible(),focus:await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'))};
    }
    if(scenario==='nested'){
     row.dialog=await page.getByTestId('qa-dialog').getAttribute('role');await page.getByTestId('item-final').click();await sleep(page);row.afterCommand={menuOpen:await page.getByTestId('qa-menu').isVisible(),dialogVisible:await page.getByTestId('qa-dialog').isVisible(),events:await page.evaluate(()=>window.qaEvents)};
     await page.getByTestId('opener').click();await sleep(page);
    }
    if(scenario==='hidden-standard'){await page.getByTestId('item-1').click();row.hiddenAction=await page.evaluate(()=>window.qaEvents);await sleep(page);await page.getByTestId('opener').click();await sleep(page);}
    row.screenshot=`artifacts/${engine}-followup-${scenario}.png`;await page.screenshot({path:root+row.screenshot});
   }catch(e){row.error=String(e)}finally{output.rows.push(row);await context.close();await writeFile(root+'artifacts/followups.json',JSON.stringify(output,null,2));}
  }
 }finally{await browser.close()}
}
console.log(JSON.stringify(output.rows.map(x=>({engine:x.engine,scenario:x.scenario,error:x.error,first:x.first,boundary:x.boundary,tabExit:x.tabExit,afterCommand:x.afterCommand,geometry:x.scenario==='unbroken'?x.geometry:undefined}))));
