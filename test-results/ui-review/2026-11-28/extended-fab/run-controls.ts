import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir=path.resolve('test-results/ui-review/2026-11-28/extended-fab');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/harness-v2.html';
const result:any={startedAt:new Date().toISOString(),runs:[]};
const adapter:any={outputDir:dir,outputPath:(f:string)=>path.join(dir,f),attach:async()=>{}};
const scan=async(page:any,name:string)=>{const r=await new AxeBuilder({page}).analyze();await writeFile(path.join(dir,name+'.json'),JSON.stringify(r,null,2));return {violations:r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))};};
for(const [engine,type] of Object.entries({chromium,firefox,webkit})) {
  const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-extended-fab'}}:{});
  const ctx=await browser.newContext({viewport:{width:1100,height:850},recordVideo:{dir:path.join(dir,'motion-videos'),size:{width:1100,height:850}}});
  const page=await ctx.newPage();const run:any={engine,version:browser.version(),errors:[]};
  page.on('pageerror',e=>run.errors.push(String(e)));
  await page.goto(base,{waitUntil:'networkidle'});await page.locator('[data-harness-version="2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
  run.axeLight=await scan(page,`${engine}-v2-axe-light`);
  await page.locator('#motion-small').click();
  await page.waitForTimeout(400);
  const targets={surface:'#motion-small',icon:'#motion-small > [data-md3-icon="start"]',label:'#motion-small [data-md3-extended-fab-label]',parent:'#parent-small'};
  const rules:any[]=[{id:'EF-10-surface-contained',kind:'containment',target:'surface',boundary:'parent'},{id:'EF-10-icon-contained',kind:'containment',target:'icon',boundary:'surface'},{id:'EF-10-height',kind:'range',target:'surface',metric:'height',min:56,max:56},{id:'EF-10-icon-width',kind:'range',target:'icon',metric:'width',min:24,max:24}];
  for(const direction of ['collapse','expand']) {
    const recorder=await recordMotion(page,targets,240);
    await page.locator('#toggle-preserve-focus').click();
    await page.waitForTimeout(850);
    const raw=await recorder.stop(adapter,`${engine}-native-control-${direction}`);
    const spatial=analyzeSpatialConstraints(raw,rules,{tolerancePx:0.75,maxFrameGapMs:60,minSamples:3});
    const widths=raw.frames.map(f=>({t:f.time,w:f.elements.surface?.width,o:f.elements.label?.opacity,focus:f.activeElement}));
    run[direction]={spatial,widths,focus:await page.evaluate(()=>document.activeElement?.id),name:await page.locator('#motion-small').ariaSnapshot()};
  }
  run.axeExpandedAfter=await scan(page,`${engine}-v2-axe-expanded`);
  await page.screenshot({path:path.join(dir,`${engine}-v2-action-focus.png`)});
  const action=page.locator('#motion-small');
  await action.hover();await page.waitForTimeout(400);
  const baseline=await action.evaluate((n:HTMLElement)=>({rect:n.getBoundingClientRect().toJSON(),corner:getComputedStyle(n).borderRadius,shadow:getComputedStyle(n).boxShadow}));
  const box=await action.boundingBox();await page.mouse.move(box!.x+10,box!.y+10);await page.mouse.down();await page.waitForTimeout(150);
  await page.screenshot({path:path.join(dir,`${engine}-v2-held-press.png`)});
  const pressed=await action.evaluate((n:HTMLElement)=>({rect:n.getBoundingClientRect().toJSON(),corner:getComputedStyle(n).borderRadius,shadow:getComputedStyle(n).boxShadow,spans:n.querySelectorAll('span').length}));
  await page.mouse.up();await page.waitForTimeout(500);
  run.press={baseline,pressed};
  await page.locator('#no-ripple').scrollIntoViewIfNeeded();const no=await page.locator('#no-ripple').boundingBox();await page.mouse.move(no!.x+10,no!.y+10);await page.mouse.down();await page.waitForTimeout(150);
  run.noRipple=await page.locator('#no-ripple').evaluate(n=>({html:n.innerHTML,animations:n.getAnimations({subtree:true}).map(a=>({state:a.playState,keyframes:a.effect?.getKeyframes?.()}))}));await page.mouse.up();
  await page.locator('#dialog-trigger').click();await page.locator('#popover-trigger').click();await page.locator('#nested-action').waitFor();
  run.axeOverlay=await scan(page,`${engine}-v2-axe-overlay`);
  await page.keyboard.press('Escape');await page.keyboard.press('Escape');
  await page.goto(base+'?mode=dark&dir=rtl',{waitUntil:'networkidle'});await page.locator('[data-harness-version="2"]').waitFor();
  run.axeDark=await scan(page,`${engine}-v2-axe-dark`);
  await page.locator('#toggle').click();await page.waitForTimeout(800);run.axeDarkCollapsed=await scan(page,`${engine}-v2-axe-dark-collapsed`);
  await page.screenshot({path:path.join(dir,`${engine}-v2-dark-collapsed.png`),fullPage:true});
  const video=page.video();await ctx.close();run.video=await video!.path();await browser.close();
  result.runs.push(run);await writeFile(path.join(dir,'control-results.json'),JSON.stringify(result,null,2));console.log(engine,JSON.stringify({axeLight:run.axeLight,axeDark:run.axeDark,axeOverlay:run.axeOverlay,focus:[run.collapse.focus,run.expand.focus]}));
}
const b=await chromium.launch();const p=await b.newPage();
for(const [name,url]of Object.entries({measurement:'https://lh3.googleusercontent.com/9IwzFk5XDN4m9vzImfQxg0mR1AtQJ86eAkPH3xC5h2GPFNLw5Wqd0VWHGgMOUOSFF32Iv3M3ypdaXDq9lJRUf9xBuZXQcPS3iw7oWPLa3zqV_A=s0',typography:'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt'})) {
  try {const response=await p.goto(url);if(name==='measurement'){await writeFile(path.join(dir,'official-measurement-reference.png'),await response!.body());}else{const t=await p.locator('body').innerText();await writeFile(path.join(dir,'androidx-type-scale.kt'),t);result.typeSource=t.split('\n').filter(l=>l.includes('TitleMedium')||l.includes('TitleLarge')||l.includes('HeadlineSmall'));}}
  catch(error){result[name+'Error']=String(error);}
}
await b.close();result.finishedAt=new Date().toISOString();await writeFile(path.join(dir,'control-results.json'),JSON.stringify(result,null,2));
