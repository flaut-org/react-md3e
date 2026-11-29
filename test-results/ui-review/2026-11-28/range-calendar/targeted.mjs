import { chromium } from '@playwright/test';
import {writeFile}from'node:fs/promises';
import {recordMotion}from'../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints}from'../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=new URL('.',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/range-calendar/harness.html';
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1280,height:950},locale:'en-US',timezoneId:'UTC'});page.setDefaultTimeout(7000);
const results={time:new Date().toISOString(),cases:[]};
const state=()=>page.evaluate(()=>({events:window.qa.events,current:[...document.querySelectorAll('[data-calendar-current]')].map(x=>x.getBoundingClientRect().toJSON()),previous:[...document.querySelectorAll('[data-calendar-previous]')].map(x=>({display:getComputedStyle(x).display,rect:x.getBoundingClientRect().toJSON()})),headings:[...document.querySelectorAll('[data-calendar-heading]')].map(x=>x.textContent)}));
const adapter={outputDir:dir,outputPath:n=>`${dir}${n}`,attach:async()=>{}};
async function load(c={}){await page.goto(`${base}?config=${encodeURIComponent(JSON.stringify(c))}`);await page.locator('[data-harness-version="range-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);}
for(const name of ['reduced-first-control1','normal-first-control','reduced-first-control2']){
 await page.emulateMedia({reducedMotion:name.startsWith('reduced')?'reduce':'no-preference'});await load();await page.getByRole('button',{name:'Next month',exact:true}).click();await page.waitForTimeout(700);
 if(name.startsWith('normal')){await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(100);}
 const before=await state();const box=before.current[0];const p='#range > [data-md3-calendar]:nth-child(1)';
 const recorder=await recordMotion(page,{incoming:`${p} [data-calendar-current]`,outgoing:`${p} [data-calendar-previous]`,root:'#range'},120);
 await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForTimeout(65);await page.screenshot({path:`${dir}${name}-65ms.png`,fullPage:true,animations:'allow'});await page.waitForTimeout(550);
 const recording=await recorder.stop(adapter,name);const rules=['x','y','width','height'].map(metric=>({id:`settled-${metric}`,kind:'range',target:'incoming',metric,min:box[metric],max:box[metric]}));
 const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});
 const after=await state();results.cases.push({name,before,after,rules,analysis,visiblePreviousSamples:recording.frames.filter(f=>f.elements.outgoing?.rendered).length,maxExcursion:Math.max(0,...recording.frames.filter(f=>f.elements.incoming).map(f=>Math.abs(f.elements.incoming.x-box.x)))});
}
await load({reference:'2024-09-01',locale:'de-DE',calendars:2,parentWidth:360});await page.evaluate(()=>document.documentElement.style.fontSize='32px');await page.waitForTimeout(200);
results.cases.push({name:'text200-corrected',geometry:await page.locator('#range').evaluate(r=>({root:r.getBoundingClientRect().toJSON(),days:[...r.querySelectorAll('[data-calendar-current] button[data-date]')].slice(0,4).map(b=>({font:getComputedStyle(b).fontSize,rect:b.getBoundingClientRect().toJSON(),scrollWidth:b.scrollWidth,clientWidth:b.clientWidth})),headings:[...r.querySelectorAll('[data-calendar-heading]')].map(b=>({text:b.textContent,font:getComputedStyle(b).fontSize,rect:b.getBoundingClientRect().toJSON(),scrollWidth:b.scrollWidth,clientWidth:b.clientWidth}))}))});
await page.screenshot({path:`${dir}text200-corrected.png`,fullPage:true});await page.locator('[data-calendar-current] button[data-date="2024-09-10"]').click();await page.locator('[data-calendar-current] button[data-date="2024-09-20"]').click();results.cases.at(-1).after=await state();
// Scrollability control for the nested popup's tall wrapped range.
await page.evaluate(()=>document.documentElement.style.fontSize='16px');await page.goto(`${base}?config=${encodeURIComponent(JSON.stringify({overlay:true,nested:true,value:['2024-02-10','2024-03-04']}))}`);await page.waitForFunction(()=>window.qa?.version==='range-v1');await page.getByRole('button',{name:'Open calendar dialog',exact:true}).click();await page.getByRole('button',{name:'Open nested calendar',exact:true}).click();await page.locator('#range').waitFor();
const last=page.locator('[data-calendar-current] button[data-date="2024-03-31"]');const ancestors=await last.evaluate(b=>{const rows=[];for(let x=b;x;x=x.parentElement){const s=getComputedStyle(x);if(/auto|scroll|hidden|clip/.test(s.overflowY))rows.push({tag:x.tagName,role:x.getAttribute('role'),id:x.id,overflowY:s.overflowY,scrollHeight:x.scrollHeight,clientHeight:x.clientHeight,rect:x.getBoundingClientRect().toJSON()});}return rows;});await last.scrollIntoViewIfNeeded();const hit=await last.evaluate(b=>{const r=b.getBoundingClientRect();return{rect:r.toJSON(),hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===b};});await last.click();await page.screenshot({path:`${dir}nested-scroll-last.png`,fullPage:true});results.cases.push({name:'nested-tall-scroll',ancestors,hit,after:await state()});
await browser.close();await writeFile(`${dir}targeted-results.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results.cases.map(c=>({name:c.name,adequate:c.analysis?.samplingAdequate,violations:c.analysis?.violations.length,maxExcursion:c.maxExcursion,hit:c.hit}))));
