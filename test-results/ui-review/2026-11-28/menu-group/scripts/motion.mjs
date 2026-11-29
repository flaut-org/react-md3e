import { chromium } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { recordMotion } from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root = new URL('../', import.meta.url).pathname;
const result={startedAt:new Date().toISOString(),runs:[]};
const browser=await chromium.launch();
const adapter={outputDir:`${root}artifacts`,outputPath:name=>`${root}artifacts/${name}`,attach:async()=>{}};
try {
 for(const reducedMotion of ['no-preference','reduce']) {
  const context=await browser.newContext({viewport:{width:800,height:640},deviceScaleFactor:1,reducedMotion,recordVideo:{dir:`${root}artifacts/video`,size:{width:800,height:640}}});
  const page=await context.newPage(); const video=page.video(); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-group/harness.html',{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready); await page.locator('[data-harness-version="menu-group-v1"]').waitFor();
  const recording=await recordMotion(page,{menu:'[data-testid="qa-menu"]',first:'[data-testid="group-one"]',second:'[data-testid="group-two"]',caption1:'[data-testid="group-one"] > :first-child > span',caption2:'[data-testid="group-two"] > :first-child > span',text1:'[data-testid="caption1-text"]',text2:'[data-testid="caption2-text"]'},240);
  const openTime=await page.evaluate(()=>performance.now()); await page.getByTestId('opener').click(); await page.waitForTimeout(650);
  const settled=await page.evaluate(()=>{const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}};return{menu:rect('[data-testid="qa-menu"]'),caption1:rect('[data-testid="group-one"] > :first-child > span'),caption2:rect('[data-testid="group-two"] > :first-child > span')}});
  const closeTime=await page.evaluate(()=>performance.now()); await page.keyboard.press('Escape'); await page.waitForTimeout(650);
  const data=await recording.stop(adapter,`motion-${reducedMotion}`);
  const rules=[{id:'MG-M1-aligned-x',kind:'relative',target:'first',other:'second',metric:'x',min:0,max:0},{id:'MG-M1-width',kind:'relative',target:'first',other:'second',metric:'width',min:0,max:0},{id:'MG-M1-gap',kind:'gap',target:'first',other:'second',axis:'y',min:0,max:2.1},{id:'MG-M1-caption1-height',kind:'range',target:'caption1',metric:'height',min:settled.caption1.height-0.5,max:settled.caption1.height+0.5},{id:'MG-M1-caption2-height',kind:'range',target:'caption2',metric:'height',min:settled.caption2.height-0.5,max:settled.caption2.height+0.5}];
  const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,minSamples:3,maxFrameGapMs:50});
  const paired=data.frames.filter(f=>f.elements.menu?.rendered&&f.elements.first?.rendered&&f.elements.second?.rendered);
  const intermediate=paired.filter(f=>f.elements.menu.height>settled.menu.height*.02&&f.elements.menu.height<settled.menu.height*.98&&f.elements.menu.opacity>.05);
  const row={reducedMotion,errors,openTime,closeTime,settled,rules,spatial,frames:data.frames.length,paired:paired.length,intermediate:intermediate.length,intermediateExamples:intermediate.slice(0,5),video:await video.path(),nativeClock:true,screenshotsDuringRecording:false};
  await context.close(); result.runs.push(row); await writeFile(`${root}artifacts/motion-analysis.json`,JSON.stringify(result,null,2));
 }
}finally{await browser.close();}
result.finishedAt=new Date().toISOString();await writeFile(`${root}artifacts/motion-analysis.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result.runs.map(r=>({motion:r.reducedMotion,frames:r.frames,paired:r.paired,intermediate:r.intermediate,spatial:r.spatial,video:r.video}))));
