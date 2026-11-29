import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile } from 'node:fs/promises';
const dir=new URL('../',import.meta.url).pathname;
const rows=[];
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-chip'}}:{});
  const context=await browser.newContext({viewport:{width:1280,height:900}}); const page=await context.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip/harness-v1.html');await page.locator('[data-harness-version]').waitFor();
  const control=page.locator('#selectable-input button');const states=[await control.getAttribute('aria-pressed')];
  await control.press('Space');states.push(await control.getAttribute('aria-pressed'));
  await control.press('Enter');states.push(await control.getAttribute('aria-pressed'));
  await page.locator('#rtl-filter button').focus(); await page.keyboard.press('Tab'); const hiddenTabFocus=await page.evaluate(()=>({owner:document.activeElement.closest('[data-md3-chip]')?.id,tag:document.activeElement.tagName,text:document.activeElement.textContent})); const normalScope=new AxeBuilder({page}).exclude('#span-slot').exclude('#function-slot').exclude('#function-disabled');
  const axe=await normalScope.analyze();
  rows.push({engine,states,hiddenTabFocus,ax:await page.locator('#selectable-input').ariaSnapshot(),defaultScopeAxeViolations:axe.violations});
  await browser.close();
}
await writeFile(dir+'raw/final-support-v2-results.json',JSON.stringify(rows,null,2));console.log(JSON.stringify(rows));
