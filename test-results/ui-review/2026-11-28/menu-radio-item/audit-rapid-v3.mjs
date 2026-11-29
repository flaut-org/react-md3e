import { chromium, firefox, webkit } from 'playwright';
import { expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir=new URL('.',import.meta.url);const output={startedAt:new Date().toISOString(),runs:[]};
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
  const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-radio-item'}}:{})});const run={browser:name,version:browser.version(),cycles:[]};output.runs.push(run);
  try{
    const page=await browser.newPage({viewport:{width:1000,height:800}});page.setDefaultTimeout(6000);await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-item/harness-v2.html?modal=0');await page.locator('[data-harness-version="MRI-v2"]').waitFor();const trigger=page.getByTestId('trigger');const menu=page.getByTestId('menu');
    const box=await trigger.boundingBox();const click=()=>page.mouse.click(box.x+box.width/2,box.y+box.height/2);
    for(let i=0;i<2;i++){
      await click();await expect(trigger).toHaveAttribute('aria-expanded','true');await expect.poll(()=>menu.evaluate(n=>n.getAnimations().some(a=>a.playState==='running')),{intervals:[10]}).toBe(true);
      const entering=await menu.evaluate(n=>({animations:n.getAnimations().filter(a=>a.playState==='running').length,attrs:[...n.attributes].map(a=>[a.name,a.value])}));
      await click();await expect(trigger).toHaveAttribute('aria-expanded','false');const exiting=await menu.evaluate(n=>({animations:n.getAnimations().filter(a=>a.playState==='running').length,rendered:n.getClientRects().length>0}));
      await page.waitForTimeout(25);await click();await expect(trigger).toHaveAttribute('aria-expanded','true');await page.waitForTimeout(500);await page.getByTestId(i===0?'b':'a').click();await menu.waitFor({state:'hidden'});run.cycles.push({entering,exiting,hiddenAfterSelection:true});
    }
    run.log=await page.evaluate(()=>window.qaEvents);run.status=run.cycles.length===2&&run.log.filter(e=>e.type==='change').length===2?'PASS':'FAIL';
  }catch(e){run.status='UNVERIFIED';run.error={message:e.message,stack:e.stack};}finally{await browser.close();}
}
output.completedAt=new Date().toISOString();await writeFile(new URL('rapid-results-v3.json',dir),JSON.stringify(output,null,2));console.log(JSON.stringify(output.runs.map(r=>({browser:r.browser,status:r.status,error:r.error?.message}))));
