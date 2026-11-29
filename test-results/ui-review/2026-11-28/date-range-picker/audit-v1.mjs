import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
const dir='test-results/ui-review/2026-11-28/date-range-picker';
const url='http://127.0.0.1:6206/'+dir+'/harness.html';
const results=[];
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000}});
let page=await context.newPage();
let errors=[];
const watch=(p)=>{p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});};
watch(page);
async function load(q=''){
  await page.goto(url+'?'+q,{waitUntil:'networkidle'});
  await page.waitForTimeout(120);
  if(await page.locator('[data-harness-version]').getAttribute('data-harness-version')!=='drp-v1'||await page.locator('vite-error-overlay').count())throw Error('Invalid harness precondition');
}
const opener=()=>page.getByRole('button',{name:/Choose date range/});
const dialog=()=>page.getByRole('dialog').last();
const day=(n,month='February')=>dialog().getByRole('button',{name:new RegExp(`^[A-Za-z]+, ${month} ${n}, 2024$`)});
async function open(){await opener().click();await dialog().waitFor();await page.waitForTimeout(500);}
async function snap(name){await page.screenshot({path:`${dir}/${name}.png`});}
async function state(){return await page.evaluate(()=>({events:window.qa.events,form:window.qa.formData(),consumer:window.qa.getValue(),open:window.qa.getOpen(),inputs:[...document.querySelectorAll('input')].map(e=>({label:e.getAttribute('aria-label'),type:e.type,name:e.name,value:e.value,defaultValue:e.defaultValue,disabled:e.matches(':disabled'),valid:e.validity.valid,validationMessage:e.validationMessage,tabIndex:e.tabIndex})),active:document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent,dialogs:[...document.querySelectorAll('[role="dialog"]')].map(e=>({label:e.getAttribute('aria-label'),text:e.innerText.slice(0,250)}))}));}
async function run(name,fn){errors=[];try{const data=await fn();results.push({name,completed:true,data,errors});}catch(e){results.push({name,completed:false,error:String(e),state:await state().catch(()=>null),errors});await snap(`${name}-failed`).catch(()=>{});}await fs.writeFile(`${dir}/audit-v1-results.json`,JSON.stringify(results,null,2));}
await run('modal-cancel-accept',async()=>{
 await load(); await open();const before=await state();
 await day(17).click();await day(20).click();const draft=await state();
 await dialog().getByRole('button',{name:'Cancel',exact:true}).click();await page.waitForTimeout(300);const cancelled=await state();
 await open();await day(18).click();await day(21).click();await dialog().getByRole('button',{name:'OK',exact:true}).click();await page.waitForTimeout(300);const accepted=await state();
 await snap('accepted-range');return{before,draft,cancelled,accepted};
});
await run('modal-escape-clickaway',async()=>{
 await load();await open();await day(17).click();await page.keyboard.press('Escape');await page.waitForTimeout(300);const escape=await state();
 await open();await day(18).click();await page.mouse.click(20,500);await page.waitForTimeout(300);return{escape,clickaway:await state()};
});
await run('docked-ordering-equal',async()=>{
 await load('variant=docked&empty');await open();await day(20).click();await day(17).click();const earlierEnd=await state();await day(17).click();await page.waitForTimeout(300);const equal=await state();
 await snap('docked-equal');return{earlierEnd,equal};
});
await run('invalid-mode-roundtrip',async()=>{
 await load('required&multi');await open();await dialog().getByRole('button',{name:'Switch to text input'}).click();await page.waitForTimeout(200);
 const boxes=dialog().getByRole('textbox');const labels=await boxes.evaluateAll(es=>es.map(e=>({label:e.labels?.[0]?.textContent,aria:e.getAttribute('aria-label'),value:e.value})));
 await boxes.nth(0).fill('02/25/2024');await boxes.nth(1).fill('02/20/2024');const reversed={...await state(),okDisabled:await dialog().getByRole('button',{name:'OK',exact:true}).isDisabled()};
 await boxes.nth(1).fill('02/__/2024');const incomplete={...await state(),okDisabled:await dialog().getByRole('button',{name:'OK',exact:true}).isDisabled()};
 await dialog().getByRole('button',{name:'Switch to calendar'}).click();await page.waitForTimeout(150);const calendar=await state();
 await dialog().getByRole('button',{name:'Switch to text input'}).click();await page.waitForTimeout(150);const restored=await state();await snap('incomplete-multi-input');
 await boxes.nth(1).fill('02/26/2024');await dialog().getByRole('button',{name:'OK',exact:true}).click();await page.waitForTimeout(200);return{labels,reversed,incomplete,calendar,restored,accepted:await state()};
});
await run('interior-bounds',async()=>{
 await load('interior&bounds&empty');await open();const minDisabled=await day(4).isDisabled();const interiorDisabled=await day(12).isDisabled();await day(10).click();await day(15).click();const interiorOK=await dialog().getByRole('button',{name:'OK',exact:true}).isEnabled();await dialog().getByRole('button',{name:'OK',exact:true}).click();return{minDisabled,interiorDisabled,interiorOK,state:await state()};
});
await run('controlled-echo-external',async()=>{
 await load('controlled');await open();await day(17).click();await day(20).click();const echoed=await state();await dialog().getByRole('button',{name:'Cancel',exact:true}).click();await page.waitForTimeout(200);const cancelled=await state();
 await open();await day(17).click();await page.evaluate(()=>window.qa.setValue(['2024-03-05','2024-03-10']));await page.waitForTimeout(150);const external=await state();await page.keyboard.press('Escape');await page.waitForTimeout(200);return{echoed,cancelled,external,cancelExternal:await state()};
});
await run('controlled-noecho-open',async()=>{
 await load('controlled&noecho&openControlled');await opener().click();await page.waitForTimeout(150);const refuses=await state();await page.evaluate(()=>window.qa.setOpen(true));await dialog().waitFor();await page.waitForTimeout(400);const directOpen=await state();await day(17).click();await day(20).click();const draft=await state();await dialog().getByRole('button',{name:'OK',exact:true}).click();await page.waitForTimeout(150);const ignoredClose=await state();await page.evaluate(()=>window.qa.setOpen(false));await page.waitForTimeout(300);return{refuses,directOpen,draft,ignoredClose,directClose:await state()};
});
await run('native-reset',async()=>{
 await load();const field=page.getByRole('textbox',{name:'Travel dates',exact:true});await field.fill('03/05/2024 – 03/10/2024');await page.getByRole('textbox',{name:'Bare start',exact:true}).fill('2024-03-05');const edited=await state();await page.locator('#reset').click();await page.waitForTimeout(200);const ordinary=await state();
 await field.fill('04/05/2024 – 04/10/2024');await page.getByRole('textbox',{name:'Bare start',exact:true}).fill('2024-04-05');await page.locator('#cancel-reset').check();const beforeCancelled=await state();await page.locator('#reset').click();await page.waitForTimeout(200);await snap('cancelled-reset');return{edited,ordinary,beforeCancelled,afterCancelled:await state()};
});
await run('required-validity',async()=>{
 await load('empty&required');await page.locator('#submit').click();const invalid=await state();await page.getByRole('textbox',{name:'Travel dates',exact:true}).fill('02/10/2024 – 02/15/2024');await page.locator('#submit').click();return{invalid,valid:await state()};
});
await run('disabled-fieldset-readonly',async()=>{
 await load('fieldset');const disabled=await state();const iconDisabled=await opener().isDisabled();await page.getByRole('textbox',{name:'Legend input'}).fill('legend-edited');const legend=await state();
 await load('disabled');const explicitDisabled=await state();const explicitIconDisabled=await opener().isDisabled();
 await load('readonly');await open();const start=await state();await day(17).click();await dialog().getByRole('button',{name:'Next months'}).click();await page.waitForTimeout(400);return{disabled,iconDisabled,legend,explicitDisabled,explicitIconDisabled,readonlyStart:start,readonlyAfter:await state()};
});
await run('keyboard-first',async()=>{
 await load('empty');await page.getByRole('textbox',{name:'Travel dates',exact:true}).focus();await page.keyboard.press('Alt+ArrowDown');await dialog().waitFor();await page.waitForTimeout(400);const initial=await state();const tabStops=await dialog().getByRole('button').evaluateAll(es=>es.filter(e=>e.tabIndex===0).map(e=>({text:e.textContent,label:e.getAttribute('aria-label')})));
 const beforeKey=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));await page.keyboard.press('ArrowRight');const afterArrow=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));await page.keyboard.press('PageDown');const afterPage=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));await page.keyboard.press('Home');const afterHome=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));await page.keyboard.press('End');const afterEnd=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));
 await page.keyboard.press('Shift+Tab');const previous=await state();await page.keyboard.press('Tab');await page.keyboard.press('Tab');const next=await state();await page.keyboard.press('Escape');await page.waitForTimeout(200);return{initial,tabStops,beforeKey,afterArrow,afterPage,afterHome,afterEnd,previous,next,closed:await state()};
});
await run('pointer-first-focus',async()=>{
 await load('empty&variant=docked');await open();const initial=await state();const tabStops=await dialog().getByRole('button').evaluateAll(es=>es.filter(e=>e.tabIndex===0).map(e=>({text:e.textContent,label:e.getAttribute('aria-label')})));await page.keyboard.press('Shift+Tab');const previous=await state();await page.keyboard.press('Tab');await page.keyboard.press('Tab');const next=await state();await page.keyboard.press('Escape');await page.waitForTimeout(200);await opener().focus();await page.keyboard.press('Space');await dialog().waitFor();const space=await state();await page.keyboard.press('Escape');await page.waitForTimeout(150);await opener().focus();await page.keyboard.press('Enter');await dialog().waitFor();return{initial,tabStops,previous,next,space,enter:await state()};
});
async function geometry(){return await dialog().evaluate(el=>{const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};const day=el.querySelector('[role="grid"] button');return{viewport:{width:innerWidth,height:innerHeight,clientWidth:document.documentElement.clientWidth},surface:rect(el),dir:getComputedStyle(el).direction,grids:[...el.querySelectorAll('[role="grid"]')].map(e=>({rect:rect(e),clientWidth:e.clientWidth,scrollWidth:e.scrollWidth,clientHeight:e.clientHeight,scrollHeight:e.scrollHeight})),firstDay:day?rect(day):null,buttons:[...el.querySelectorAll('button')].filter(e=>!e.closest('[role="grid"]')).map(e=>({label:e.getAttribute('aria-label')||e.textContent,rect:rect(e),disabled:e.disabled})),overflows:[...el.querySelectorAll('*')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)).map(e=>({class:e.className,rect:rect(e),client:e.clientHeight,scroll:e.scrollHeight})),colors:{background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}};});}
await run('responsive-boundaries',async()=>{
 const output=[];for(const [width,height]of[[390,844],[844,390],[320,480],[320,700]]){await page.setViewportSize({width,height});await load('variant=responsive');await open();const g=await geometry();await snap(`responsive-${width}x${height}`);await page.getByRole('dialog').last().getByRole('button',{name:'Cancel',exact:true}).click();output.push({width,height,geometry:g,state:await state()});}await page.setViewportSize({width:1440,height:1000});return output;
});
await run('constrained-resize',async()=>{
 await load('variant=docked&stress&calendars=3');await open();const large=await geometry();await snap('constrained-three-months');await page.setViewportSize({width:720,height:600});await page.waitForTimeout(500);const resized=await geometry();await snap('resized-720x600');await page.setViewportSize({width:1440,height:1000});await page.waitForTimeout(500);const restored=await geometry();await dialog().getByRole('button',{name:'Cancel',exact:true}).click().catch(()=>page.keyboard.press('Escape'));return{large,resized,restored};
});
await run('rtl-large-dark-brand',async()=>{
 await page.setViewportSize({width:900,height:900});await load('dir=rtl&locale=uk-UA&long&theme=dark&brand=forest&multi');await page.evaluate(()=>document.documentElement.style.fontSize='200%');await open();const g=await geometry();await snap('rtl-large-dark-brand');const axe=await new AxeBuilder({page}).analyze();const buttons=await dialog().getByRole('button').allTextContents();return{geometry:g,axe:axe.violations,buttons,state:await state()};
});
await run('nested-rapid',async()=>{
 await page.setViewportSize({width:1440,height:1000});await load('nested&variant=docked&confirm');await page.getByRole('button',{name:'Open parent dialog'}).click();await open();const both=await state();await day(17).click();await page.keyboard.press('Escape');await page.waitForTimeout(200);const innerClosed=await state();await page.getByRole('button',{name:'Travel note',exact:true}).click();await page.getByRole('textbox',{name:'Nested note'}).fill('hello');await page.keyboard.press('Escape');const noteClosed=await state();
 for(let i=0;i<3;i++){await opener().click();await page.waitForTimeout(25);await page.keyboard.press('Escape');await page.waitForTimeout(150);}return{both,innerClosed,noteClosed,rapid:await state()};
});
await run('axe-baseline',async()=>{
 await load();await open();const axe=await new AxeBuilder({page}).analyze();return{violations:axe.violations,passes:axe.passes.map(x=>x.id),geometry:await geometry(),state:await state()};
});
await run('forced-colors',async()=>{
 await load();await page.emulateMedia({forcedColors:'active'});await open();const data=await page.evaluate(()=>({match:matchMedia('(forced-colors:active)').matches,supports:CSS.supports('forced-color-adjust','auto')}));await snap('forced-colors');await page.emulateMedia({forcedColors:'none'});return{...data,geometry:await geometry()};
});
await run('late-container',async()=>{
 await load('container');await page.evaluate(()=>window.qa.setLateHost(true));await page.waitForTimeout(150);await open();const first=await dialog().evaluate(e=>({inHost:!!e.closest('#custom-container'),parent:e.parentElement?.tagName,ancestors:[...function*(n){for(;n;n=n.parentElement)yield n.id||n.tagName}(e)].slice(0,8)}));await page.keyboard.press('Escape');await page.waitForTimeout(200);await open();const second=await dialog().evaluate(e=>({inHost:!!e.closest('#custom-container')}));return{first,second};
});
await context.close();await browser.close();
for(const [engine,type]of[['firefox',firefox],['webkit',webkit]]){
 let b;try{if(engine==='firefox')await fs.mkdir('/private/tmp/react-md3e-qa-firefox-date-range-picker',{recursive:true});b=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-date-range-picker'}}:{})});const c=await b.newContext({viewport:{width:1280,height:900}});page=await c.newPage();watch(page);const version=b.version();await run(engine,async()=>{await load();await open();const initial=await geometry();await day(17).click();await day(20).click();await dialog().getByRole('button',{name:'OK',exact:true}).click();await page.waitForTimeout(300);const accepted=await state();await opener().focus();await page.keyboard.press('Enter');await dialog().waitFor();await page.waitForTimeout(300);const keyboard=await state();await snap(`${engine}-modal`);await page.keyboard.press('Escape');await page.waitForTimeout(200);return{version,initial,accepted,keyboard,closed:await state()};});await c.close();}catch(e){results.push({name:engine,error:String(e),completed:false});}finally{await b?.close();await fs.writeFile(`${dir}/audit-v1-results.json`,JSON.stringify(results,null,2));}}
const mobileBrowser=await chromium.launch({headless:true});const mobile=await mobileBrowser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});page=await mobile.newPage();watch(page);
await run('touch',async()=>{await load('variant=responsive&empty');const viewport=await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth}));await opener().tap();await dialog().waitFor();await page.waitForTimeout(400);await day(17).tap();await day(20).tap();await dialog().getByRole('button',{name:'OK',exact:true}).tap();await page.waitForTimeout(200);const accepted=await state();await opener().tap();await dialog().waitFor();await page.waitForTimeout(300);await day(18).tap();await dialog().getByRole('button',{name:'Cancel',exact:true}).tap();await page.waitForTimeout(200);await snap('touch-accepted-cancelled');return{viewport,accepted,cancelled:await state()};});
await mobile.close();await mobileBrowser.close();
await fs.writeFile(`${dir}/audit-v1-results.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify(results.map(r=>({name:r.name,completed:r.completed,error:r.error,errors:r.errors})),null,2));
