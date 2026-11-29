import { chromium, firefox, webkit } from 'playwright-core';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.resolve('test-results/ui-review/2026-11-28/tab');
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab/harness-v3.html?scene=interop';
await mkdir('/private/tmp/react-md3e-qa-firefox-tab',{recursive:true});
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab'}}:{})});
 const page=await browser.newPage({viewport:{width:980,height:820},deviceScaleFactor:1});const consoleLog=[];
 page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleLog.push({type:m.type(),text:m.text()});});page.on('pageerror',e=>consoleLog.push({type:'pageerror',text:e.message}));
 try{
  await page.goto(url);await page.locator('[data-harness-version="tab-v3"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(300);
  const get=()=>page.evaluate(()=>({version:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),events:window.qa.events,tabs:[...document.querySelectorAll('[role=tab]')].map(n=>{const s=getComputedStyle(n);const state=getComputedStyle(n,'::before');return {id:n.id,hidden:n.hidden,selected:n.getAttribute('aria-selected'),ariaDisabled:n.getAttribute('aria-disabled'),matchesDisabled:n.matches(':disabled'),nativeDisabled:n.disabled,rect:n.getBoundingClientRect().toJSON(),clientRects:n.getClientRects().length,color:s.color,cursor:s.cursor,stateOpacity:state.opacity,ink:n.querySelectorAll('[data-md3-ripple-ink]').length,marker:s.getPropertyValue('--consumer-marker')};}),native:['interop-hidden-native','interop-native-disabled','interop-legend'].map(id=>{const n=document.getElementById(id);const s=getComputedStyle(n);return {id,disabled:n.matches(':disabled'),hidden:n.hidden,rect:n.getBoundingClientRect().toJSON(),display:s.display,color:s.color,cursor:s.cursor};})}));
  const initial=await get();const ax=await page.locator('#interop-form').ariaSnapshot();
  const hidden=await page.locator('#interop-hidden-tab').boundingBox();await page.mouse.click(hidden.x+hidden.width/2,hidden.y+hidden.height/2);const hiddenClicked=await get();
  const inherited=await page.locator('#interop-inherited-b').boundingBox();await page.mouse.move(inherited.x+inherited.width/2,inherited.y+inherited.height/2);await page.waitForTimeout(180);const hover=await get();
  await page.mouse.down();await page.waitForTimeout(160);const pressed=await get();
  await page.screenshot({path:path.join(dir,`${name}-interop-inherited-disabled-press.png`),animations:'allow'});await page.mouse.up();await page.waitForTimeout(350);const released=await get();
  await page.locator('#interop-legend').click();const legend=await get();
  await page.screenshot({path:path.join(dir,`${name}-interop-hidden-confirmation.png`),animations:'allow'});
  await writeFile(path.join(dir,`${name}-interop-investigation.json`),JSON.stringify({name,version:browser.version(),url,at:new Date().toISOString(),initial,ax,hiddenClicked,hover,pressed,released,legend,console:consoleLog},null,2));
  console.log(JSON.stringify({name,hidden:initial.tabs.find(t=>t.id==='interop-hidden-tab'),inherited:initial.tabs.find(t=>t.id==='interop-inherited-b'),pressed:pressed.tabs.find(t=>t.id==='interop-inherited-b'),events:released.events,console:consoleLog}));
 }finally{await browser.close();}
}

// Preserve the original reduced recording with a51.5ms gap; fresh same-contract control, no screenshots during capture.
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:900,height:560},deviceScaleFactor:1,reducedMotion:'reduce',recordVideo:{dir:path.join(dir,'videos'),size:{width:900,height:560}}});
const page=await context.newPage();
try{
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab/harness-v2.html?scene=motion&width=720');await page.locator('[data-harness-version="tab-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);
 const targets={row:'#motion-list',tab:'#motion-a',label:'#motion-a [data-md3-tab-label]',focus:'#motion-a [data-md3-tab-focus-ring]',indicator:'#motion-list>[data-md3-tab-indicator]'};
 await page.locator('#motion-before').focus();const recorder=await recordMotion(page,targets,240);await page.keyboard.press('Tab');await page.waitForTimeout(650);await page.locator('#motion-b').click();await page.waitForTimeout(90);await page.locator('#motion-c').click();await page.waitForTimeout(90);await page.locator('#motion-b').click();await page.waitForTimeout(650);
 const adapter={outputDir:dir,outputPath:n=>path.join(dir,n),attach:async()=>{}};const recording=await recorder.stop(adapter,'chromium-reduced-control-motion');
 const rules=[{id:'TAB-08-label-contained',kind:'containment',target:'label',boundary:'tab'},{id:'TAB-08-focus-contained',kind:'containment',target:'focus',boundary:'tab'},{id:'TAB-09-indicator-contained',kind:'containment',target:'indicator',boundary:'row'},{id:'TAB-09-indicator-bottom',kind:'attachment',target:'indicator',boundary:'row',edge:'bottom'},{id:'TAB-09-indicator-height',kind:'range',target:'indicator',metric:'height',min:3,max:3}];
 const first=recording.frames[0].elements;for(const metric of ['x','y','width','height'])for(const target of ['tab','label'])rules.push({id:`TAB-08-${target}-${metric}`,kind:'range',target,metric,min:first[target][metric],max:first[target][metric]});
 const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:3});const video=page.video();await context.close();const videoPath=await video.path();
 await writeFile(path.join(dir,'chromium-reduced-control.json'),JSON.stringify({at:new Date().toISOString(),analysis,frames:recording.frames.length,video:path.relative(process.cwd(),videoPath)},null,2));console.log(JSON.stringify({reducedControl:analysis,video:videoPath}));
}finally{await browser.close();}
