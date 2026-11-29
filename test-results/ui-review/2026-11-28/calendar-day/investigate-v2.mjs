import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit } from '@playwright/test';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/calendar-day/harness.html';
const out={startedAt:new Date().toISOString(),cases:[]};
const save=async(n,o)=>fs.writeFile(path.join(root,n),JSON.stringify(o,null,2));
const adapter={outputDir:root,outputPath:n=>path.join(root,n),attach:async()=>{}};
const color = (s)=>{const v=s.match(/[\d.]+/g).map(Number);return v.length===3?[...v,1]:v;};
const lum = (c)=>c.slice(0,3).map(x=>x/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[0.2126,0.7152,0.0722][i],0);
const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);

for(const [name,type] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-calendar-day'}}:{})});
 for(const reduced of [false,true]){
  const label=`${name}-${reduced?'reduced':'normal'}-investigation`;
  const context=await browser.newContext({viewport:{width:820,height:1000},locale:'en-US',timezoneId:'UTC',reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:path.join(root,'video'),size:{width:820,height:1000}}});
  const page=await context.newPage();await page.goto(url);await page.locator('#ordinary').waitFor();await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(350);
  const recorder=await recordMotion(page,{day:'#controlled',cell:'#controlled-cell'});
  await page.evaluate(()=>{window.__paint=[];window.__paintRun=true;function sample(){const rows=['controlled','slot-calendar'].map(id=>{const e=id==='slot-calendar'?document.querySelector('#slot-calendar [data-date="2024-02-25"]'):document.getElementById(id),s=getComputedStyle(e),b=getComputedStyle(e,'::before');const r=e.getBoundingClientRect();return{id,selected:e.dataset.selected,color:s.color,bg:b.backgroundColor,hover:getComputedStyle(e,'::after').opacity,rect:{x:r.x,y:r.y,width:r.width,height:r.height},surface:getComputedStyle(document.querySelector('main')).backgroundColor};});window.__paint.push({t:performance.now(),rows});if(window.__paintRun){requestAnimationFrame(sample);}}sample();});
  const mark=async(action)=>page.evaluate(action=>({t:performance.now(),action}),action);
  const actions=[];
  actions.push(await mark('on1'));await page.locator('#toggle').click();await page.waitForTimeout(450);
  actions.push(await mark('off1'));await page.locator('#toggle').click();await page.waitForTimeout(450);
  actions.push(await mark('on2'));await page.locator('#toggle').click();await page.waitForTimeout(450);
  actions.push(await mark('off2'));await page.locator('#toggle').click();await page.waitForTimeout(450);
  actions.push(await mark('calendar-select25'));await page.locator('#slot-calendar [data-date="2024-02-25"]').click();await page.waitForTimeout(450);
  actions.push(await mark('calendar-select20'));await page.locator('#slot-calendar [data-date="2024-02-20"]').click();await page.waitForTimeout(450);
  await page.evaluate(()=>window.__paintRun=false);
  const paint=await page.evaluate(()=>window.__paint);
  let phaseTimes=[];
  for(let i=0;i<paint.length;i++){
    const p=paint[i];for(const row of p.rows){const fg=color(row.color),bg=color(row.bg),surface=color(row.surface),composite=bg.slice(0,3).map((v,j)=>v*bg[3]+surface[j]*(1-bg[3]));row.ratioIgnoringHover=ratio(fg,composite);}
    if(i>0&&p.rows[0].selected!==paint[i-1].rows[0].selected){phaseTimes.push({t:p.t,selected:p.rows[0].selected});}
  }
  await save(`${label}-paint.json`,{actions,phaseTimes,paint});
  const data=await recorder.stop(adapter,label);
  const spatial=analyzeSpatialConstraints(data,[{id:'CD-M1-containment',kind:'containment',target:'day',boundary:'cell'},{id:'CD-M1-x',kind:'relative',target:'day',other:'cell',metric:'x',min:0,max:0},{id:'CD-M1-y',kind:'relative',target:'day',other:'cell',metric:'y',min:0,max:0}],{tolerancePx:.5,minSamples:2,maxFrameGapMs:100});
  const nativeVideo=await page.video().path();await context.close();
  out.cases.push({engine:name,reduced,label,version:browser.version(),phaseTimes,spatial,video:path.relative(root,nativeVideo),samples:paint.length,minRatio:Math.min(...paint.map(p=>p.rows[0].ratioIgnoringHover))});
 }
 // Native geometry/control and corrected narrow hit scenario.
 const context=await browser.newContext({viewport:{width:1280,height:1000},locale:'en-US',timezoneId:'UTC'});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);await page.locator('#today').waitFor();await page.evaluate(()=>document.fonts.ready);
 const geometry=await page.evaluate(()=>{
  function probe(node){const s=getComputedStyle(node,'::before'),r=node.getBoundingClientRect(),bw=parseFloat(s.borderLeftWidth)+parseFloat(s.borderRightWidth),bh=parseFloat(s.borderTopWidth)+parseFloat(s.borderBottomWidth);return{box:r.toJSON(),pseudo:{width:s.width,height:s.height,boxSizing:s.boxSizing,left:s.left,right:s.right,top:s.top,border:s.border},outer:{width:parseFloat(s.width)+(s.boxSizing==='border-box'?0:bw),height:parseFloat(s.height)+(s.boxSizing==='border-box'?0:bh)}};}
  return{standalone:probe(document.getElementById('today')),calendar:probe(document.querySelector('#slot-calendar [data-date="2024-02-29"]')),selected:probe(document.getElementById('selected-today'))};
 });
 await page.locator('#standalone').screenshot({path:path.join(root,`${name}-geometry-original.png`),animations:'allow'});
 // Diagnostic only control: apply border-box to one standalone pseudoelement. Product untouched.
 await page.addStyleTag({content:'#today::before, #selected-today::before { box-sizing: border-box; }'});
 await page.locator('#standalone').screenshot({path:path.join(root,`${name}-geometry-borderbox-control.png`),animations:'allow'});
 await page.setViewportSize({width:320,height:640});await page.locator('#slot-section').evaluate(e=>e.style.width='280px');const date=page.locator('#slot-calendar [data-date="2024-02-14"]');await date.scrollIntoViewIfNeeded();await date.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
 const narrow=await date.evaluate(e=>{const r=e.getBoundingClientRect();const center=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{rect:r.toJSON(),active:document.activeElement===e,hit:center===e||e.contains(center),client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth};});
 await page.locator('#slot-calendar').screenshot({path:path.join(root,`${name}-280px-focused.png`),animations:'allow'});
 await page.setViewportSize({width:800,height:600});await date.scrollIntoViewIfNeeded();const resized=await date.evaluate(e=>{const r=e.getBoundingClientRect();return{rect:r.toJSON(),focus:document.activeElement===e,hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e};});
 // Pointer-layer native intermediate state, normal and reduced media.
 const hover=[];
 for(const reduced of [false,true]){await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});await page.locator('#ordinary').scrollIntoViewIfNeeded();await page.mouse.move(600,50);await page.waitForTimeout(250);const rec=await recordMotion(page,{day:'#ordinary',cell:'#ordinary-cell'});await page.locator('#ordinary').hover();await page.mouse.down();await page.screenshot({path:path.join(root,`${name}-${reduced?'reduced':'normal'}-press.png`),clip:{x:0,y:0,width:420,height:350},animations:'allow'});await page.mouse.up();await page.mouse.move(600,50);await page.waitForTimeout(220);const recording=await rec.stop(adapter,`${name}-${reduced?'reduced':'normal'}-hover`);hover.push({reduced,frames:recording.frames.length,truncated:recording.truncated,analysis:analyzeSpatialConstraints(recording,[{id:'CD-M1-hover-cell',kind:'containment',target:'day',boundary:'cell'}],{tolerancePx:.5,minSamples:2,maxFrameGapMs:100})});}
 out[name]={geometry,narrow,resized,hover,errors};await context.close();await browser.close();await save('investigation-results-v2.json',out);
}
// Production SSR/hydration comparison on the real Next fixture in Chromium.
const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:1280,height:1000},locale:'en-US',timezoneId:'UTC'});const page=await context.newPage();const console=[];page.on('pageerror',e=>console.push({kind:'pageerror',text:e.message}));page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){console.push({kind:m.type(),text:m.text()});}});
const response=await page.request.get('http://127.0.0.1:3100/calendars');const html=await response.text();await fs.writeFile(path.join(root,'production-calendars.html'),html);
const nodeRe=/<button[^>]*data-date="2024-02-29"[^>]*>[^<]*<\/button>/g;out.production={status:response.status(),serverDayButtons:[...html.matchAll(nodeRe)].map(x=>x[0]),console};
await page.goto('http://127.0.0.1:3100/calendars');await page.getByRole('group',{name:'Server calendar',exact:true}).locator('[data-date="2024-02-29"]').waitFor();await page.evaluate(()=>document.fonts.ready);out.production.hydrated=await page.getByRole('group',{name:'Server calendar',exact:true}).locator('[data-date="2024-02-29"]').evaluate(e=>e.outerHTML);await page.getByRole('group',{name:'Single date',exact:true}).locator('[data-date="2024-02-20"]').click();out.production.decorated20=await page.getByRole('group',{name:'Single date',exact:true}).locator('[data-date="2024-02-20"]').evaluate(e=>({html:e.outerHTML,text:e.textContent}));await page.getByRole('group',{name:'Single date',exact:true}).screenshot({path:path.join(root,'production-decorated-day.png'),animations:'allow'});await context.close();await browser.close();
out.finishedAt=new Date().toISOString();await save('investigation-results-v2.json',out);
process.stdout.write(JSON.stringify({cases:out.cases.map(c=>({engine:c.engine,reduced:c.reduced,minRatio:c.minRatio,video:c.video,maxGap:c.spatial.maxFrameGapMs,samplingAdequate:c.spatial.samplingAdequate})),geometry:Object.fromEntries(['chromium','firefox','webkit'].map(k=>[k,out[k].geometry])),production:out.production},null,2));
