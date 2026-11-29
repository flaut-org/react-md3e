import { chromium } from 'playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
import fs from 'node:fs/promises';
import path from 'node:path';
const dir='test-results/ui-review/2026-11-28/date-range-picker';const browser=await chromium.launch({headless:true});
const out=[];for(const reducedMotion of['no-preference','reduce']){
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion,recordVideo:{dir:`${dir}/video-clean`,size:{width:1440,height:1000}}});const page=await context.newPage();
await page.goto(`http://127.0.0.1:6206/${dir}/harness-v5.html?empty`,{waitUntil:'networkidle'});await page.waitForTimeout(200);
const targets={surface:'[data-picker-modal]',header:'[data-picker-header]',actions:'[data-picker-actions]',input:'[data-picker-input]',current:'[data-calendar-current]'};
const rules=[{id:'surface-viewport',target:'surface',kind:'containment',boundary:'viewport'},{id:'header-surface',target:'header',kind:'containment',boundary:'surface'},{id:'actions-surface',target:'actions',kind:'containment',boundary:'surface'}];
const adapter={outputDir:dir,outputPath:n=>path.join(dir,n),attach:async()=>{}};
async function run(name,action){const record=await recordMotion(page,targets,240);await page.waitForTimeout(50);const wall=new Date().toISOString();const perf=await page.evaluate(()=>performance.now());await action();await page.waitForTimeout(850);const data=await record.stop(adapter,`clean-${reducedMotion}-${name}`);const analysis=analyzeSpatialConstraints(data,rules,{maxFrameGapMs:100,minSamples:2,tolerancePx:.5});out.push({name,reducedMotion,wall,perf,analysis,poses:Object.fromEntries(Object.keys(targets).map(k=>{const es=data.frames.map(f=>f.elements[k]).filter(e=>e?.rendered);return[k,{samples:es.length,geometries:new Set(es.map(e=>[e.x,e.y,e.width,e.height].map(v=>v.toFixed(3)).join(','))).size,opacities:new Set(es.map(e=>e.opacity.toFixed(3))).size}]}))});}
await run('entry',()=>page.locator('#picker-host [aria-haspopup="dialog"]').click());await run('input',()=>page.getByRole('button',{name:'Switch to text input'}).click());await run('calendar',()=>page.getByRole('button',{name:'Switch to calendar'}).click());await run('window',()=>page.getByRole('button',{name:'Next months'}).click());await run('exit',()=>page.getByRole('button',{name:'Cancel',exact:true}).click());
const video=page.video();await context.close();await video.saveAs(`${dir}/clean-${reducedMotion}-native.webm`);
}await browser.close();await fs.writeFile(`${dir}/clean-motion-summary.json`,JSON.stringify(out,null,2));console.log(JSON.stringify(out.map(r=>({name:r.name,mode:r.reducedMotion,adequate:r.analysis.samplingAdequate,maxGap:r.analysis.maxFrameGapMs,violations:r.analysis.violations.length,poses:r.poses})),null,2));
