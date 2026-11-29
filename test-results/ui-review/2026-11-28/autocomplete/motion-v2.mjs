import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from '@playwright/test';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir='test-results/ui-review/2026-11-28/autocomplete';const url='http://127.0.0.1:6206/'+dir+'/harness.html';
const b=await chromium.launch();const reports=[];
for (const reducedMotion of ['no-preference','reduce']){
 const context=await b.newContext({viewport:{width:900,height:700},reducedMotion,recordVideo:{dir:`${dir}/video`,size:{width:900,height:700}}});const p=await context.newPage();
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url);await p.locator('[data-harness-version="autocomplete-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
 const selectors={field:'[data-md3-field-container]',root:'[data-testid=ac-root]',sentinel:'[data-testid=sentinel]',positioner:'div:has(> [data-md3-autocomplete-popup])',popup:'[data-md3-autocomplete-popup]',body:'[data-md3-menu-item-body]',row:'[role=option]'};
 const adapter={outputDir:`${dir}/raw`,outputPath:(s)=>`${dir}/raw/${s}`,attach:async()=>{}};
 const start=await p.evaluate(()=>performance.now());
 let rec=await recordMotion(p,selectors);await p.getByRole('combobox').click();await p.waitForTimeout(750);const entry=await rec.stop(adapter,`motion-v2-${reducedMotion}-entry`);
 const settled=await p.evaluate(()=>{const get=s=>{const n=document.querySelector(s);const r=n.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,offsetHeight:n.offsetHeight,style:{fontSize:getComputedStyle(n).fontSize,lineHeight:getComputedStyle(n).lineHeight,background:getComputedStyle(n).backgroundColor,borderRadius:getComputedStyle(n).borderRadius}};};return{popup:get('[data-md3-autocomplete-popup]'),pos:get('div:has(> [data-md3-autocomplete-popup])'),field:get('[data-md3-field-container]'),body:get('[data-md3-menu-item-body]'),row:get('[role=option]')};});
 const H=settled.pos.height;
 const rules=[{id:'ACQ08-fixed-width',kind:'relative',target:'popup',other:'field',metric:'width',min:0,max:0},{id:'ACQ08-anchor-x',kind:'relative',target:'popup',other:'positioner',metric:'x',min:0,max:0},{id:'ACQ08-source-gap',kind:'gap',target:'field',other:'popup',axis:'y',min:0,max:(settled.pos.y-settled.field.y-settled.field.height)*1.05},{id:'ACQ08-height-envelope',kind:'range',target:'popup',metric:'height',min:0.001*H,max:1.05*H},{id:'ACQ08-viewport',kind:'containment',target:'popup',boundary:'viewport'},{id:'ACQ08-body-natural-height',kind:'range',target:'body',metric:'height',min:settled.body.offsetHeight-1,max:settled.body.offsetHeight+1}];
 const options={tolerancePx:0.5,maxFrameGapMs:50,minSamples:reducedMotion==='reduce'?2:8};
 const analyze=data=>{const analysis=analyzeSpatialConstraints(data,rules,options);const heights=data.frames.filter(f=>f.elements.popup).map(f=>({t:f.time,height:f.elements.popup.height,opacity:f.elements.popup.opacity,bodyHeight:f.elements.body?.height}));const intermediate=heights.filter(f=>f.height>H*.02&&f.height<H*.98);const stable=name=>{const x=data.frames.filter(f=>f.elements[name]).map(f=>f.elements[name]);return{widthRange:Math.max(...x.map(r=>r.width))-Math.min(...x.map(r=>r.width)),xRange:Math.max(...x.map(r=>r.x))-Math.min(...x.map(r=>r.x)),yRange:Math.max(...x.map(r=>r.y))-Math.min(...x.map(r=>r.y))};};return{analysis,heights,intermediateCount:intermediate.length,distinctIntermediateHeights:new Set(intermediate.map(f=>f.height.toFixed(2))).size,field:stable('field'),sentinel:stable('sentinel')};};
 rec=await recordMotion(p,selectors);const closeAt=await p.evaluate(()=>performance.now());await p.keyboard.press('Escape');await p.waitForTimeout(750);const exit=await rec.stop(adapter,`motion-v2-${reducedMotion}-exit`);
 rec=await recordMotion(p,selectors);await p.getByRole('combobox').click();await p.waitForTimeout(35);await p.keyboard.press('Escape');await p.waitForTimeout(30);await p.getByRole('combobox').click();await p.waitForTimeout(650);const interrupted=await rec.stop(adapter,`motion-v2-${reducedMotion}-interrupted`);
 const info={reducedMotion,version:b.version(),start,closeAt,end:await p.evaluate(()=>performance.now()),settled,rules,options,entry:analyze(entry),exit:analyze(exit),interrupted:analyze(interrupted),finalExpanded:await p.getByRole('combobox').getAttribute('aria-expanded'),errors};
 const video=p.video();await context.close();info.video=await video.path();reports.push(info);console.log(JSON.stringify({reducedMotion,entry:info.entry.analysis,entryIntermediate:info.entry.distinctIntermediateHeights,exit:info.exit.analysis,exitIntermediate:info.exit.distinctIntermediateHeights,interrupted:info.interrupted.analysis,settled,video:info.video}));
}
await b.close();await fs.writeFile(`${dir}/raw/motion-v2-summary.json`,JSON.stringify(reports,null,2));
