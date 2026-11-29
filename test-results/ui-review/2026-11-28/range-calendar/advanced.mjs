import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=new URL('.',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/range-calendar/harness.html';
const browser=await chromium.launch();
await mkdir(`${dir}videos`,{recursive:true});
const context=await browser.newContext({viewport:{width:1280,height:950},locale:'en-US',timezoneId:'UTC',recordVideo:{dir:`${dir}videos`,size:{width:1280,height:950}}});
let page=await context.newPage();page.setDefaultTimeout(7000);
const results={started:new Date().toISOString(),cases:[],messages:[],version:browser.version()};
page.on('console',m=>{if(['error','warning'].includes(m.type()))results.messages.push({type:m.type(),text:m.text()});});
page.on('pageerror',e=>results.messages.push({type:'pageerror',text:e.message}));
const put=()=>writeFile(`${dir}advanced-results.json`,JSON.stringify(results,null,2));
const state=()=>page.evaluate(()=>({events:window.qa?.events,headings:[...document.querySelectorAll('[data-calendar-heading]')].map(x=>x.textContent),position:document.querySelector('#range')?.dataset.rangePosition,dragging:document.querySelector('#range')?.dataset.dragging,active:document.activeElement?.getAttribute('data-date')||document.activeElement?.id||document.activeElement?.getAttribute('aria-label'),tabs:[...document.querySelectorAll('[data-calendar-current] button[data-date][tabindex="0"]')].map(x=>x.dataset.date),current:document.querySelectorAll('[data-calendar-current]').length,previous:[...document.querySelectorAll('[data-calendar-previous]')].map(x=>({hidden:x.getAttribute('aria-hidden'),inert:x.inert,display:getComputedStyle(x).display})),selected:[...document.querySelectorAll('[data-calendar-current] [data-in-range="true"] button')].map(b=>b.dataset.date),fatal:document.querySelector('#fatal')?.textContent}));
const day=d=>page.locator(`[data-calendar-current] button[data-date="${d}"]`);
const changes=s=>s.events?.filter(e=>e.type==='change').map(e=>e.payload)||[];
async function load(c={}){await page.goto(`${base}?config=${encodeURIComponent(JSON.stringify(c))}`);await page.waitForFunction(()=>document.querySelector('[data-harness-version="range-v1"]')||document.querySelector('#fatal'));await page.evaluate(()=>document.fonts.ready);}
async function run(name,c,fn){const row={name,config:c};try{await load(c);row.result=await fn();}catch(e){row.error={message:e.message,stack:e.stack};}row.final=await state().catch(e=>({snapshotError:e.message}));results.cases.push(row);await put();console.log(JSON.stringify({name,error:row.error?.message,result:row.result?.checks}));}
async function drag(from,to,cancel=false){const a=await day(from).boundingBox(),b=await day(to).boundingBox();await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:12});const during=await state();if(cancel)await day(to).dispatchEvent('pointercancel',{pointerId:1,pointerType:'mouse',bubbles:true});await page.mouse.up();return{during,after:await state()};}
await run('drag-commit',{value:['2024-02-10','2024-02-20']},async()=>{const r=await drag('2024-02-10','2024-02-12');return{...r,checks:{noEarly:changes(r.during).length===0,commitOnce:changes(r.after).length===1,value:changes(r.after).at(-1)?.value}};});
await run('drag-cancel',{value:['2024-02-10','2024-02-20']},async()=>{const r=await drag('2024-02-10','2024-02-12',true);await page.screenshot({path:`${dir}drag-cancel.png`,fullPage:true});return{...r,checks:{cancelNoChanges:changes(r.after).length===0,dragEnded:r.after.dragging==='false'}};});
await run('drag-cross',{value:['2024-02-10','2024-02-20']},async()=>{const r=await drag('2024-02-10','2024-02-25');return{...r,checks:{ordered:JSON.stringify(changes(r.after).at(-1)?.value)===JSON.stringify(['2024-02-25',null])}};});
await run('drag-disabled',{value:['2024-02-10','2024-02-20'],noDrag:true},async()=>{const r=await drag('2024-02-10','2024-02-12');return{...r,checks:{noDragChanges:changes(r.after).length===0,neverDragging:r.during.dragging==='false'}};});
await run('disable-future-corrected',{today:'2024-02-15',disableFuture:true},async()=>({checks:{futureDisabled:await day('2024-02-16').isDisabled(),todayEnabled:await day('2024-02-15').isEnabled()},state:await state()}));
await run('offscreen-end-auto',{calendars:1,value:['2024-02-10','2024-05-20']},async()=>{await day('2024-02-12').click();await page.waitForTimeout(450);const s=await state();return{checks:{revealed:s.headings[0]==='May 2024'},s};});
await run('offscreen-end-no-auto',{calendars:1,value:['2024-02-10','2024-05-20'],noAuto:true},async()=>{await day('2024-02-12').click();await page.waitForTimeout(450);const s=await state();return{checks:{retained:s.headings[0]==='February 2024'},s};});
await run('only-end-crossing',{value:['2024-02-10','2024-02-20'],available:['end'],position:'end'},async()=>{await day('2024-02-05').click();return{state:await state()};});
const adapter={outputDir:dir,outputPath:n=>`${dir}${n}`,attach:async()=>{}};
for(const spec of [
 {name:'motion-next',config:{},next:true}, {name:'motion-prev',config:{},next:false},
 {name:'motion-rtl-next',config:{dir:'rtl',locale:'ar-EG'},next:true},
 {name:'motion-reduced-prop',config:{reduce:true},next:true},
 {name:'motion-reduced-media',config:{},next:true,media:true},
])await run(spec.name,spec.config,async()=>{
 if(spec.media)await page.emulateMedia({reducedMotion:'reduce'});
 const p='#range > [data-md3-calendar]:nth-child(1)';
 const targets={root:'#range',after:'#after',header:`${p} [data-calendar-header]`,weekdays:`${p} [data-calendar-weekdays]`,viewport:`${p} [data-md3-calendar-transition]`,incoming:`${p} [data-calendar-current]`,outgoing:`${p} [data-calendar-previous]`,day:`${p} [data-calendar-current] button[data-date]:first-child`};
 const before=await page.locator(`${p} [data-md3-calendar-transition]`).boundingBox();
 const fixed=await page.locator('#range').boundingBox();
 const after=await page.locator('#after').boundingBox();
 const isReduced=spec.media||spec.config.reduce;
 const forward=(spec.next?1:-1)*(spec.config.dir==='rtl'?-1:1);
 const rules=[
  {id:'root-y',kind:'range',target:'root',metric:'y',min:fixed.y,max:fixed.y},
  {id:'root-h',kind:'range',target:'root',metric:'height',min:fixed.height,max:fixed.height},
  {id:'after-y',kind:'range',target:'after',metric:'y',min:after.y,max:after.y},
  {id:'current-envelope',kind:'range',target:'incoming',metric:'x',min:before.x+Math.min(0,forward*before.width),max:before.x+Math.max(0,forward*before.width)},
  {id:'current-y',kind:'range',target:'incoming',metric:'y',min:before.y,max:before.y},
  {id:'current-width',kind:'range',target:'incoming',metric:'width',min:before.width,max:before.width},
  ...(!isReduced?[
   {id:'adjacency',kind:'gap',target:forward===1?'outgoing':'incoming',other:forward===1?'incoming':'outgoing',axis:'x',min:0,max:0},
   {id:'previous-envelope',kind:'range',target:'outgoing',metric:'x',min:before.x+Math.min(0,-forward*before.width),max:before.x+Math.max(0,-forward*before.width)},
  ]:[]),
 ];
 const recorder=await recordMotion(page,targets,180);
 await page.getByRole('button',{name:spec.next?'Next month':'Previous month',exact:true}).click();
 const intermediate=await state();
 for(let i=0;i<4;i++){await page.waitForTimeout(35);await page.screenshot({path:`${dir}${spec.name}-${i}.png`,animations:'allow',clip:{x:0,y:60,width:Math.min(1280,fixed.x+fixed.width+20),height:460}});}
 await page.waitForTimeout(450);
 const recording=await recorder.stop(adapter,spec.name);
 const spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});
 const poses=recording.frames.filter(f=>f.elements.incoming&&Math.abs(f.elements.incoming.x-before.x)>.5&&Math.abs(f.elements.incoming.x-(before.x+forward*before.width))>.5);
 const opacity=recording.frames.every(f=>(!f.elements.incoming||f.elements.incoming.opacity===1)&&(!f.elements.outgoing||f.elements.outgoing.opacity===1));
 await page.emulateMedia({reducedMotion:'no-preference'});
 return{before,rules,spatial,distinctIntermediatePoses:new Set(poses.map(f=>f.elements.incoming.x.toFixed(2))).size,intermediate,opacity,checks:{adequate:spatial.samplingAdequate,spatial:spatial.violations.length===0,normalPoses:isReduced?null:new Set(poses.map(f=>f.elements.incoming.x.toFixed(2))).size>=3},final:await state()};
});
await run('rapid-month-navigation',{},async()=>{for(let i=0;i<6;i++)await page.getByRole('button',{name:'Next month',exact:true}).click();for(let i=0;i<3;i++)await page.getByRole('button',{name:'Previous month',exact:true}).click();await page.waitForTimeout(500);const s=await state();return{checks:{finalMonth:s.headings[0]==='May 2024',oneTab:s.tabs.length===1,noPrevious:s.previous.length===0},s};});
await run('resize-loop',{calendars:3,value:['2024-02-10','2024-03-04']},async()=>{const steps=[];for(const w of[1120,760,390,320,1280]){await page.setViewportSize({width:w,height:950});steps.push(await page.locator('#range').evaluate(r=>({viewport:innerWidth,root:r.getBoundingClientRect().toJSON(),panels:[...r.children].map(x=>x.getBoundingClientRect().toJSON()),selected:r.querySelectorAll('[data-calendar-current] [aria-selected="true"]').length,overflow:document.documentElement.scrollWidth>innerWidth})));}await page.screenshot({path:`${dir}resize-restored.png`,fullPage:true});return{steps};});
await run('nested-dialog-popover',{overlay:true,nested:true,value:['2024-02-10','2024-03-04'],scheme:'dark'},async()=>{
 await page.getByRole('button',{name:'Open calendar dialog',exact:true}).click();await page.getByRole('button',{name:'Open nested calendar',exact:true}).click();await page.locator('#range').waitFor();
 await day('2024-02-12').click();await day('2024-03-05').click();const selected=await state();
 await day('2024-02-29').focus();await page.keyboard.press('ArrowRight');const focus=await state();
 await page.screenshot({path:`${dir}nested-dark.png`,fullPage:true});
 const hit=await day('2024-03-01').evaluate(b=>{const r=b.getBoundingClientRect();return{hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===b,color:getComputedStyle(b).color};});
 await page.keyboard.press('Escape');await page.waitForTimeout(300);const firstEscape={dialogs:await page.getByRole('dialog').count(),state:await state()};
 await page.keyboard.press('Escape');await page.waitForTimeout(300);const secondEscape={dialogs:await page.getByRole('dialog').count(),state:await state()};
 return{selected,focus,hit,firstEscape,secondEscape,checks:{twoChanges:changes(selected).length===2,notDismissed:!selected.events.some(e=>/Close/.test(e.type)),hit:hit.hit}};
});
await page.goto('http://127.0.0.1:6106/iframe.html?id=components-rangecalendar--right-to-left&viewMode=story');await page.locator('[data-md3-range-calendar]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(100);
const storyRtl=await page.locator('[data-md3-range-calendar]').evaluate(root=>[...root.querySelectorAll('[data-calendar-previous-button],[data-calendar-next-button]')].map(b=>{const r=b.getBoundingClientRect();return{label:b.getAttribute('aria-label'),visible:getComputedStyle(b).visibility,rect:r.toJSON(),color:getComputedStyle(b).color,svg:getComputedStyle(b.querySelector('svg')).transform,hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===b};}));
await page.screenshot({path:`${dir}storybook-rtl-control.png`,fullPage:true});
results.cases.push({name:'storybook-rtl-control',result:storyRtl});
await page.goto('http://127.0.0.1:3100/calendars');await page.getByRole('group',{name:'Travel dates',exact:true}).waitFor();await page.evaluate(()=>document.fonts.ready);
await page.getByRole('button',{name:'Clear range',exact:true}).click();const travel=page.getByRole('group',{name:'Travel dates',exact:true});await travel.locator('[data-calendar-current] button[data-date="2024-02-28"]').click();await travel.locator('[data-calendar-current] button[data-date="2024-03-02"]').click();
results.cases.push({name:'production-next',result:{selection:await page.getByTestId('range-selection').textContent(),position:await page.getByTestId('range-position').textContent(),serverRange:await page.getByRole('group',{name:'Server range',exact:true}).ariaSnapshot(),css:await travel.evaluate(e=>getComputedStyle(e).display)}});
await travel.screenshot({path:`${dir}production-range.png`});
const response=await page.request.get('http://127.0.0.1:3100/calendars');const html=await response.text();await writeFile(`${dir}production-server.html`,html);results.ssr={status:response.status(),hasServerRange:html.includes('aria-label="Server range"'),hasDate:html.includes('data-date="2024-02-29"'),hasName:html.includes('February 2024')};
await context.close();results.video=await page.video().path();
const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC'});page=await touch.newPage();page.setDefaultTimeout(7000);
await run('touch-taps',{calendars:1},async()=>{await day('2024-02-10').tap();await day('2024-02-20').tap();const s=await state();await page.screenshot({path:`${dir}touch.png`,fullPage:true});return{checks:{twoEvents:changes(s).length===2,complete:changes(s).at(-1)?.state==='finish',noDragging:s.dragging==='false'},s};});
await touch.close();await browser.close();await put();
