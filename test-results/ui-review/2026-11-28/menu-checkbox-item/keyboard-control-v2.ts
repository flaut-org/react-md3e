import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const records:any[]=[];const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-checkbox-item/followup.html?mode=compact';
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-checkbox-item'}}:{});const context=await browser.newContext({viewport:{width:1000,height:900}});const page=await context.newPage();const r:any={engine,paths:[]};records.push(r);const f=()=>page.evaluate(()=>({id:document.activeElement?.id,role:document.activeElement?.getAttribute('role')}));
 try{
 for(const exit of ['Tab','Shift+Tab']){await page.goto(url);await page.locator('[data-harness-version="menu-checkbox-v2"]').waitFor();await page.locator('#opener').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(600);await page.keyboard.press('z');const typeahead:any=[{wait:0,focus:await f()}];for(const wait of [16,100,400]){await page.waitForTimeout(wait);typeahead.push({wait,focus:await f()});}await page.keyboard.press(exit);await page.waitForTimeout(550);r.paths.push({exit,typeahead,after:{focus:await f(),menu:await page.locator('#audit-menu').isVisible()}});}
 await page.goto(url);await page.locator('#opener').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(550);await page.keyboard.press('z');await page.waitForTimeout(120);await page.keyboard.press('Space');r.typeaheadActivation=await page.evaluate(()=>({focus:document.activeElement?.id,last:document.querySelector('#last').getAttribute('aria-checked'),events:window.qaEvents}));
 const ax=await new AxeBuilder({page}).analyze();r.unfilteredAxe=ax.violations.map(x=>({id:x.id,impact:x.impact,targets:x.nodes.map(n=>n.target)}));await writeFile(new URL(`artifacts/${engine}-wholepage-axe.json`,root),JSON.stringify(ax,null,2));
 }finally{await browser.close();await writeFile(new URL('keyboard-control-v2-results.json',root),JSON.stringify(records,null,2));}
}
console.log(JSON.stringify(records,null,2));
