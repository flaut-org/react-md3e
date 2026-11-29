import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const axePath=require.resolve('axe-core/axe.min.js');
const dir=new URL('.',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/range-calendar/harness.html';
const results={started:new Date().toISOString(),cases:[],browsers:[],messages:[]};
const put=()=>writeFile(`${dir}audit-results.json`,JSON.stringify(results,null,2));
let page;
const snapshot=()=>page.evaluate(()=>({events:window.qa.events,position:document.querySelector('#range')?.dataset.rangePosition,headings:[...document.querySelectorAll('[data-calendar-heading]')].map(h=>h.textContent),active:document.activeElement?.getAttribute('data-date')||document.activeElement?.id||document.activeElement?.getAttribute('aria-label'),tabs:[...document.querySelectorAll('[data-calendar-current] button[data-date][tabindex="0"]')].map(b=>({date:b.dataset.date,disabled:b.disabled})),selected:[...document.querySelectorAll('[data-calendar-current] td[aria-selected="true"] button')].map(b=>b.dataset.date),fatal:document.querySelector('#fatal')?.textContent}));
async function load(config={}){
 await page.goto(`${base}?config=${encodeURIComponent(JSON.stringify(config))}`);
 await page.waitForFunction(()=>document.querySelector('[data-harness-version="range-v1"]')||document.querySelector('#fatal'));
 await page.evaluate(()=>document.fonts.ready);
 return snapshot();
}
const day=d=>page.locator(`[data-calendar-current] button[data-date="${d}"]`);
const changes=s=>s.events.filter(e=>e.type==='change').map(e=>e.payload);
const check=(checks,id,ok,actual)=>checks.push({id,status:ok?'PASS':'FAIL',actual});
async function test(name,config,fn){
 const row={name,config,checks:[]};
 try{row.initial=await load(config);row.result=await fn(row.checks);}
 catch(e){row.error={message:e.message,stack:e.stack};}
 row.final=await snapshot().catch(e=>({snapshotError:e.message}));
 results.cases.push(row);await put();
 console.log(JSON.stringify({case:name,checks:row.checks.map(c=>({id:c.id,status:c.status})),error:row.error?.message}));
}
for (const [engine,type] of Object.entries({chromium,firefox,webkit})){
 const ffhome=`/private/tmp/react-md3e-qa-firefox-range-calendar`;
 if(engine==='firefox')await mkdir(ffhome,{recursive:true});
 let browser;
 try{browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ffhome}}:{});}
 catch(e){results.browsers.push({engine,launchError:e.message});continue;}
 const context=await browser.newContext({viewport:{width:1280,height:950},locale:'en-US',timezoneId:'UTC'});
 page=await context.newPage();
 page.setDefaultTimeout(7000);
 page.on('console',m=>{if(['error','warning'].includes(m.type()))results.messages.push({engine,type:m.type(),text:m.text()});});
 page.on('pageerror',e=>results.messages.push({engine,type:'pageerror',text:e.message}));
 await page.goto(base);
 const capabilities=await page.evaluate(()=>({temporal:typeof Temporal,intlTemporal:typeof Temporal==='undefined'?false:(()=>{try{return new Intl.DateTimeFormat('en-US').format(Temporal.PlainDate.from('2024-02-29'));}catch(e){return e.message;}})(),weekInfo:typeof Intl.Locale.prototype.getWeekInfo}));
 results.browsers.push({engine,version:browser.version(),capabilities});
 if(engine!=='chromium'){
  if(capabilities.temporal!=='undefined')await test(`${engine}-core`,{},async c=>{
   await day('2024-02-10').click();await day('2024-03-04').click();
   const s=await snapshot();check(c,'RC-S01',JSON.stringify(changes(s).map(x=>[x.value,x.state]))===JSON.stringify([[['2024-02-10',null],'partial'],[['2024-02-10','2024-03-04'],'finish']]),changes(s));
   await day('2024-02-29').focus();await page.keyboard.press('ArrowRight');const k=await snapshot();check(c,'RC-I01',k.active==='2024-03-01'&&k.tabs.length===1,k);
   await page.screenshot({path:`${dir}${engine}-core.png`,fullPage:true});
   return {state:s,keyboard:k};
  });
  else {await page.screenshot({path:`${dir}${engine}-runtime.png`,fullPage:true});}
  await browser.close();continue;
 }
 await test('empty-completion',{},async c=>{
  await day('2024-02-10').click();const partial=await snapshot();
  await day('2024-03-04').click();const complete=await snapshot();
  check(c,'RC-S01',JSON.stringify(changes(complete).map(x=>[x.value,x.state]))===JSON.stringify([[['2024-02-10',null],'partial'],[['2024-02-10','2024-03-04'],'finish']]),changes(complete));
  check(c,'RC-I01',complete.tabs.length===1,complete.tabs);
  await page.screenshot({path:`${dir}complete-light.png`,fullPage:true});return{partial,complete};
 });
 await test('same-day',{},async c=>{await day('2024-02-10').click();await day('2024-02-10').click();const s=await snapshot();check(c,'RC-S02',JSON.stringify(changes(s).at(-1)?.value)===JSON.stringify(['2024-02-10','2024-02-10'])&&changes(s).at(-1)?.state==='finish',changes(s));return s;});
 await test('end-before-start',{value:['2024-02-20','2024-03-02'],position:'end',currentMonth:'2024-02-01'},async c=>{await day('2024-02-10').click();const s=await snapshot();check(c,'RC-S02',JSON.stringify(changes(s).at(-1)?.value)===JSON.stringify(['2024-02-10',null])&&changes(s).at(-1)?.state==='partial',changes(s));return s;});
 await test('start-after-end',{value:['2024-02-10','2024-02-20']},async c=>{await day('2024-02-25').click();const s=await snapshot();check(c,'RC-S02',JSON.stringify(changes(s).at(-1)?.value)===JSON.stringify(['2024-02-25',null]),changes(s));return s;});
 await test('controlled-held',{mode:'held',value:['2024-02-10','2024-02-20']},async c=>{await day('2024-02-12').click();const s=await snapshot();check(c,'RC-S03',s.selected.includes('2024-02-10')&&s.position==='start'&&changes(s).length===1,s);return s;});
 await test('controlled-echo',{mode:'echo'},async c=>{await day('2024-02-10').click();await day('2024-02-15').click();const s=await snapshot();check(c,'RC-S03',s.selected.length===6&&s.position==='start'&&changes(s).length===2,s);return s;});
 for(const p of ['start','end'])await test(`only-${p}`,{value:['2024-02-10','2024-02-20'],available:[p],position:p},async c=>{await day('2024-02-15').click();const s=await snapshot();const v=changes(s).at(-1);check(c,'RC-S04',v?.state==='finish'&&v.value[p==='start'?1:0]===(p==='start'?'2024-02-20':'2024-02-10'),v);return s;});
 await test('endpoint-disable',{predicate:'endpoint'},async c=>{const enabledStart=await day('2024-02-10').isEnabled();await day('2024-02-08').click();const disabledEnd=await day('2024-02-10').isDisabled();await day('2024-02-11').click();const s=await snapshot();check(c,'RC-S04',enabledStart&&disabledEnd&&changes(s).at(-1)?.value[1]==='2024-02-11',{enabledStart,disabledEnd,changes:changes(s)});return s;});
 await test('disabled-interior',{predicate:'interior'},async c=>{await day('2024-02-14').click();await day('2024-02-16').click();const s=await snapshot();check(c,'RC-S04',changes(s).at(-1)?.state==='finish'&&s.selected.includes('2024-02-15'),s);return s;});
 await test('min-max',{min:'2024-02-29',max:'2024-02-29'},async c=>{const enabled=await page.locator('[data-calendar-current] button[data-date]:enabled').evaluateAll(bs=>bs.map(b=>b.dataset.date));await day('2024-02-29').click();await day('2024-02-29').click();check(c,'RC-S05',enabled.length===1&&enabled[0]==='2024-02-29',enabled);return snapshot();});
 for(const option of ['disablePast','disableFuture'])await test(option,{[option]:true},async c=>{const d=option==='disablePast'?'2024-02-28':'2024-03-01';const disabled=await day(d).isDisabled();const now=await day('2024-02-29').isEnabled();check(c,'RC-S05',disabled&&now,{disabled,now});return snapshot();});
 await test('coarse-month-disabled',{disableMonth:2},async c=>{check(c,'RC-S05',await page.locator('[data-calendar-current] button[data-date^="2024-02"]:enabled').count()===0,await snapshot());return snapshot();});
 await test('coarse-year-disabled',{disableYear:2024},async c=>{check(c,'RC-S05',await page.locator('[data-calendar-current] button[data-date]:enabled').count()===0,await snapshot());return snapshot();});
 await test('all-disabled',{predicate:'all'},async c=>{check(c,'RC-S05',await page.locator('[data-calendar-current] button[data-date]:enabled').count()===0,await snapshot());return snapshot();});
 await test('readOnly',{readOnly:true,value:['2024-02-10','2024-02-20']},async c=>{await day('2024-02-12').click();await day('2024-02-12').press('ArrowRight');await page.getByRole('button',{name:'Next month',exact:true}).click();await page.waitForTimeout(450);const s=await snapshot();check(c,'RC-S05',changes(s).length===0&&s.headings[0]==='March 2024',s);return s;});
 await test('disabled',{disabled:true,value:['2024-02-10','2024-02-20']},async c=>{const disabled=await page.locator('#range button:enabled').count()===0;check(c,'RC-S05',disabled,await snapshot());return snapshot();});
 await test('loading',{loading:true},async c=>{check(c,'RC-S05',await page.getByRole('status').count()===2&&await page.locator('button[data-date]').count()===0,await page.locator('#range').ariaSnapshot());return snapshot();});
 await test('keyboard-cross-panels',{},async c=>{
  await day('2024-02-29').focus();await page.evaluate(()=>window.qa.clear());await page.keyboard.press('ArrowRight');const cross=await snapshot();check(c,'RC-I01',cross.active==='2024-03-01'&&cross.headings[0]==='February 2024'&&cross.tabs.length===1,cross);
  await page.keyboard.press('Home');const home=await snapshot();await page.keyboard.press('End');const end=await snapshot();check(c,'RC-I02',home.active==='2024-02-25'&&end.active==='2024-03-02',{home,end});
  await page.keyboard.press('PageDown');const next=await snapshot();await page.keyboard.press('Shift+PageUp');const year=await snapshot();check(c,'RC-I02',next.active==='2024-04-02'&&year.active==='2023-04-02'&&changes(year).length===0,{next,year});
  await page.keyboard.press('Enter');await page.keyboard.press('Space');const select=await snapshot();check(c,'RC-I02',changes(select).length===2,changes(select));
  return{cross,home,end,next,year,select};
 });
 await test('keyboard-skip-disabled',{predicate:'weekend'},async c=>{await day('2024-02-09').focus();await page.keyboard.press('ArrowRight');const s=await snapshot();check(c,'RC-I02',s.active==='2024-02-12',s);return s;});
 await test('header-reentry',{},async c=>{await page.getByRole('button',{name:'Next month',exact:true}).click();await page.waitForTimeout(450);await page.keyboard.press('Tab');const s=await snapshot();check(c,'RC-I01',s.tabs.length===1,s);return s;});
 await test('slot-veto',{slot:true,veto:true},async c=>{await day('2024-02-12').click();const s=await snapshot();check(c,'RC-I04',changes(s).length===0&&s.events.some(e=>e.type==='slotClick'),s);return s;});
 await test('slot-cannot-enable',{slot:true,forceEnable:true,predicate:'interior'},async c=>{check(c,'RC-I04',await day('2024-02-15').isDisabled(),await day('2024-02-15').evaluate(b=>({disabled:b.disabled,slot:b.dataset.slotDate})));return snapshot();});
 await test('reference-pair',{reference:[null,'2024-12-19']},async c=>{const s=await snapshot();check(c,'RC-N01',s.headings[0]==='December 2024',s);return s;});
 await test('zone-instant',{value:['2024-03-01T01:30Z','2024-03-02T01:30Z'],timezone:'America/Los_Angeles'},async c=>{const s=await snapshot();check(c,'RC-N01',s.selected.includes('2024-02-29')&&s.selected.includes('2024-03-01'),s);return s;});
 await test('temporal-callback',{format:'temporal'},async c=>{await day('2024-02-10').click();const s=await snapshot();check(c,'RC-S01',changes(s)[0]?.types[0]==='object',changes(s));return s;});
 for(const spec of [
  {name:'geometry-default',config:{}},{name:'three-panels',config:{calendars:3,monthPosition:2}},
  {name:'wrap720',config:{calendars:3,parentWidth:720}},{name:'wrap360',config:{calendars:3,parentWidth:360}},
  {name:'narrow320',config:{calendars:2,parentWidth:320}},{name:'fractional-preview',config:{calendars:1,parentWidth:347.5,value:['2024-02-10',null],position:'end'}},
  {name:'dark',config:{scheme:'dark',value:['2024-02-10','2024-03-04']}},
  {name:'uk-weeks',config:{locale:'uk-UA',weekNumbers:true,value:['2024-02-10','2024-03-04']}},
  {name:'rtl-arabic',config:{dir:'rtl',locale:'ar-EG',value:['2024-02-10','2024-03-04']}},
  {name:'week-year',config:{reference:'2020-12-01',weekNumbers:true,weekStartsOn:1}},
  {name:'large-text-long-controls',config:{largeText:true,longText:true,locale:'de-DE',parentWidth:360}},
  {name:'scroll-transform',config:{calendars:3,parentWidth:360,scroll:true,transformed:true}},
 ])await test(spec.name,spec.config,async c=>{
  if(spec.name==='fractional-preview')await day('2024-02-24').hover();
  const geometry=await page.locator('#range').evaluate(r=>({root:r.getBoundingClientRect().toJSON(),panels:[...r.querySelectorAll('[data-md3-calendar]')].map(p=>({rect:p.getBoundingClientRect().toJSON(),header:p.querySelector('[data-calendar-header]').getBoundingClientRect().toJSON(),heading:p.querySelector('[data-calendar-heading]').getBoundingClientRect().toJSON()})),days:[...r.querySelectorAll('[data-calendar-current] button[data-date]')].map(b=>({date:b.dataset.date,rect:b.getBoundingClientRect().toJSON(),font:getComputedStyle(b).fontSize,disabled:b.disabled})),controls:[...r.querySelectorAll('[data-calendar-previous-button],[data-calendar-next-button]')].map(b=>({label:b.getAttribute('aria-label'),rect:b.getBoundingClientRect().toJSON(),visibility:getComputedStyle(b).visibility,display:getComputedStyle(b).display,gridColumn:getComputedStyle(b).gridColumn})),scrollWidth:r.scrollWidth,clientWidth:r.clientWidth,after:document.querySelector('#after').getBoundingClientRect().toJSON()}));
  if(spec.name==='geometry-default')check(c,'RC-G01',geometry.days.every(d=>Math.abs(d.rect.width-48)<=.5&&Math.abs(d.rect.height-48)<=.5),geometry.days[0]);
  if(spec.name.startsWith('wrap'))check(c,'RC-L01',geometry.panels.every(p=>p.rect.right<=geometry.root.right+.5),geometry.panels);
  if(spec.name==='rtl-arabic'){await day('2024-02-14').focus();await page.keyboard.press('ArrowRight');const s=await snapshot();check(c,'RC-N01',s.active==='2024-02-13',s);}
  await page.screenshot({path:`${dir}${spec.name}.png`,fullPage:true});return geometry;
 });
 await test('forced-colors',{value:['2024-02-10','2024-03-04']},async c=>{await page.emulateMedia({forcedColors:'active'});await day('2024-02-10').focus();await page.keyboard.press('ArrowRight');await page.screenshot({path:`${dir}forced-colors.png`,fullPage:true});const s=await snapshot();await page.emulateMedia({forcedColors:'none'});return s;});
 await test('axe-selected',{value:['2024-02-10','2024-03-04']},async c=>{await page.addScriptTag({path:axePath});const a=await page.evaluate(async()=>await axe.run(document.querySelector('main')));await writeFile(`${dir}axe.json`,JSON.stringify(a,null,2));check(c,'RC-A01',a.violations.length===0,a.violations);return{violations:a.violations,incomplete:a.incomplete.map(x=>({id:x.id,nodes:x.nodes.length}))};});
 await browser.close();
}
await put();
