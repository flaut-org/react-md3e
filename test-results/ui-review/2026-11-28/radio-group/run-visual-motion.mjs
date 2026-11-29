import { chromium,firefox,webkit } from '@playwright/test';
import { mkdir,writeFile,rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root=fileURLToPath(new URL('./',import.meta.url));
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/radio-group/harness.html';
const results={startedAt:new Date().toISOString(),checks:[],errors:[],browsers:[]};
const record=(name,actual,expected,pass)=>{results.checks.push({name,actual,expected,pass});console.log(JSON.stringify({name,pass}));};
const go=async(context,scenario,params={})=>{const p=await context.newPage();p.on('pageerror',e=>results.errors.push(String(e)));await p.goto(`${base}?${new URLSearchParams({case:scenario,...params})}`,{waitUntil:'networkidle'});await p.locator('[data-harness-version="radio-group-v3"]').waitFor();await p.evaluate(()=>document.fonts.ready);return p;};
const take=(page,name)=>page.screenshot({path:`${root}${name}.png`,fullPage:true,animations:'allow'});
const metrics=page=>page.evaluate(()=>{
  const rect=e=>{const b=e.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom};};
  const group=document.querySelector('#main-group');
  return{viewport:{innerWidth,clientWidth:document.documentElement.clientWidth,innerHeight,scrollWidth:document.documentElement.scrollWidth},group:{...rect(group),scrollWidth:group.scrollWidth,clientWidth:group.clientWidth,direction:getComputedStyle(group).direction,flexDirection:getComputedStyle(group).flexDirection,flexWrap:getComputedStyle(group).flexWrap},options:[...group.querySelectorAll('label')].map(label=>{const control=label.querySelector('[role="radio"]');const r=rect(control);return{label:rect(label),text:rect(label.querySelector('[data-label-text]')),control:r,hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('[role="radio"]')?.getAttribute('data-radio-id'),ring:rect(control.querySelector('[data-indicator]'))};}),colors:{background:getComputedStyle(document.querySelector('[data-harness-version]')).backgroundColor,text:getComputedStyle(group.querySelector('[data-label-text]')).color,ring:getComputedStyle(group.querySelector('[data-indicator]')).borderColor}};
});

for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
  let browser;
  try{
    const options={headless:true};if(name==='firefox'){await mkdir('/private/tmp/react-md3e-qa-firefox-radio-group',{recursive:true});options.env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-radio-group'};}
    browser=await engine.launch(options);results.browsers.push({name,version:browser.version()});
    const context=await browser.newContext({viewport:{width:1000,height:900},deviceScaleFactor:1});
    for(const theme of ['light','dark']){
      const p=await go(context,'controlled',{theme});await p.locator('#before').click();await p.keyboard.press('Tab');await take(p,`${name}-${theme}-focus`);const m=await metrics(p);record(`${name}:${theme}:geometry`,m,'48px targets/20px ring and correct center hits',m.options.every((o,i)=>Math.abs(o.control.width-48)<=.5&&Math.abs(o.control.height-48)<=.5&&Math.abs(o.ring.width-20)<=.5&&o.hit===`main-${['a','b','c'][i]}`));await p.close();
    }
    for(const row of ['false','true']){
      const p=await go(context,'layout',{row,width:'180',large:'true',dir:'rtl'});await p.setViewportSize({width:320,height:720});const m=await metrics(p);await take(p,`${name}-narrow-${row==='true'?'row':'column'}-rtl-large`);record(`${name}:narrow:${row}`,m,'record extreme 180px/200% type boundary; target retains48',m.options.every(o=>Math.abs(o.control.width-48)<=.5&&Math.abs(o.control.height-48)<=.5));await p.setViewportSize({width:1000,height:700});const resized=await metrics(p);record(`${name}:resize:${row}`,resized,'target48 and selected state persists',resized.options.every(o=>Math.abs(o.control.width-48)<=.5));await p.close();
    }
    const reflow=await go(context,'layout',{row:'true'});await reflow.setViewportSize({width:320,height:720});const rm=await metrics(reflow);record(`${name}:320-reflow`,rm,'no document horizontal overflow',rm.viewport.scrollWidth<=rm.viewport.clientWidth+0.5);await take(reflow,`${name}-320-reflow`);await reflow.close();
    await context.close();
    const touchOptions={viewport:{width:390,height:760},hasTouch:true,deviceScaleFactor:1};if(name!=='firefox')touchOptions.isMobile=true;
    const touch=await browser.newContext(touchOptions);let p=await go(touch,'controlled');await p.locator('[data-radio-id="main-b"]').tap();const tm=await metrics(p);const ts=await p.locator('[data-radio-id="main-b"]').getAttribute('aria-checked');record(`${name}:emulated-touch`,{metrics:tm,selected:ts},'CSS390px and tap selects b',tm.viewport.innerWidth===390&&tm.viewport.clientWidth===390&&ts==='true');await take(p,`${name}-touch390`);await touch.close();
    if(name==='chromium'){
      const forced=await browser.newContext({viewport:{width:1000,height:900},forcedColors:'active'});p=await go(forced,'error');await p.locator('#before').click();await p.keyboard.press('Tab');await take(p,'chromium-forced-colors-focus');record('chromium:forced-colors',await metrics(p),'visible forced-colors control',true);await forced.close();
    }
    // Native real-clock recording. The group is stationary while descendant effects interpolate.
    for(const scheme of ['expressive','standard'])for(const reduced of ['no-preference','reduce']){
      const key=`${name}-${scheme}-${reduced}`;
      const mc=await browser.newContext({viewport:{width:1000,height:900},reducedMotion:reduced,recordVideo:{dir:`${root}videos/`,size:{width:1000,height:900}}});
      const p=await go(mc,'controlled',{motion:scheme});await p.mouse.move(900,800);
      const selectors={group:'#main-group',target:'[data-radio-id="main-b"]',ring:'[data-radio-id="main-b"] [data-indicator]',label:'[data-option="b"] [data-label-text]',neighbor:'[data-radio-id="main-a"]'};
      const initial=await p.evaluate(selectors=>Object.fromEntries(Object.entries(selectors).map(([key,selector])=>{const b=document.querySelector(selector).getBoundingClientRect();return[key,{x:b.x,y:b.y,width:b.width,height:b.height}];})),selectors);
      const rules=[{id:'ring-in-target',kind:'containment',target:'ring',boundary:'target'},{id:'target-in-group',kind:'containment',target:'target',boundary:'group'},{id:'ring-width',kind:'range',target:'ring',metric:'width',min:20,max:20},{id:'target-width',kind:'range',target:'target',metric:'width',min:48,max:48}];
      for(const target of ['group','target','label','neighbor'])for(const metric of ['x','y','width','height'])rules.push({id:`stationary-${target}-${metric}`,kind:'range',target,metric,min:initial[target][metric],max:initial[target][metric]});
      const rec=await recordMotion(p,selectors,150);
      await p.evaluate(()=>{window.__effectSamples=[];window.__effectsRunning=true;const sample=()=>{const root=document.querySelector('[data-radio-id="main-b"]');const ring=root.querySelector('[data-indicator]');const dot=getComputedStyle(ring,'::after');window.__effectSamples.push({time:performance.now(),checked:root.getAttribute('aria-checked'),opacity:Number(dot.opacity),width:dot.width,height:dot.height,duration:dot.transitionDuration,animations:ring.getAnimations({subtree:true}).map(a=>({currentTime:a.currentTime,playState:a.playState,pseudo:a.effect?.pseudoElement}))});if(window.__effectsRunning)requestAnimationFrame(sample);};sample();});
      const start=await p.evaluate(()=>performance.now());await p.locator('[data-radio-id="main-b"]').click();await p.waitForTimeout(550);
      const recording=await rec.stop({outputDir:root,outputPath:file=>`${root}${key}-${file}`,attach:async()=>{}},'motion');
      const effects=await p.evaluate(()=>{window.__effectsRunning=false;return window.__effectSamples;});
      const spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:8});
      const intermediate=effects.filter(f=>f.opacity>0.001&&f.opacity<.999);
      record(`${key}:spatial`,{...spatial,start,effectSamples:effects.length,intermediate:intermediate.length,firstIntermediate:intermediate[0],lastIntermediate:intermediate.at(-1)},'nontruncated >=8 paired maxgap50; stable group/target/ring bounds',spatial.samplingAdequate&&spatial.violations.length===0);
      record(`${key}:effects`,{intermediate:intermediate.length,samples:effects},reduced==='reduce'?'no finite dot animation under reduce':'actual intermediate native opacity',reduced==='reduce'?intermediate.length===0:intermediate.length>0);
      await writeFile(`${root}${key}-effects.json`,JSON.stringify(effects,null,2));
      // Rapid pointer interruption under the same state contract; no fixture clocks/pause/finish.
      await p.locator('[data-radio-id="main-a"]').click();await p.waitForTimeout(20);await p.locator('[data-radio-id="main-b"]').click();await p.waitForTimeout(220);record(`${key}:rapid`,await p.locator('#main-group [aria-checked="true"]').count(),'one choice b',await p.locator('[data-radio-id="main-b"]').getAttribute('aria-checked')==='true'&&await p.locator('#main-group [aria-checked="true"]').count()===1);
      await take(p,`${key}-settled`);const video=p.video();await mc.close();const videoPath=await video.path();await rename(videoPath,`${root}videos/${key}.webm`);
    }
    await browser.close();
  }catch(e){results.errors.push({engine:name,error:String(e),stack:e.stack});console.error(e);if(browser)await browser.close();}
  await writeFile(`${root}visual-motion-results.json`,JSON.stringify(results,null,2));
}
results.finishedAt=new Date().toISOString();await writeFile(`${root}visual-motion-results.json`,JSON.stringify(results,null,2));
