import { chromium, firefox, webkit } from 'playwright';
import { readFile, writeFile, stat, mkdir } from 'node:fs/promises';
import path from 'node:path';

const directory=path.resolve('test-results/ui-review/2026-11-28/extended-fab');
const inventoryStat=await stat(path.join(directory,'native-contract-inventory.md'));
const result={startedAt:new Date().toISOString(),inventorySavedAt:inventoryStat.birthtime.toISOString(),runs:[]};
await mkdir('/private/tmp/react-md3e-qa-firefox-extended-fab',{recursive:true});
for(const [engine,type] of Object.entries({chromium,firefox,webkit})) {
  const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-extended-fab'}}:{});
  const page=await browser.newPage({viewport:{width:1280,height:780}});
  const run={engine,version:browser.version(),firstComponentNavigationAt:new Date().toISOString(),console:[]};
  page.on('pageerror',(e)=>run.console.push(String(e)));
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/native-contract-v1.html',{waitUntil:'networkidle'});
  await page.locator('[data-harness-version="native-contract-1"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const measure=()=>page.locator('fieldset button,fieldset a').evaluateAll((nodes)=>nodes.map((node)=>({id:node.id,tag:node.tagName,hidden:node.hidden,attribute:node.getAttribute('hidden'),display:getComputedStyle(node).display,visibility:getComputedStyle(node).visibility,clientRects:node.getClientRects().length,rect:node.getBoundingClientRect().toJSON(),name:node.getAttribute('aria-label'),tabIndex:node.tabIndex})));
  run.hiddenTrue=await measure();
  run.ariaSnapshot=await page.locator('body').ariaSnapshot();
  await page.screenshot({path:path.join(directory,`${engine}-native-hidden-true.png`)});
  await page.locator('#start').click();
  const tab=[];
  for(let i=0;i<10;i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(80);
    const id=await page.evaluate(()=>document.activeElement?.id);
    tab.push(id);
    if(id==='library-hidden-button'||id==='library-hidden-link') {
      await page.keyboard.press('Enter');
    }
  }
  run.tabOrder=tab;
  run.pointerAttempts=[];
  for(const id of ['bare-hidden-button','bare-hidden-link','library-hidden-button','library-hidden-link']) {
    const box=await page.locator('#'+id).boundingBox();
    if(box&&box.width>0&&box.height>0) {
      const hit=await page.evaluate(({x,y})=>document.elementFromPoint(x,y)?.closest('button,a')?.id,{x:box.x+box.width/2,y:box.y+box.height/2});
      await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
      run.pointerAttempts.push({id,box,hit,realClick:true});
    } else {run.pointerAttempts.push({id,box,realClick:false,reason:'No rendered pointer target'});}
  }
  run.hiddenTrueEvents=await page.locator('#events').innerText();
  await page.locator('#toggle-hidden').click();
  run.hiddenFalse=await measure();
  await page.locator('#bare-hidden-button').click();
  await page.locator('#library-hidden-button').click();
  await page.locator('#bare-hidden-link').click();
  await page.locator('#library-hidden-link').click();
  run.hiddenFalseEvents=await page.locator('#events').innerText();
  await page.screenshot({path:path.join(directory,`${engine}-native-hidden-false.png`)});
  result.runs.push(run);
  await browser.close();
  await writeFile(path.join(directory,'native-contract-observations.json'),JSON.stringify(result,null,2));
}
result.finishedAt=new Date().toISOString();
await writeFile(path.join(directory,'native-contract-observations.json'),JSON.stringify(result,null,2));
console.log(result.runs.map(run=>({engine:run.engine,hiddenTrue:run.hiddenTrue.filter(n=>n.hidden),tab:run.tabOrder,events:run.hiddenTrueEvents})));
