import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit } from '@playwright/test';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const base=path.resolve('test-results/ui-review/2026-11-28/icon-button');const engine=process.argv[2]||'chromium';const dir=path.join(base,engine,'native-control');await fs.mkdir(dir,{recursive:true});
const browser=await ({chromium,firefox,webkit}[engine]!).launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-icon-button'}}:{});
const context=await browser.newContext({viewport:{width:900,height:600},recordVideo:{dir,size:{width:900,height:600}}});const page=await context.newPage();await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/icon-button/harness.html');await page.locator('[data-harness-version="1"]').waitFor();await page.locator('#motion').scrollIntoViewIfNeeded();await page.waitForTimeout(350);
const motions=JSON.parse(await fs.readFile('stories/motion-schemes.generated.json','utf8'));const result:any={engine,start:new Date().toISOString(),runs:[]};
for(const scheme of ['expressive','standard']){
 await page.locator('#scope').evaluate((n,vars)=>{for(const [k,v]of Object.entries(vars as any))(n as HTMLElement).style.setProperty(k,String(v));},motions[scheme].cssVariables);await page.waitForTimeout(200);
 const recorder=await recordMotion(page,{target:'#motion',surface:'#motion > span',icon:'#motion svg',neighbor:'#neighbor'},1000);
 await page.evaluate(()=>{(window as any).poses=[];(window as any).run=true;const f=()=>{if(!(window as any).run)return;const n=document.querySelector('#motion >span')!;const c=getComputedStyle(n);(window as any).poses.push({time:performance.now(),radius:c.borderRadius,duration:c.transitionDuration,pressed:n.parentElement?.getAttribute('aria-pressed')});requestAnimationFrame(f)};f();});
 const events=[];
 for (const delay of [450,450,30,30,450]){events.push({wall:new Date().toISOString(),before:await page.locator('#motion').getAttribute('aria-pressed')});await page.locator('#motion').click({delay:80});await page.waitForTimeout(delay);}
 await page.waitForTimeout(700);await page.evaluate(()=>(window as any).run=false);
 const recording=await recorder.stop({outputDir:dir,outputPath:(n:string)=>path.join(dir,n),attach:async()=>{}} as any,`${scheme}-motion`);
 const poses=await page.evaluate(()=>(window as any).poses);
 const spatial=analyzeSpatialConstraints(recording,[{id:'surface-in-target',kind:'containment',target:'surface',boundary:'target'},{id:'icon-in-surface',kind:'containment',target:'icon',boundary:'surface'},{id:'neighbor-disjoint',kind:'gap',target:'target',other:'neighbor',axis:'x',min:0,max:1000}],{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});
 await fs.writeFile(path.join(dir,`${scheme}-poses.json`),JSON.stringify(poses,null,2));result.runs.push({scheme,events,frames:recording.frames.length,spatial,radii:[...new Set(poses.map((p:any)=>p.radius))],remainingInk:await page.locator('[data-md3-ripple-ink]').count()});
}
await page.screenshot({path:path.join(dir,'final-control.png'),animations:'allow'});const video=page.video();await context.close();result.video=await video!.path();await browser.close();await fs.writeFile(path.join(dir,'results.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
