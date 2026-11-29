import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=fileURLToPath(new URL('./',import.meta.url));
const browser=await chromium.launch({headless:true});
const results=[];
try{
 for(const reduced of [false]){
 const label='standard-targeted';
 const context=await browser.newContext({viewport:{width:1000,height:800},deviceScaleFactor:1,reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:`${dir}artifacts/videos`,size:{width:1000,height:800}}});
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-submenu/harness.html?theme=standard',{waitUntil:'networkidle'});
 await page.locator('[data-harness-version="harness-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
 await page.locator('#opener').press('ArrowDown');await page.waitForTimeout(600);await page.keyboard.press('ArrowRight');await page.waitForTimeout(600);
 const reference=await page.evaluate(()=>{const r={};for(const[n,s]of Object.entries({child:'[data-testid=child]',trigger:'[data-md3-menu-submenu-trigger]',parent:'[data-testid=parent]',glyph:'[data-testid=glyph]'})){r[n]=document.querySelector(s).getBoundingClientRect().toJSON();}return r;});
 await page.keyboard.press('Escape');await page.waitForTimeout(600);
 const rules=[{id:'MS06-height',target:'child',kind:'range',metric:'height',min:0,max:reference.child.height*1.05},...['x','y','width'].map(metric=>({id:`MS06-child-${metric}`,target:'child',kind:'range',metric,min:reference.child[metric],max:reference.child[metric]})),...['x','y','width','height'].map(metric=>({id:`MS06-parent-${metric}`,target:'parent',kind:'range',metric,min:reference.parent[metric],max:reference.parent[metric]})),{id:'MS06-gap',target:'trigger',other:'child',kind:'gap',axis:'x',min:4,max:4},{id:'MS06-glyph',target:'glyph',kind:'range',metric:'height',min:reference.glyph.height-0.5,max:reference.glyph.height+0.5}];
 const row={reduced,reference,rules,phases:[],pageVideoTimeAtReference:await page.evaluate(()=>performance.now())};
 for(const phase of ['enter','exit','rapid-reopen']){
  const recorder=await recordMotion(page,{child:'[data-testid=child]',trigger:'[data-md3-menu-submenu-trigger]',parent:'[data-testid=parent]',glyph:'[data-testid=glyph]'});
  const actionAt=await page.evaluate(()=>performance.now());
  if(phase==='enter'){await page.keyboard.press('ArrowRight');}else if(phase==='exit'){await page.keyboard.press('Escape');}else{
   await page.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');await page.waitForTimeout(35);await page.keyboard.press('Escape');await page.waitForTimeout(35);await page.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');
  }
  await page.waitForTimeout(750);
  const adapter={outputDir:`${dir}artifacts`,outputPath:name=>`${dir}artifacts/${label}-${phase}-${name}`,attach:async()=>{}};
  const rec=await recorder.stop(adapter,'motion');
  const analysis=analyzeSpatialConstraints(rec,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:2});
  const intermediate=rec.frames.filter(f=>f.elements.child?.rendered&&f.elements.child.visibility!=='hidden'&&f.elements.child.height>1&&f.elements.child.height<reference.child.height*.98);
  const distinct=[];for(const f of intermediate){if(!distinct.some(h=>Math.abs(h-f.elements.child.height)<=1))distinct.push(f.elements.child.height);}
  row.phases.push({phase,actionAt,firstTime:rec.frames[0].time,lastTime:rec.frames.at(-1).time,frames:rec.frames.length,analysis,intermediateCount:intermediate.length,distinctIntermediateHeights:distinct,maxHeight:Math.max(...rec.frames.map(f=>f.elements.child?.height??0)),maxAnimations:Math.max(...rec.frames.map(f=>f.elements.child?.animations??0)),finalFocus:await page.evaluate(()=>({text:document.activeElement?.textContent,id:document.activeElement?.id})),finalVisible:await page.getByTestId('child').isVisible()});
 }
 row.video=await page.video().path();await context.close();results.push(row);
 }
}finally{await browser.close();}
await writeFile(`${dir}motion-analysis-standard.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify(results.map(r=>({reduced:r.reduced,video:r.video,phases:r.phases.map(p=>({phase:p.phase,sampling:p.analysis.samplingAdequate,violations:p.analysis.violations.length,maxGap:p.analysis.maxFrameGapMs,intermediate:p.distinctIntermediateHeights.length,maxHeight:p.maxHeight}))})),null,2));
