import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const out=fileURLToPath(new URL('./',import.meta.url));
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-field/harness-v2.html';
const result={startedAt:new Date().toISOString(),inventory:'v1 + amendments.md DF-13/14'};
const b=await chromium.launch({headless:true});
try{
const p=await b.newPage({viewport:{width:320,height:568}});
await p.goto(base+'?case=narrow&dir=rtl&scale=2',{waitUntil:'networkidle'});await p.locator('[data-harness-version="date-field-harness-v2"]').waitFor();await p.waitForTimeout(650);
result.DF13=await p.locator('#narrow').evaluate(n=>{const c=n.closest('[data-md3-field-container]'),l=c.querySelector('label'),a=c.querySelector('[data-md3-field-leading]'),r=l.getBoundingClientRect(),s=a.getBoundingClientRect();return{focused:n===document.activeElement,inputValue:n.value,label:{x:r.x,y:r.y,width:r.width,height:r.height},leading:{x:s.x,y:s.y,width:s.width,height:s.height},intersectionWidth:Math.max(0,Math.min(r.right,s.right)-Math.max(r.x,s.x)),intersectionHeight:Math.max(0,Math.min(r.bottom,s.bottom)-Math.max(r.y,s.y)),labelText:l.textContent,leadingText:a.textContent};});
await p.screenshot({path:`${out}/amended-DF13-resting-overlap.png`,animations:'allow'});
await p.setViewportSize({width:1000,height:760});await p.goto(base,{waitUntil:'networkidle'});await p.locator('#hidden-date').scrollIntoViewIfNeeded();
result.DF14=await p.evaluate(()=>Object.fromEntries(['hidden-date','hidden-native'].map(id=>{const n=document.getElementById(id),r=n.getBoundingClientRect();return[id,{hidden:n.hidden,display:getComputedStyle(n).display,width:r.width,height:r.height}];})));
await p.locator('#hidden-date').click();result.DF14.focusAfterClick=await p.evaluate(()=>document.activeElement.id);await p.locator('#hidden-date').locator('..').screenshot({path:`${out}/amended-DF14-hidden-input-visible.png`,animations:'allow'});
await p.locator('#bounded').fill('02/31/2024');await p.waitForTimeout(650);await p.locator('#bounded').locator('..').locator('..').screenshot({path:`${out}/amended-DF08-focused-invalid.png`,animations:'allow'});await p.locator('#before').click();await p.mouse.move(0,0);await p.waitForTimeout(650);await p.locator('#bounded').locator('..').locator('..').screenshot({path:`${out}/amended-DF08-blurred-invalid.png`,animations:'allow'});
result.finishedAt=new Date().toISOString();await writeFile(`${out}/amendment-verification.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}finally{await b.close();}
