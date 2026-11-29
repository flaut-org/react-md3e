import {chromium,firefox,webkit} from 'playwright';
import {writeFile} from 'node:fs/promises';
const base=new URL('./',import.meta.url).pathname;
const out=[];
for(const [engine,browserType]of Object.entries({chromium,firefox,webkit})){
  const browser=await browserType.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-fab-menu'}}:{});
  const context=await browser.newContext({viewport:{width:1000,height:700}});const page=await context.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu/portal-control.html');
  await page.locator('[data-harness-version="fab-menu-portal-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
  const results=[];
  for(const host of ['early','late','late']){
    const toggle=page.getByRole('button',{name:host==='early'?'Early host actions':'Late host actions',exact:true});
    await toggle.click();await page.waitForTimeout(900);
    const actual=await page.evaluate(host=>{
      const target=document.getElementById(`${host}-host`);const popup=document.querySelector(`[data-testid="${host}-popup"]`);
      const row=popup.querySelector('[role="menuitem"]');
      return{marker:document.querySelector('[data-harness-version]').getAttribute('data-harness-version'),targetExists:Boolean(target),targetContainsPopup:target.contains(popup),targetTheme:target.closest('[data-md3-theme]').getAttribute('data-color-scheme'),popupTheme:popup.closest('[data-md3-theme]').getAttribute('data-color-scheme'),portalParents:[...function*(el){while(el){yield{tag:el.tagName,id:el.id,theme:el.getAttribute('data-color-scheme')};el=el.parentElement;}}(popup)],color:getComputedStyle(row).color,background:getComputedStyle(row).backgroundColor};
    },host);
    await page.screenshot({path:`${base}portal-${engine}-${host}-${results.length}.png`});
    results.push({host,...actual});
    await page.keyboard.press('Escape');await page.waitForTimeout(850);
  }
  out.push({engine,version:browser.version(),results});await context.close();await browser.close();
}
await writeFile(`${base}portal-proof.json`,JSON.stringify(out,null,2));
console.log(out.map(x=>({engine:x.engine,results:x.results.map(r=>({host:r.host,targetExists:r.targetExists,contains:r.targetContainsPopup,target:r.targetTheme,popup:r.popupTheme,color:r.color,background:r.background}))})));
