import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out=resolve('test-results/ui-review/2026-11-28/checkbox');
const result:any={startedAt:new Date().toISOString(),runs:[]};
for(const [engineName,engine] of Object.entries({chromium,firefox,webkit})) {
  for(const reduced of [false,true]) {
    const browser=await engine.launch({headless:true,...(engineName==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-checkbox'}}:{})});
    const key=engineName+'-'+(reduced?'reduced':'normal');
    const videoDir=resolve(out,'video-'+key);await mkdir(videoDir,{recursive:true});
    const context=await browser.newContext({viewport:{width:900,height:700},reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:videoDir,size:{width:900,height:700}},deviceScaleFactor:1});
    const page=await context.newPage();await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/harness.html');await page.locator('[data-harness-version="checkbox-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
    const root=page.getByTestId('uncontrolled');await root.scrollIntoViewIfNeeded();
    await page.mouse.move(850,650);await page.waitForTimeout(350);
    const rootRect=(await root.boundingBox())!;
    const labelRect=(await page.locator('#u-label > span:last-child').boundingBox())!;
    const selectors={root:'[data-testid="uncontrolled"]',box:'[data-testid="uncontrolled"] [data-indicator]',layer:'[data-testid="uncontrolled"] > span:first-child',label:'#u-label > span:last-child',row:'#u-label',neighbor:'[data-testid="initial-true"]',glyph:'[data-testid="uncontrolled"] svg'};
    const recorder=await recordMotion(page,selectors,240);
    await page.evaluate(()=>{
      (window as any).paintSamples=[];(window as any).paintRunning=true;
      function sample(){ const root=document.querySelector('[data-testid="uncontrolled"]')!,box=root.querySelector('[data-indicator]')!,svg=box.querySelector('svg')!; (window as any).paintSamples.push({time:performance.now(),aria:root.getAttribute('aria-checked'),bg:getComputedStyle(box).backgroundColor,border:getComputedStyle(box).borderColor,opacity:getComputedStyle(svg).opacity,hover:getComputedStyle(root,'::before').opacity,ripple:root.querySelector('[data-md3-ripple-ink]')?.getBoundingClientRect().toJSON(),animations:box.getAnimations().map(a=>({time:a.currentTime,state:a.playState}))});if((window as any).paintRunning)requestAnimationFrame(sample); } sample();
    });
    const marks:any[]=[];
    const mark=async(name:string)=>marks.push({name,time:await page.evaluate(()=>performance.now())});
    await mark('before-on');await root.focus();await page.keyboard.press('Space');
    for(let j=0;j<4;j++){await page.waitForTimeout(30);await page.screenshot({path:resolve(out,`${key}-on-${j}.png`),clip:{x:Math.max(0,rootRect.x-10),y:Math.max(0,rootRect.y-10),width:280,height:75},animations:'allow'});}
    await page.waitForTimeout(350);await mark('before-off');await page.keyboard.press('Space');await page.waitForTimeout(360);
    await mark('press');await page.mouse.move(rootRect.x+24,rootRect.y+24);await page.mouse.down();await page.waitForTimeout(80);const press=await root.evaluate((n:HTMLElement)=>({ripple:n.querySelectorAll('[data-md3-ripple-ink]').length,before:getComputedStyle(n,'::before').opacity}));await page.screenshot({path:resolve(out,key+'-press.png'),clip:{x:Math.max(0,rootRect.x-10),y:Math.max(0,rootRect.y-10),width:280,height:75},animations:'allow'});await page.mouse.up();await page.waitForTimeout(250);
    await mark('cancel');await page.mouse.down();await page.mouse.move(850,650);await page.mouse.up();await page.waitForTimeout(250);
    await mark('rapid');for(let i=0;i<4;i++)await root.click({delay:0});await page.waitForTimeout(500);
    await page.evaluate(()=>(window as any).paintRunning=false);
    const paints=await page.evaluate(()=>(window as any).paintSamples);
    const adapter:any={outputDir:out,outputPath:(name:string)=>resolve(out,name),attach:async()=>{}};
    const data=await recorder.stop(adapter,key+'-motion');
    const rules:any[]=[
      {id:'CB-M01-root-x',kind:'range',target:'root',metric:'x',min:rootRect.x,max:rootRect.x},
      {id:'CB-M01-root-y',kind:'range',target:'root',metric:'y',min:rootRect.y,max:rootRect.y},
      {id:'CB-M01-root-width',kind:'range',target:'root',metric:'width',min:48,max:48},
      {id:'CB-M01-root-height',kind:'range',target:'root',metric:'height',min:48,max:48},
      {id:'CB-M01-box-width',kind:'range',target:'box',metric:'width',min:18,max:18},
      {id:'CB-M01-box-height',kind:'range',target:'box',metric:'height',min:18,max:18},
      {id:'CB-M01-box-center-x',kind:'relative',target:'box',other:'root',metric:'x',min:15,max:15},
      {id:'CB-M01-box-center-y',kind:'relative',target:'box',other:'root',metric:'y',min:15,max:15},
      {id:'CB-M01-layer-width',kind:'range',target:'layer',metric:'width',min:40,max:40},
      {id:'CB-M01-layer-height',kind:'range',target:'layer',metric:'height',min:40,max:40},
      {id:'CB-M01-layer-center',kind:'relative',target:'layer',other:'root',metric:'x',min:4,max:4},
      {id:'CB-M01-layer-contained',kind:'containment',target:'layer',boundary:'root'},
      {id:'CB-M01-glyph-contained',kind:'containment',target:'glyph',boundary:'box'},
      {id:'CB-L01-label-stable',kind:'range',target:'label',metric:'x',min:labelRect.x,max:labelRect.x},
      {id:'CB-L01-label-y',kind:'range',target:'label',metric:'y',min:labelRect.y,max:labelRect.y},
    ];
    const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:5});
    const transitions=await root.locator('[data-indicator]').evaluate((n:HTMLElement)=>({duration:getComputedStyle(n).transitionDuration,property:getComputedStyle(n).transitionProperty}));
    const colors=[...new Set(paints.map((p:any)=>p.bg))];
    const nativeIntermediate=colors.filter((c:any)=>c!=='rgba(0, 0, 0, 0)'&&c!=='rgb(101, 85, 143)').length;
    const run={key,browser:browser.version(),marks,rootRect,labelRect,spatial,press,transitions,colors,nativeIntermediate,paints,finalAria:await root.getAttribute('aria-checked'),layoutShifts:data.shifts,video:await page.video()!.path()};
    result.runs.push(run);await context.close();await browser.close();
    await writeFile(resolve(out,'motion-v1-results.json'),JSON.stringify(result,null,2));
  }
}
result.finishedAt=new Date().toISOString();await writeFile(resolve(out,'motion-v1-results.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result.runs.map((r:any)=>({key:r.key,spatial:r.spatial,press:r.press,transitions:r.transitions,colors:r.colors.length,nativeIntermediate:r.nativeIntermediate,video:r.video})),null,2));
