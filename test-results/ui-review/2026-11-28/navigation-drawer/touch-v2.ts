import { chromium, firefox, webkit, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=new URL('./',import.meta.url).pathname;
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-drawer/harness-v3.html';
await mkdir(`${dir}touch-v2`,{recursive:true});
const all:any={startedAt:new Date().toISOString(),cases:[]};
const adapter:any={outputDir:`${dir}touch-v2`,outputPath:(name:string)=>`${dir}touch-v2/${name}`,attach:async()=>{}};
async function gate(page:any,params:string){await page.goto(`${base}?${params}`,{waitUntil:'networkidle'});await expect(page.locator('[data-harness-version="nd-v3"]')).toHaveCount(1);await expect(page.locator('vite-error-overlay')).toHaveCount(0);expect(await page.evaluate(()=>innerWidth)).toBe(390);expect(await page.evaluate(()=>document.documentElement.clientWidth)).toBe(390);}
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const){const browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-navigation-drawer'}}:{});const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,...(name==='firefox'?{}:{isMobile:true})});const page=await context.newPage();
try{await gate(page,'keepMounted');await page.locator('#opener').tap();await page.waitForTimeout(700);await page.getByTestId('item-1').tap();await expect(page.getByTestId('item-1')).toHaveAttribute('aria-current','page');await page.getByLabel('Drawer note',{exact:true}).fill('touch text');await page.screenshot({path:`${dir}touch-v2/${name}-tap.png`,animations:'allow'});all.cases.push({label:`${name} emulated tap`,pass:true,viewport:await page.evaluate(()=>({innerWidth,innerHeight}))});}catch(e){all.cases.push({label:`${name} tap`,error:String(e)});}await context.close();await browser.close();}
const browser=await chromium.launch();
for(const rtl of [false,true])for(const reduced of [false,true])for(const disabled of [false,true]){
const label=`chromium-${rtl?'rtl':'ltr'}-${reduced?'reduce':'normal'}-${disabled?'disable-swipe':'swipe'}`;
const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:`${dir}touch-v2/videos`,size:{width:390,height:844}}});const page=await context.newPage();const row:any={label};
try{await gate(page,`dir=${rtl?'rtl':'ltr'}${disabled?'&disableSwipe':''}`);await page.locator('#opener').tap();await page.waitForTimeout(700);const cdp=await context.newCDPSession(page);
const selectors={drawer:'[data-md3-navigation-popup]',nav:'#qa-drawer',backdrop:'[data-md3-navigation-backdrop]'};
const rules:any=[{id:'swipe-attachment',kind:'attachment',target:'drawer',boundary:'viewport',edge:rtl?'right':'left',allowOutside:true},{id:'swipe-travel',kind:'range',target:'drawer',metric:'x',min:rtl?56:-334,max:rtl?390:0},{id:'swipe-child-coupling',kind:'relative',target:'nav',other:'drawer',metric:'x',min:0,max:0}];
const record=await recordMotion(page,selectors,360);
const start=rtl?90:300;const sign=rtl?1:-1;
async function drag(distance:number,slow:boolean){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:start,y:400}]});for(let i=1;i<=5;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:start+sign*distance*i/5,y:400}]});await page.waitForTimeout(slow?60:35);}row.beforeRelease=await page.locator('[data-md3-navigation-popup]').boundingBox();await page.waitForTimeout(slow?200:10);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(800);}
await drag(20,true);row.shortSwipeRetained=await page.getByRole('dialog',{name:'Mail destinations',exact:true}).isVisible();row.shortSwipeRest=await page.locator('[data-md3-navigation-popup]').boundingBox();const data=await record.stop(adapter,`${label}-short-return`);row.shortSpatial=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});try{expectSpatialConstraints(data,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});}catch(e){row.spatialFailure=String(e);}
if(!row.shortSwipeRetained)throw Error('Short swipe unexpectedly dismissed');
await drag(285,false);row.longSwipeVisible=await page.getByRole('dialog',{name:'Mail destinations',exact:true}).isVisible();row.events=await page.evaluate(()=>(window as any).__qa.log);row.pass=disabled?row.longSwipeVisible:!row.longSwipeVisible&&row.events.some((x:any)=>x.type==='close'&&x.data.reason==='swipe');await cdp.detach();
}catch(e){row.error=String(e);}const video=page.video();await context.close();row.video=await video?.path();all.cases.push(row);console.log(JSON.stringify({label,pass:row.pass,error:row.error,short:row.shortSwipeRetained,sampling:row.shortSpatial?.samplingAdequate,violations:row.shortSpatial?.violations.length,gap:row.shortSpatial?.maxFrameGapMs}));await writeFile(`${dir}touch-v2.json`,JSON.stringify(all,null,2));}
await browser.close();all.finishedAt=new Date().toISOString();await writeFile(`${dir}touch-v2.json`,JSON.stringify(all,null,2));
