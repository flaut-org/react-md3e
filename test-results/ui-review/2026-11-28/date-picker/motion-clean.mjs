import { chromium } from 'playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const runDir=path.join(dir,'motion-clean');await mkdir(runDir,{recursive:true});const videoDir=path.join(runDir,'native-video');await mkdir(videoDir,{recursive:true});
const browser=await chromium.launch({headless:true});
const output=[];
const adapter={outputDir:runDir,outputPath:name=>path.join(runDir,name),attach:async()=>{}};
const selectors={panel:'[data-picker-mode]',header:'[data-picker-header]',calendar:'[data-md3-calendar]',actions:'[data-picker-actions]',field:'#date-form [data-md3-text-field]',label:'#date-form [data-md3-field-label]',input:'[data-picker-input]'};
for(const reduced of [false,true]){
  const name=reduced?'reduced':'normal';
  const c=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:videoDir,size:{width:1280,height:900}}});
  const page=await c.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness.html?empty=true');
  await page.locator('[data-harness-version="date-picker-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);
  const gate=await page.evaluate(()=>({overlay:!!document.querySelector('vite-error-overlay'),marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),vw:innerWidth,dw:document.documentElement.clientWidth,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches}));
  if(gate.overlay||gate.vw!==1280){throw new Error('bad fixture');}
  const label=await page.locator('#date-form [data-md3-field-label]').boundingBox();
  const rules=[
    {id:'panel-viewport',kind:'containment',target:'panel',boundary:'viewport'},
    {id:'header-panel',kind:'containment',target:'header',boundary:'panel'},
    {id:'calendar-panel',kind:'containment',target:'calendar',boundary:'panel'},
    {id:'actions-panel',kind:'containment',target:'actions',boundary:'panel'},
    {id:'label-x-fixed',kind:'range',target:'label',metric:'x',min:label.x,max:label.x},
    {id:'label-y-fixed',kind:'range',target:'label',metric:'y',min:label.y,max:label.y},
  ];
  const options={tolerancePx:.5,maxFrameGapMs:50,minSamples:3};
  const start=await page.evaluate(()=>performance.now());
  let recorder=await recordMotion(page,selectors);
  await page.locator('[aria-haspopup="dialog"]').click();await page.waitForTimeout(900);
  let r=await recorder.stop(adapter,`${name}-entry`);let assertion;
  try{expectSpatialConstraints(r,rules,options);assertion='PASS';}catch(e){assertion=String(e);}
  const final=r.frames.findLast(f=>f.elements.panel)?.elements.panel;
  const intermediate=r.frames.filter(f=>f.elements.panel&&f.elements.panel.rendered&&(Math.abs(f.elements.panel.x-final.x)>.5||Math.abs(f.elements.panel.y-final.y)>.5||Math.abs(f.elements.panel.width-final.width)>.5||f.elements.panel.opacity>0&&f.elements.panel.opacity<1));
  output.push({name,transition:'entry',start,gate,assertion,spatial:analyzeSpatialConstraints(r,rules,options),frames:r.frames.length,intermediatePoses:intermediate.map(f=>({time:f.time,panel:f.elements.panel})),errors});
  const modeRules=rules.slice(0,2).concat(rules[3]);
  recorder=await recordMotion(page,selectors);
  const modeStart=await page.evaluate(()=>performance.now());
  await page.getByRole('button',{name:'Switch to text input'}).click();await page.waitForTimeout(700);
  r=await recorder.stop(adapter,`${name}-input-mode`);
  let modeAssertion;
  try{expectSpatialConstraints(r,modeRules,options);modeAssertion='PASS';}catch(e){modeAssertion=String(e);}
  output.push({name,transition:'input-mode',start:modeStart,assertion:modeAssertion,spatial:analyzeSpatialConstraints(r,modeRules,options),frames:r.frames.length,active:await page.evaluate(()=>document.activeElement?.outerHTML)});
  await page.getByRole('button',{name:'Switch to calendar'}).click();await page.waitForTimeout(600);
  recorder=await recordMotion(page,selectors);
  const exitStart=await page.evaluate(()=>performance.now());
  await page.keyboard.press('Escape');await page.waitForTimeout(600);
  r=await recorder.stop(adapter,`${name}-exit`);
  // Disappearance is allowed; record adequacy separately rather than claiming missing-pair PASS.
  output.push({name,transition:'exit',start:exitStart,spatial:analyzeSpatialConstraints(r,rules,options),frames:r.frames.length,active:await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'))});
  recorder=await recordMotion(page,selectors);
  await page.locator('[aria-haspopup="dialog"]').click();
  let running=false;
  if(!reduced){try{await page.waitForFunction(()=>!!document.querySelector('[data-picker-mode]')?.getAnimations({subtree:true}).some(a=>a.playState==='running'),null,{timeout:2000});running=true;}catch{}}
  await page.keyboard.press('Escape');await page.waitForTimeout(500);
  await page.locator('[aria-haspopup="dialog"]').click();await page.waitForTimeout(500);
  r=await recorder.stop(adapter,`${name}-rapid`);
  output.push({name,transition:'rapid',entryWasRunning:running,spatial:analyzeSpatialConstraints(r,rules,options),frames:r.frames.length,expanded:await page.locator('[aria-haspopup="dialog"]').getAttribute('aria-expanded'),events:await page.evaluate(()=>window.__events)});
  const video=page.video();
  const timeline=await page.evaluate(()=>({now:performance.now(),origin:performance.timeOrigin}));
  await c.close();const videoPath=await video.path();
  await writeFile(path.join(runDir,`${name}-video-timeline.json`),JSON.stringify({name,start,timeline,videoPath,transitionStarts:output.filter(o=>o.name===name).map(o=>({transition:o.transition,start:o.start}))},null,2));
}
await browser.close();
await writeFile(path.join(runDir,'motion-results.json'),JSON.stringify(output,null,2));
console.log(JSON.stringify(output.map(({name,transition,assertion,spatial,intermediatePoses,entryWasRunning})=>({name,transition,assertion,maxGap:spatial.maxFrameGapMs,coverage:spatial.coverage,violations:spatial.violations.length,samplingAdequate:spatial.samplingAdequate,intermediatePoses:intermediatePoses?.length,entryWasRunning})),null,2));
