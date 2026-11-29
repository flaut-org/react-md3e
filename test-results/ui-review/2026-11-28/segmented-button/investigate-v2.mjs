import {chromium,firefox,webkit}from'@playwright/test';
import AxeBuilder from'@axe-core/playwright';
import{mkdir,writeFile,readFile}from'node:fs/promises';import{fileURLToPath}from'node:url';
const dir=fileURLToPath(new URL('./',import.meta.url));const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/segmented-button/harness-v2.html';
const out={startedAt:new Date().toISOString(),engines:[],images:[]};
const active=p=>p.evaluate(()=>({id:document.activeElement.id,text:document.activeElement.textContent?.trim(),tag:document.activeElement.tagName}));
const states=p=>p.locator('#keyboard button').evaluateAll(ns=>ns.map(n=>({text:n.textContent,tabIndex:n.tabIndex,checked:n.getAttribute('aria-checked')})));
const ready=async(p,q)=>{await p.goto(base+'?'+q,{waitUntil:'networkidle'});await p.locator('[data-harness-version="segmented-button-v2"]').waitFor();await p.evaluate(()=>document.fonts.ready);};
for(const[name,type]of Object.entries({chromium,firefox,webkit})){
 const ff='/private/tmp/react-md3e-qa-firefox-segmented-button';await mkdir(ff,{recursive:true});const b=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ff}}:{})});const ctx=await b.newContext({viewport:{width:800,height:600}});const p=await ctx.newPage();const e={name,version:b.version(),keyboard:[]};
 await ready(p,'case=hidden');e.hiddenBefore=await p.evaluate(()=>['hidden-probe','native-hidden-probe'].map(id=>{const n=document.getElementById(id),r=n.getBoundingClientRect();return{id,hidden:n.hidden,display:getComputedStyle(n).display,rect:r.toJSON(),buttons:[...n.querySelectorAll('button')].map(b=>({tabIndex:b.tabIndex,checked:b.getAttribute('aria-checked')})),hit:r.width?document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')?.textContent:null};}));
 await p.locator('#hidden-probe').getByRole('radio',{name:'Week'}).click();e.hiddenAfter={selected:await p.locator('#hidden-probe [aria-checked="true"]').textContent(),events:await p.evaluate(()=>window.__audit),aria:await p.locator('#hidden-probe').ariaSnapshot()};
 await p.locator('#hidden-probe button').first().click();await p.keyboard.press('Tab');e.hiddenTab=await active(p);
 await p.screenshot({path:dir+`hidden-${name}.png`});out.images.push(`hidden-${name}.png`);
 for(const target of ['Day','Week'])for(const key of ['Tab','Shift+Tab']){
  await ready(p,'case=keyboard');const initial=await states(p);await p.locator('#keyboard').getByRole('radio',{name:target}).click();const clicked=await states(p);await p.keyboard.press(key);e.keyboard.push({target,key,initial,clicked,afterKey:await active(p),afterState:await states(p)});
 }
 await ready(p,'case=keyboard');await p.locator('#before').click();await p.keyboard.press('Tab');e.freshKeyboard={entry:await active(p),state:await states(p)};
 await ready(p,'');await p.locator('#clear').click();e.empty={count:await p.locator('#dynamic button').count(),bodyWidth:await p.locator('#dynamic').evaluate(n=>n.getBoundingClientRect().width)};await p.locator('#clear').click();e.restore=await p.locator('#dynamic button').count();
 const a=await new AxeBuilder({page:p}).include('main').analyze();e.axe=a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
 // Actual normal 40px visuals, 48px hit targets, shared corners/seams and contrast.
 e.geometry=await p.locator('#single').evaluate(n=>({root:n.getBoundingClientRect().toJSON(),segments:[...n.querySelectorAll('button')].map(b=>{const c=b.querySelector('[data-md3-segment-container]'),s=getComputedStyle(c),r=b.getBoundingClientRect();return{text:b.textContent,rect:r.toJSON(),visual:c.getBoundingClientRect().toJSON(),borders:[s.borderLeftWidth,s.borderRightWidth,s.borderTopWidth],radii:[s.borderTopLeftRadius,s.borderTopRightRadius],color:getComputedStyle(b).color,bg:s.backgroundColor,border:s.borderTopColor,font:getComputedStyle(b).fontSize,hitTop:document.elementFromPoint(r.x+r.width/2,r.y+1)?.closest('button')===b,hitBottom:document.elementFromPoint(r.x+r.width/2,r.bottom-1)?.closest('button')===b};})}));
 const c=await p.locator('#single').evaluate(n=>{const t=n.closest('[data-md3-theme]');return{surface:getComputedStyle(t).backgroundColor,color:getComputedStyle(t).color};});e.background=c;
 // Bound readonly/multi and click-prevention integration using diagnostic main + actual DOM attributes.
 await p.locator('#read-only button').first().click();await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');e.readOnly={focus:await active(p),selection:await p.locator('#read-only [aria-checked="true"]').textContent(),callbacks:await p.evaluate(()=>window.__audit.filter(x=>x.id==='read-only')),ripple:await p.locator('#read-only [data-md3-ripple-ink]').count()};
 await p.screenshot({path:dir+`focus-${name}.png`});out.images.push(`focus-${name}.png`);
 out.engines.push(e);await b.close();console.log(name,JSON.stringify({hidden:e.hiddenBefore,keyboard:e.keyboard.map(x=>({target:x.target,key:x.key,afterKey:x.afterKey,clicked:x.clicked})),empty:e.empty,axe:e.axe},null,2));
}
out.finishedAt=new Date().toISOString();await writeFile(dir+'investigation.json',JSON.stringify(out,null,2));
// HTTP production RSC and server markup distinct evidence.
const ssr=await fetch('http://127.0.0.1:3100/segmented-buttons');const html=await ssr.text();await writeFile(dir+'production-server.html',html);
const rsc=await fetch('http://127.0.0.1:3100/segmented-buttons?_rsc=segmented-audit',{headers:{RSC:'1'}});const body=await rsc.text();await writeFile(dir+'production-rsc.txt',body);
const modules=['packages/react-md3e/dist/components/segmented-button/segmented-button.component.js','packages/react-md3e/dist/components/segmented-button/button-segment/button-segment.component.js','packages/react-md3e/dist/theme/theme-provider/theme-provider.component.js','packages/react-md3e/dist/components/segmented-button/segmented-button.styles.js'];
await writeFile(dir+'server-boundaries.json',JSON.stringify({at:new Date().toISOString(),node:process.version,ssr:{status:ssr.status,contentType:ssr.headers.get('content-type'),hasGroup:html.includes('server-segments'),hasSelected:html.includes('aria-checked="true"'),length:html.length},rsc:{status:rsc.status,contentType:rsc.headers.get('content-type'),length:body.length,componentReferenceLines:body.split('\n').filter(x=>/SegmentedButton|ButtonSegment|ThemeProvider|server-segments/.test(x)).map(x=>x.slice(0,900))},modules:await Promise.all(modules.map(async file=>({file,start:(await readFile(file,'utf8')).split('\n').slice(0,10)})))},null,2));
