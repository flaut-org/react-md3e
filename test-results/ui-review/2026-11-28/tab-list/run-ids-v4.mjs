import {chromium,firefox,webkit} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
const out=path.dirname(new URL(import.meta.url).pathname),results=[];
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab-list'}}:{});
  try{
    const context=await browser.newContext({viewport:{width:850,height:650}});const page=await context.newPage();
    for(const custom of ['none','tab','panel','both']){
      await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-list/controls-v3.html?custom=${custom}`);
      await page.locator('[data-harness-version="tab-list-controls-v3"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);
      const state=await page.locator('#qa-list').evaluate(row=>({tabs:[...row.querySelectorAll('[role="tab"]')].map(t=>({id:t.id,controls:t.getAttribute('aria-controls'),exists:!!document.getElementById(t.getAttribute('aria-controls'))})),panels:[...document.querySelectorAll('[role="tabpanel"]')].map(t=>({id:t.id,labelledby:t.getAttribute('aria-labelledby'),exists:!!document.getElementById(t.getAttribute('aria-labelledby'))}))}));
      const axe=await new AxeBuilder({page}).include('#qa-list').analyze();
      results.push({engine,custom,state,axe:axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))});
      if(custom==='none')await page.screenshot({path:path.join(out,'images',`${engine}-omitted-id-v3.png`)});
    }
  }finally{await browser.close();await writeFile(path.join(out,'raw/ids-v4-results.json'),JSON.stringify(results,null,2));}
}
console.log(JSON.stringify(results,null,2));
