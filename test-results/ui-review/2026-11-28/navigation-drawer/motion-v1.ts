import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=new URL('./',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-drawer/harness-v2.html';
await mkdir(`${dir}motion-v1`,{recursive:true});
const all:any={startedAt:new Date().toISOString(),cases:[],console:[]};
const adapter:any={outputDir:`${dir}motion-v1`,outputPath:(name:string)=>`${dir}motion-v1/${name}`,attach:async()=>{}};
const selectors={drawer:'[data-md3-navigation-popup="drawer"]',nav:'#qa-drawer',backdrop:'[data-md3-navigation-backdrop]',viewport:'[data-md3-navigation-popup] [data-md3-navigation-content]',first:'[data-testid="item-0"]'};
const options={tolerancePx:0.5,maxFrameGapMs:100,minSamples:2};
const matrix=[{rtl:false,reduced:false,motion:'expressive',w:1200,h:800},{rtl:true,reduced:false,motion:'standard',w:390,h:700},{rtl:false,reduced:true,motion:'standard',w:390,h:700},{rtl:true,reduced:true,motion:'expressive',w:1200,h:800}];
function rules(c:any){const w=Math.min(360,c.w-56);return [
  {id:'start-attachment',kind:'attachment',target:'drawer',boundary:'viewport',edge:c.rtl?'right':'left',allowOutside:true},
  {id:'bounded-travel',kind:'range',target:'drawer',metric:'x',min:c.rtl?c.w-w:-w,max:c.rtl?c.w:0},
  {id:'top-attachment',kind:'attachment',target:'drawer',boundary:'viewport',edge:'top'},
  {id:'bottom-attachment',kind:'attachment',target:'drawer',boundary:'viewport',edge:'bottom'},
  {id:'child-x-coupling',kind:'relative',target:'nav',other:'drawer',metric:'x',min:0,max:0},
  {id:'child-width-coupling',kind:'relative',target:'nav',other:'drawer',metric:'width',min:0,max:0},
  {id:'backdrop-contained',kind:'containment',target:'backdrop',boundary:'viewport'},
  {id:'backdrop-width',kind:'range',target:'backdrop',metric:'width',min:c.w,max:c.w},
  {id:'backdrop-height',kind:'range',target:'backdrop',metric:'height',min:c.h,max:c.h},
];}
async function gate(page:any,params:string,c:any){await page.goto(`${base}?${params}`,{waitUntil:'networkidle'});await page.waitForSelector('[data-harness-version="nd-v2"]');if(await page.locator('vite-error-overlay').count())throw Error('Vite overlay');const d=await page.evaluate(()=>({w:innerWidth,h:innerHeight,cssW:document.documentElement.clientWidth,version:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version')}));if(d.w!==c.w||d.h!==c.h||d.cssW!==c.w)throw Error(`Invalid viewport ${JSON.stringify(d)}`);return d;}
async function analyze(data:any,c:any,label:string){const a=analyzeSpatialConstraints(data,rules(c) as any,options);let failure;try{expectSpatialConstraints(data,rules(c) as any,options);}catch(e){failure=String(e);}const w=Math.min(360,c.w-56),rest=c.rtl?c.w-w:0;const poses=data.frames.filter((f:any)=>f.elements.drawer&&Math.abs(f.elements.drawer.x-rest)>.5&&Math.abs(f.elements.drawer.x-rest)<w-.5).map((f:any)=>f.elements.drawer.x);const distinct=new Set(poses.map((x:number)=>x.toFixed(2))).size;return {label,analysis:a,assertionFailure:failure,intermediateSamples:poses.length,distinctIntermediatePoses:distinct,normalInterpolationAdequate:c.reduced?null:distinct>=3,frames:data.frames.length,ancestorScrollRanges:Object.fromEntries(['drawer','nav','first'].map(k=>[k,[...new Set(data.frames.filter((f:any)=>f.elements[k]).map((f:any)=>JSON.stringify(f.elements[k].ancestors)))]]))};}
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const){
 const browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-navigation-drawer'}}:{});
 for(const c of matrix){
  const label=`${name}-${c.rtl?'rtl':'ltr'}-${c.motion}-${c.reduced?'reduce':'normal'}-${c.w}`;
  const context=await browser.newContext({viewport:{width:c.w,height:c.h},reducedMotion:c.reduced?'reduce':'no-preference',recordVideo:{dir:`${dir}motion-v1/videos`,size:{width:c.w,height:c.h}}});
  const page=await context.newPage();page.on('pageerror',(e:any)=>all.console.push({label,error:String(e)}));
  const row:any={label,environment:{...c,browser:name,version:browser.version()},startedAt:new Date().toISOString()};
  try{
   row.gate=await gate(page,`motion=${c.motion}&dir=${c.rtl?'rtl':'ltr'}`,c);
   let r=await recordMotion(page,selectors,360);await page.locator('#opener').click();await page.waitForTimeout(900);let data=await r.stop(adapter,`${label}-entry`);row.entry=await analyze(data,c,'entry');
   r=await recordMotion(page,selectors,360);await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));await page.keyboard.press('Escape');await page.waitForTimeout(900);data=await r.stop(adapter,`${label}-exit`);row.exit=await analyze(data,c,'exit');
   r=await recordMotion(page,selectors,360);await page.locator('#opener').click();
   if(!c.reduced){await page.waitForFunction(()=>{const n=document.querySelector('[data-md3-navigation-popup]');return n?.getAnimations().some(a=>a.playState==='running');});await page.waitForTimeout(50);}
   await page.mouse.click(c.rtl?10:c.w-10,Math.round(c.h/2));await page.waitForTimeout(300);await page.locator('#opener').click();await page.waitForTimeout(900);await page.keyboard.press('Escape');await page.waitForTimeout(300);data=await r.stop(adapter,`${label}-interrupt`);row.interrupt=await analyze(data,c,'interruption/repetition');
   row.final=await page.evaluate(()=>({dialogs:document.querySelectorAll('[data-md3-navigation-popup]').length,active:(document.activeElement as HTMLElement)?.id,log:(window as any).__qa.log}));
  }catch(e){row.error=String(e);}const video=page.video();await context.close();row.video=await video?.path();all.cases.push(row);await writeFile(`${dir}motion-v1.json`,JSON.stringify(all,null,2));console.log(JSON.stringify({label,error:row.error,entry:row.entry&&{sampling:row.entry.analysis.samplingAdequate,gap:row.entry.analysis.maxFrameGapMs,violations:row.entry.analysis.violations.length,poses:row.entry.distinctIntermediatePoses},exit:row.exit&&{sampling:row.exit.analysis.samplingAdequate,gap:row.exit.analysis.maxFrameGapMs,violations:row.exit.analysis.violations.length,poses:row.exit.distinctIntermediatePoses},interrupt:row.interrupt&&{sampling:row.interrupt.analysis.samplingAdequate,gap:row.interrupt.analysis.maxFrameGapMs,violations:row.interrupt.analysis.violations.length}}));
 }
 await browser.close();
}
all.finishedAt=new Date().toISOString();await writeFile(`${dir}motion-v1.json`,JSON.stringify(all,null,2));
