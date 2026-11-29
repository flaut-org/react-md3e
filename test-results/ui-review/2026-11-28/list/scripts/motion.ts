import { chromium } from 'playwright';
import { writeFile,mkdir } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.resolve('test-results/ui-review/2026-11-28/list');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/list/harness-v2.html';
const browser=await chromium.launch();const results:any[]=[];
const adapter:any={outputDir:path.join(dir,'raw'),outputPath:(name:string)=>path.join(dir,'raw',name),attach:async()=>{}};
for(const reducedMotion of ['no-preference','reduce'] as const){
 const context=await browser.newContext({viewport:{width:1000,height:900},reducedMotion,recordVideo:{dir:path.join(dir,'raw/videos'),size:{width:1000,height:900}}});const page=await context.newPage();
 await page.goto(base);await page.locator('[data-harness-version="v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(300);
 const pose=await page.locator('#row-delta').boundingBox();
 for(const direction of ['outbound','return']){
  const target=direction==='outbound'?'delta':'cafe';
  const recorder=await recordMotion(page,{host:'#host',root:'#audit-list',cafe:'#row-cafe',canada:'#row-canada',delta:'#row-delta',control:'#row-delta [role="option"]'},180);
  await page.evaluate(()=>{(window as any).poseRecords=[];(window as any).poseSampling=true;const sample=()=>{if(!(window as any).poseSampling){return;}const n=document.querySelector('#row-delta')!,s=getComputedStyle(n);(window as any).poseRecords.push({time:performance.now(),radius:s.borderTopLeftRadius,background:s.backgroundColor,color:s.color,animations:n.getAnimations({subtree:true}).map(a=>({state:a.playState,currentTime:a.currentTime}))});requestAnimationFrame(sample);};requestAnimationFrame(sample);});
  await page.locator(`#row-${target} [role="option"]`).click();
  for(let i=0;i<4;i++){await page.screenshot({path:path.join(dir,`images/motion-${reducedMotion}-${direction}-${i}.png`),animations:'allow'});await page.waitForTimeout(35);}
  await page.waitForTimeout(450);const recording=await recorder.stop(adapter,`motion-${reducedMotion}-${direction}`);const poses=await page.evaluate(()=>{(window as any).poseSampling=false;return (window as any).poseRecords;});
  const rules:any[]=[{id:'root-contained-host',kind:'containment',target:'root',boundary:'host'},{id:'delta-contained-root',kind:'containment',target:'delta',boundary:'root'},{id:'cafe-canada-gap',kind:'gap',target:'cafe',other:'canada',axis:'y',min:2,max:2},{id:'canada-delta-gap',kind:'gap',target:'canada',other:'delta',axis:'y',min:2,max:2},{id:'delta-x-fixed',kind:'range',target:'delta',metric:'x',min:pose!.x,max:pose!.x},{id:'delta-y-fixed',kind:'range',target:'delta',metric:'y',min:pose!.y,max:pose!.y},{id:'delta-width-fixed',kind:'range',target:'delta',metric:'width',min:pose!.width,max:pose!.width},{id:'delta-height-fixed',kind:'range',target:'delta',metric:'height',min:pose!.height,max:pose!.height},{id:'control-row-coupling',kind:'relative',target:'control',other:'delta',metric:'x',min:0,max:0}];
  const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:5});const radii=[...new Set(poses.map((p:any)=>p.radius))];const result={reducedMotion,direction,analysis,frames:recording.frames.length,truncated:recording.truncated,uniqueRadii:radii,actualIntermediateRadius:radii.some((r:any)=>parseFloat(r)>4&&parseFloat(r)<16),maxAnimations:Math.max(...poses.map((p:any)=>p.animations.length)),selected:await page.locator('#audit-list [aria-selected="true"]').textContent()};results.push(result);await writeFile(path.join(dir,`raw/poses-${reducedMotion}-${direction}.json`),JSON.stringify(poses,null,2));console.log(JSON.stringify(result));
 }
 const video=page.video();await context.close();if(video){await video.saveAs(path.join(dir,`raw/motion-${reducedMotion}.webm`));}
}
const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const page=await touch.newPage();await page.goto(base);await page.locator('[data-harness-version="v2"]').waitFor();await page.locator('#row-delta [role="option"]').tap();const touchData=await page.evaluate(()=>({width:innerWidth,client:document.documentElement.clientWidth,audit:(window as any).audit,selected:[...document.querySelectorAll('#audit-list [aria-selected="true"]')].map(n=>n.textContent)}));results.push({touch:touchData});await page.screenshot({path:path.join(dir,'images/chromium-touch.png'),fullPage:true});await page.goto(`${base}?readonly`);await page.locator('[data-harness-version="v2"]').waitFor();await page.locator('#row-delta [role="option"]').tap();results.push({touchReadOnly:await page.evaluate(()=>({audit:(window as any).audit,selected:[...document.querySelectorAll('#audit-list [aria-selected="true"]')].map(n=>n.textContent)}))});await touch.close();await browser.close();await writeFile(path.join(dir,'raw/motion-summary.json'),JSON.stringify(results,null,2));
