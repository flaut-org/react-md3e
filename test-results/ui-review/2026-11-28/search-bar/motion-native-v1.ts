import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=fileURLToPath(new URL('./artifacts/',import.meta.url));
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/harness.html';
const results:any={startedAt:new Date().toISOString(),runs:[],controls:[],console:[]};
const check=(browser:string,name:string,pass:boolean,detail:any)=>{results.controls.push({browser,name,status:pass?'PASS':'FAIL',detail});console.log(browser,pass?'PASS':'FAIL',name);};
const save=async()=>writeFile(join(dir,'motion-native-v1.json'),JSON.stringify(results,null,2));
for(const [name,type] of Object.entries({chromium,firefox,webkit})) {
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-search-bar'}}:{})});
 try {
  for(const preference of ['no-preference','reduce'] as const) {
   for(const scheme of ['standard','expressive']) {
    const label=`${name}-${preference}-${scheme}`;
    const started=Date.now();
    const context=await browser.newContext({viewport:{width:1000,height:850},deviceScaleFactor:1,reducedMotion:preference,recordVideo:{dir:join(dir,'motion-videos'),size:{width:1000,height:850}}});
    const page=await context.newPage();
    page.on('pageerror',e=>results.console.push({label,text:e.message}));
    await page.goto(`${base}?scheme=${scheme}`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
    await page.mouse.move(900,10);await page.locator('#before').focus();await page.waitForTimeout(350);
    const ref=await page.locator('#main-bar').boundingBox();
    const relative=await page.evaluate(()=>document.querySelector('#neighbor')!.getBoundingClientRect().y-document.querySelector('#main-bar')!.getBoundingClientRect().y);
    const motion=await recordMotion(page,{bar:'#main-bar',input:'#main-input',clear:'#main-bar [data-md3-search-clear]',neighbor:'#neighbor'},360);
    await page.evaluate(()=>{
      const samples:any[]=[];let running=true;let raf=0;
      const sample=()=>{const root=document.querySelector('#main-bar')!;const s=getComputedStyle(root);samples.push({time:performance.now(),shadow:s.boxShadow,bg:s.backgroundColor,animations:root.getAnimations({subtree:true}).map(a=>({type:a.constructor.name,time:a.currentTime,playState:a.playState})),ripples:Array.from(root.querySelectorAll('[data-md3-ripple]')).map(n=>({opacity:getComputedStyle(n).opacity,transform:getComputedStyle(n).transform}))});if(running){raf=requestAnimationFrame(sample);}};
      sample();(window as any).stopAppearance=()=>{running=false;cancelAnimationFrame(raf);sample();return samples;};
    });
    await page.waitForTimeout(80);
    const focusVideoSecond=(Date.now()-started)/1000;
    await page.keyboard.press('Tab');await page.waitForTimeout(350);
    await page.keyboard.press('Tab');await page.keyboard.down('Space');await page.waitForTimeout(160);await page.keyboard.up('Space');await page.waitForTimeout(100);
    await page.keyboard.type('Rapid');await page.waitForTimeout(100);await page.locator('#main-bar [data-md3-search-clear]').click();await page.keyboard.type('Again');await page.waitForTimeout(250);
    const appearance=await page.evaluate(()=>(window as any).stopAppearance());
    const adapter:any={outputDir:dir,outputPath:(n:string)=>join(dir,n),attach:async()=>{}};
    const data=await motion.stop(adapter,`${label}-geometry`);
    const rules:any[]=[...(['x','y','width','height'] as const).map(metric=>({id:`SB-M1-root-${metric}`,kind:'range',target:'bar',metric,min:ref![metric],max:ref![metric]})),{id:'SB-M1-input-contained',kind:'containment',target:'input',boundary:'bar'},{id:'SB-M1-clear-contained',kind:'containment',target:'clear',boundary:'bar'},{id:'SB-M1-input-clear-no-overlap',kind:'gap',target:'input',other:'clear',axis:'x',min:0,max:360},{id:'SB-M1-neighbor-stable',kind:'relative',target:'neighbor',other:'bar',metric:'y',min:relative,max:relative}];
    const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,minSamples:10,maxFrameGapMs:50});
    await writeFile(join(dir,`${label}-appearance.json`),JSON.stringify(appearance,null,2));
    const shadows=Array.from(new Set(appearance.map((s:any)=>s.shadow)));
    const intermediate=appearance.filter((s:any)=>s.shadow!=='none'&&s.shadow!==appearance.at(-1)?.shadow);
    const value=await page.locator('#main-input').inputValue();
    const video=page.video();await context.close();
    const row={label,preference,scheme,browser:name,spatial,sampleCount:data.frames.length,shadows,intermediateAppearanceCount:intermediate.length,runningAnimationSamples:appearance.filter((s:any)=>s.animations.some((a:any)=>a.playState==='running')).length,videoPath:await video!.path(),focusVideoSecond,finalValue:value,appearancePath:`artifacts/${label}-appearance.json`,geometryPath:`artifacts/${label}-geometry.json`};
    results.runs.push(row);console.log(label,JSON.stringify({spatial:spatial.samplingAdequate,violations:spatial.violations.length,maxGap:spatial.maxFrameGapMs,shadows:shadows.length,intermediate:intermediate.length,finalValue:value}));await save();
   }
  }
  const context=await browser.newContext({viewport:{width:1000,height:850}});const page=await context.newPage();
  await page.goto(`${base}?case=hidden`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();
  await page.locator('#hidden-root input').click();await page.keyboard.press('End');await page.keyboard.type(' EDIT');
  check(name,'hidden-root remains pointer-editable despite hidden=true',await page.locator('#hidden-root input').inputValue()==='Should be hidden EDIT',{expected:'hidden root should not present an editing target',actual:await page.locator('#hidden-root input').inputValue(),hidden:await page.locator('#hidden-root').getAttribute('hidden'),ariaSnapshot:await page.locator('main').ariaSnapshot(),classification:'Evidence of confirmed SB-I3 defect; PASS means successful reproduction, not correctness'});
  await page.screenshot({path:join(dir,`${name}-hidden-edited.png`),fullPage:true});
  await page.goto(base);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();
  await page.locator('#main-bar').click({position:{x:6,y:28}});await page.keyboard.press('Tab');
  const pointerFirst={active:await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'))};
  await page.keyboard.press('Space');
  check(name,'fresh pointer entry then Tab/Space clear',await page.locator('#main-input').inputValue()===''&&await page.locator('#main-input').evaluate(n=>n===document.activeElement),{pointerFirst,value:await page.locator('#main-input').inputValue(),logs:await page.evaluate(()=>(window as any).qaLog)});
  if(name==='webkit') {
   await page.evaluate(()=>{const box=document.createElement('div');box.id='native-tab-control';box.innerHTML='<input id="n-before" aria-label="native before"><button id="n-button">Native button</button><input id="n-after" aria-label="native after">';document.querySelector('main')!.prepend(box);});
   await page.locator('#n-before').focus();await page.keyboard.press('Tab');const ordinary=await page.evaluate(()=>document.activeElement?.id);
   await page.locator('#n-before').focus();await page.keyboard.press('Alt+Tab');const alternate=await page.evaluate(()=>document.activeElement?.id);
   await page.locator('#before').focus();const path=[];for(let i=0;i<5;i++){await page.keyboard.press('Alt+Tab');path.push(await page.evaluate(()=>document.activeElement?.id||document.activeElement?.getAttribute('aria-label')));}
   check(name,'WebKit native ordinaryTab and OptionTab control',ordinary==='n-after'&&alternate==='n-button',{ordinary,alternate,optionTabProductPath:path});
  }
  for(const mode of ['light','dark']) {
   await page.goto(`${base}?mode=${mode}`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();await page.mouse.move(900,10);await page.waitForTimeout(350);
   const colors=await page.locator('#main-bar').evaluate(n=>{const s=getComputedStyle(n);const input=getComputedStyle(n.querySelector('input')!);const p=getComputedStyle(n.querySelector('input')!,'::placeholder');return{background:s.backgroundColor,text:input.color,placeholder:p.color,secondary:s.getPropertyValue('--md-sys-color-secondary'),surface:s.getPropertyValue('--md-sys-color-surface-container-high'),onSurface:s.getPropertyValue('--md-sys-color-on-surface')};});
   results.controls.push({browser:name,name:`${mode} computed color evidence`,status:'OBSERVED',detail:colors});
  }
  await page.emulateMedia({forcedColors:'active'});await page.evaluate(()=>{const d=document.createElement('div');d.innerHTML='<input id="forced-auto" value="Native forced auto"><input id="forced-none" style="forced-color-adjust:none;color:red;background:blue" value="Native forced none">';document.querySelector('main')!.append(d);});await page.locator('#main-input').focus();
  const forced=await page.evaluate(()=>{const read=(q:string)=>{const s=getComputedStyle(document.querySelector(q)!);return{color:s.color,background:s.backgroundColor,outline:s.outline,adjust:s.forcedColorAdjust};};return{media:matchMedia('(forced-colors:active)').matches,supports:CSS.supports('forced-color-adjust','none'),root:read('#main-bar'),auto:read('#forced-auto'),none:read('#forced-none')};});
  results.controls.push({browser:name,name:'forced colors native capability control',status:forced.supports?'OBSERVED':'UNVERIFIED',detail:forced});await page.screenshot({path:join(dir,`${name}-forced-colors.png`),fullPage:true});
  await context.close();
 } finally {await browser.close();}
}
const browser=await chromium.launch({headless:true});try {
 const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:700},deviceScaleFactor:1});const page=await context.newPage();await page.goto(`${base}?case=stress&width=320&dir=rtl&mode=dark`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();
 const viewport=await page.evaluate(()=>({inner:innerWidth,client:document.documentElement.clientWidth,touch:navigator.maxTouchPoints}));
 await page.locator('#stress-bar input').tap();await page.locator('#stress-bar [data-md3-search-clear]').tap();await page.keyboard.type('Touch query');await page.locator('#stress-bar #trail').tap();
 check('chromium-touch','actual emulated touch clear and trailing action',viewport.inner===390&&viewport.client===390&&await page.locator('#stress-bar input').inputValue()==='Touch query'&&(await page.evaluate(()=>(window as any).qaLog)).some((r:any)=>r.kind==='voice'),{viewport,value:await page.locator('#stress-bar input').inputValue(),logs:await page.evaluate(()=>(window as any).qaLog)});await page.screenshot({path:join(dir,'chromium-touch-rtl.png'),fullPage:true});await context.close();
}finally{await browser.close();}
results.finishedAt=new Date().toISOString();await save();
