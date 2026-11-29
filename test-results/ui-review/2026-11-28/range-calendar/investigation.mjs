import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile,mkdir } from 'node:fs/promises';
const dir=new URL('.',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/range-calendar/harness.html';
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:1280,height:950},locale:'en-US',timezoneId:'UTC'});
let page=await context.newPage();page.setDefaultTimeout(7000);
const results={time:new Date().toISOString(),cases:[],messages:[]};
page.on('console',m=>{if(['error','warning'].includes(m.type()))results.messages.push({type:m.type(),text:m.text()});});
page.on('pageerror',e=>results.messages.push({type:'pageerror',text:e.message}));
const put=()=>writeFile(`${dir}investigation-results.json`,JSON.stringify(results,null,2));
const state=()=>page.evaluate(()=>({events:window.qa?.events,headings:[...document.querySelectorAll('[data-calendar-heading]')].map(x=>x.textContent),position:document.querySelector('#range')?.dataset.rangePosition,active:document.activeElement?.getAttribute('data-date')||document.activeElement?.id||document.activeElement?.getAttribute('aria-label'),tabs:[...document.querySelectorAll('[data-calendar-current] button[data-date][tabindex="0"]')].map(x=>x.dataset.date),previous:[...document.querySelectorAll('[data-calendar-previous]')].map(x=>({inert:x.inert,display:getComputedStyle(x).display,text:x.textContent})),current:document.querySelectorAll('[data-calendar-current]').length,viewport:{innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth},fatal:document.querySelector('#fatal')?.textContent}));
async function load(c={}){await page.goto(`${base}?config=${encodeURIComponent(JSON.stringify(c))}`);await page.waitForFunction(()=>window.qa?.version==='range-v1');await page.evaluate(()=>document.fonts.ready);}
const day=d=>page.locator(`[data-calendar-current] button[data-date="${d}"]`);
async function run(name,c,fn){const row={name,config:c};try{await load(c);row.result=await fn();}catch(e){row.error=e.message;}row.final=await state().catch(e=>({error:e.message}));results.cases.push(row);await put();console.log(JSON.stringify({name,error:row.error,checks:row.result?.checks}));}
await run('nested-dialog-popover-corrected',{overlay:true,nested:true,value:['2024-02-10','2024-03-04'],scheme:'dark'},async()=>{
 await page.getByRole('button',{name:'Open calendar dialog',exact:true}).click();await page.getByRole('button',{name:'Open nested calendar',exact:true}).click();await page.locator('#range').waitFor();
 await day('2024-02-12').click();await day('2024-03-05').click();const selected=await state();
 await day('2024-02-29').focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(450);const focus=await state();
 await page.screenshot({path:`${dir}nested-dark.png`,fullPage:true});
 const hit=await day('2024-03-01').evaluate(b=>{const r=b.getBoundingClientRect();return{hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===b,color:getComputedStyle(b).color};});
 await page.keyboard.press('Escape');await page.waitForTimeout(400);const firstEscape={dialogs:await page.getByRole('dialog').count(),state:await state()};
 await page.keyboard.press('Escape');await page.waitForTimeout(400);const secondEscape={dialogs:await page.getByRole('dialog').count(),state:await state()};
 return{selected,focus,hit,firstEscape,secondEscape,checks:{twoChanges:selected.events.filter(e=>e.type==='change').length===2,notDismissed:!selected.events.some(e=>/Close/.test(e.type)),hit:hit.hit}};
});
await run('native-tab-cycle',{},async()=>{await page.locator('#before').focus();const sequence=[];for(let i=0;i<5;i++){await page.keyboard.press('Tab');sequence.push(await state());}return{sequence,checks:{hasDay:sequence.some(s=>s.active==='2024-02-01'),exits:sequence.some(s=>s.active==='after-button')}};});
await run('reversed-external',{value:['2024-02-20','2024-02-10']},async()=>{await page.locator('#fatal').waitFor();return{rejection:await page.locator('#fatal').textContent()};});
await run('controlled-external',{mode:'echo',value:['2024-02-10','2024-03-04']},async()=>{await page.evaluate(()=>window.qa.setValue(['2024-08-10','2024-09-04']));await page.waitForTimeout(450);return{state:await state(),checks:{anchor:await page.locator('[data-calendar-heading]').first().textContent()==='August 2024'}};});
await run('readonly-hover',{readOnly:true,value:['2024-02-10','2024-03-04']},async()=>{await day('2024-02-15').hover();return{previews:await page.locator('[data-calendar-current] [data-preview="true"]').count()};});
await run('forced-preview',{calendars:1,value:['2024-02-10',null],position:'end'},async()=>{await page.emulateMedia({forcedColors:'active'});await day('2024-02-24').hover();await page.screenshot({path:`${dir}forced-preview.png`,fullPage:true});await page.emulateMedia({forcedColors:'none'});return state();});
await run('viewport320',{calendars:2,value:['2024-02-10','2024-03-04']},async()=>{await page.setViewportSize({width:320,height:900});await day('2024-02-20').click();await page.screenshot({path:`${dir}viewport320.png`,fullPage:true});const s=await state();await page.setViewportSize({width:1280,height:950});return s;});
await run('today-unhighlighted',{noToday:true},async()=>({aria:await day('2024-02-29').getAttribute('aria-current'),styles:await day('2024-02-29').evaluate(b=>({class:b.className,attrs:b.outerHTML}))}));
await run('reduced-toggle-stale',{reduce:false},async()=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.getByRole('button',{name:'Next month',exact:true}).click();await page.waitForTimeout(700);
 const before=await state();await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForTimeout(70);const during=await state();
 await page.screenshot({path:`${dir}reduced-toggle-70ms.png`,animations:'allow',fullPage:true});await page.waitForTimeout(450);const after=await state();return{before,during,after};
});
// Built Storybook load-timing control: repeat cold navigation with exact initial wait and paired DOM.
const stories=[];
for(let i=0;i<3;i++){
 await page.goto('http://127.0.0.1:6106/iframe.html?id=components-rangecalendar--right-to-left&viewMode=story');await page.locator('[data-md3-range-calendar]').waitFor();await page.evaluate(()=>document.fonts.ready);
 const before=await page.locator('[data-md3-range-calendar] button').evaluateAll(bs=>bs.filter(b=>b.hasAttribute('data-calendar-previous-button')||b.hasAttribute('data-calendar-next-button')).map(b=>({label:b.getAttribute('aria-label'),visibility:getComputedStyle(b).visibility,opacity:getComputedStyle(b).opacity,rect:b.getBoundingClientRect().toJSON()})));
 await page.screenshot({path:`${dir}storybook-rtl-timing-${i}.png`,fullPage:true});stories.push({iteration:i,before});
}
results.cases.push({name:'storybook-rtl-cold-controls',result:stories});
await context.close();
const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC'});page=await touch.newPage();page.setDefaultTimeout(7000);
await run('touch-viewport-proof',{calendars:1},async()=>{await day('2024-02-10').tap();await day('2024-02-20').tap();return{state:await state(),meta:await page.locator('meta[name="viewport"]').getAttribute('content')};});
await touch.close();await browser.close();await put();
