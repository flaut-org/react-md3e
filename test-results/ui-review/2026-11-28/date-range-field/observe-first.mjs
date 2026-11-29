import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/date-range-field';
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1200,height:900}});
const messages=[];page.on('pageerror',e=>messages.push(e.message));page.on('console',m=>{if(m.type()==='error'){messages.push(m.text());}});
try{
const firstUiCheckAt=new Date().toISOString();
await writeFile(`${dir}/first-ui-check.json`,JSON.stringify({firstUiCheckAt,url:'http://127.0.0.1:6106/iframe.html?id=components-daterangefield--single-input',browser:browser.version()},null,2),{flag:'wx'});
await page.goto('http://127.0.0.1:6106/iframe.html?id=components-daterangefield--single-input',{waitUntil:'domcontentloaded'});
await page.locator('[data-md3-date-entry]').waitFor();await page.evaluate(()=>document.fonts.ready);
await page.screenshot({path:`${dir}/storybook-single.png`});
console.log('STORY',await page.locator('[data-md3-date-entry]').evaluate(e=>e.outerHTML));
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-range-field/harness-v1.html?mode=core');
await page.locator('[data-harness-version="drf-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
if(await page.locator('vite-error-overlay').count()){throw new Error('Vite overlay invalidates fixture');}
await page.screenshot({path:`${dir}/harness-core-initial.png`,fullPage:true});
console.log('HARNESS',JSON.stringify(await page.evaluate(()=>({version:window.qa.version,width:innerWidth,clientWidth:document.documentElement.clientWidth,refs:qa.refs,fields:[...document.querySelectorAll('input')].map(e=>({id:e.id,name:e.name,type:e.type,value:e.value,placeholder:e.placeholder,ariaInvalid:e.getAttribute('aria-invalid'),disabled:e.disabled}))})),null,2));
console.log({messages});
}finally{await browser.close();}
