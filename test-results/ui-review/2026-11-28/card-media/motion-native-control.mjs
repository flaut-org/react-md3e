import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const base=path.dirname(fileURLToPath(import.meta.url));
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-media/harness-v2.html';
const all=[];
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  const ffhome='/private/tmp/react-md3e-qa-firefox-card-media';
  await mkdir(ffhome,{recursive:true});
  const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ffhome}}:{})});
  const context=await browser.newContext({viewport:{width:800,height:600},recordVideo:{dir:path.join(base,'raw',`${name}-native-resize-video`),size:{width:800,height:600}}});
  const page=await context.newPage();
  await page.goto(url,{waitUntil:'load'});
  await page.locator('[data-harness-version="card-media-v2"]').waitFor();
  await page.waitForFunction(()=>document.getElementById('motion-media')?.naturalWidth>0);
  await page.evaluate(()=>{
    const s=document.createElement('style');
    s.textContent='main>h1,main>section {display:none} main>section[aria-label="Constraints and motion"] {display:block;position:fixed;top:100px;left:20px;width:700px;background:white;padding:16px} #constraints>:not(#motion-parent) {display:none} #controls{position:fixed;top:0;left:10px;right:10px;background:white;z-index:20}';
    document.head.append(s);
    const label=document.createElement('p');label.id='native-phase';label.textContent='NORMAL';label.style.cssText='position:fixed;bottom:20px;left:20px;font:20px sans-serif;background:white;z-index:40;padding:8px';document.body.append(label);
    scrollTo(0,0);
  });
  await page.waitForTimeout(250);
  const result={browser:name,version:browser.version(),clock:'real',normal:null,reduced:null,video:null};
  for(const [phase,motion] of [['normal','no-preference'],['reduced','reduce']]){
    await page.emulateMedia({reducedMotion:motion});
    await page.locator('#native-phase').evaluate((node,text)=>node.textContent=text,phase.toUpperCase());
    const recording=await recordMotion(page,{media:'#motion-media',card:'#motion-card',content:'#motion-content'},240);
    result[`${phase}ActionAt`]=await page.evaluate(()=>({performance:performance.now(),utc:new Date().toISOString()}));
    await page.locator('#resize').click();
    await page.waitForTimeout(650);
    const adapter={outputDir:path.join(base,'raw'),outputPath:file=>path.join(base,'raw',`${name}-clean-${file}`),attach:async()=>{}};
    const data=await recording.stop(adapter,`${phase}-resize`);
    const rules=[{id:'left',kind:'attachment',target:'media',boundary:'card',edge:'left'},{id:'right',kind:'attachment',target:'media',boundary:'card',edge:'right'},{id:'inside',kind:'containment',target:'media',boundary:'card'},{id:'gap',kind:'gap',target:'media',other:'content',axis:'y',min:0,max:0}];
    result[phase]=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,minSamples:10,maxFrameGapMs:100});
    result[`${phase}Widths`]=[...new Set(data.frames.map(f=>f.elements.media.width))];
  }
  const video=page.video();await context.close();result.video=await video.path();await browser.close();all.push(result);
  console.log(`${name}: clean normal/reduced native capture complete`);
}
await writeFile(path.join(base,'raw','native-motion-controls.json'),JSON.stringify(all,null,2));
