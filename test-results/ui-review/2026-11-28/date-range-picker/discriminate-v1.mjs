import { chromium, firefox, webkit } from 'playwright';
import fs from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/date-range-picker';const base=`http://127.0.0.1:6206/${dir}/harness-v5.html`;const results=[];
for(const [name,type]of[['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-date-range-picker'}}:{})});const c=await browser.newContext({viewport:{width:1280,height:900}});const page=await c.newPage();page.setDefaultTimeout(5000);
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.addInitScript(()=>{window.nativeInputs=[];for(const type of['beforeinput','input','change'])document.addEventListener(type,e=>{if(e.target instanceof HTMLInputElement)window.nativeInputs.push({type,inputType:e.inputType,data:e.data,value:e.target.value,selection:[e.target.selectionStart,e.target.selectionEnd],trusted:e.isTrusted});},true);});
 async function load(q=''){await page.goto(base+'?'+q,{waitUntil:'networkidle'});if(await page.locator('[data-harness-version]').getAttribute('data-harness-version')!=='drp-v5'||await page.locator('vite-error-overlay').count())throw Error('bad fixture');}
 async function snapshot(){return await page.evaluate(()=>({lang:document.documentElement.lang,inputs:[...document.querySelectorAll('#picker-host input')].map(e=>({value:e.value,placeholder:e.placeholder,label:e.labels?.[0]?.textContent,valid:e.validity.valid,validation:e.validationMessage,selection:[e.selectionStart,e.selectionEnd]})),events:window.qa.events.filter(e=>e.type!=='focusin'),nativeInputs:window.nativeInputs,form:window.qa.formData()}));}
 const entry=[];
 for(const mode of['fill-default','fill-format','keyboard-digits','field-fill-format','multi-fill-format']){
  await load('locale=en-US'+(mode.includes('format')?'&format':'')+(mode.startsWith('field')?'&fieldControl':'')+(mode.startsWith('multi')?'&multi':''));
  const before=await snapshot();const boxes=page.locator('#picker-host input:not([type=hidden])');
  if(mode==='keyboard-digits'){await boxes.first().focus();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.press('Backspace');await page.keyboard.type('0405202404102024',{delay:30});}
  else if(mode.startsWith('multi')){await boxes.nth(0).fill('04/05/2024');await boxes.nth(1).fill('04/10/2024');}
  else await boxes.first().fill('04/05/2024 – 04/10/2024');
  await page.locator('#after').focus();await page.waitForTimeout(200);entry.push({mode,before,after:await snapshot()});
  if(name==='firefox'&&mode==='fill-format')await page.screenshot({path:`${dir}/firefox-single-input-filled.png`});
 }
 await load('container=static');await page.locator('#picker-host [aria-haspopup="dialog"]').click();await page.locator('[data-picker-modal]').waitFor();await page.waitForTimeout(850);const staticContainer=await page.locator('[data-picker-modal]').evaluate(e=>({inStatic:!!e.closest('#static-container'),scheme:getComputedStyle(e).colorScheme,bg:getComputedStyle(e).backgroundColor}));
 await load();await page.locator('#picker-host [aria-haspopup="dialog"]').click();await page.locator('[data-picker-modal]').waitFor();await page.waitForTimeout(850);const aria=await page.locator('body').ariaSnapshot();const guards=await page.locator('[data-base-ui-focus-guard]').evaluateAll(es=>es.map(e=>({html:e.outerHTML,role:e.getAttribute('role'),ariaHidden:e.getAttribute('aria-hidden'),inert:e.inert,rect:e.getBoundingClientRect().toJSON()})));
 const focus=[];for(let i=0;i<10;i++){await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');focus.push(await page.evaluate(()=>({tag:document.activeElement?.tagName,label:document.activeElement?.getAttribute('aria-label'),guard:document.activeElement?.hasAttribute('data-base-ui-focus-guard')})));}
 results.push({name,version:browser.version(),entry,staticContainer,aria,guards,focus,errors});await fs.writeFile(`${dir}/discriminate-v1-results.json`,JSON.stringify(results,null,2));await c.close();await browser.close();
}
console.log(JSON.stringify(results.map(r=>({name:r.name,errors:r.errors,entry:r.entry.map(e=>({mode:e.mode,form:e.after.form,input:e.after.inputs})),staticContainer:r.staticContainer,guardCount:r.guards.length})),null,2));
