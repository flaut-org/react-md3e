import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = path.resolve('test-results/ui-review/2026-11-28/shape');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/shape/harness-v1.html';
const out = async (name:string,data:any) => writeFile(path.join(root,'raw',name),JSON.stringify(data,null,2));
const first = new Date().toISOString();
await out('execution-start.json',{firstUiCheckAt:first,url,node:process.version,platform:process.platform,arch:process.arch});
await mkdir('/private/tmp/react-md3e-qa-firefox-shape',{recursive:true});
const all:any[]=[];

for (const [engine,type] of Object.entries({chromium,firefox,webkit})) {
  const browser = await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-shape'}}:{})});
  const data:any = {engine,version:browser.version(),errors:[],console:[],cases:[]};
  for (const reducedMotion of ['no-preference','reduce'] as const) {
    const context = await browser.newContext({viewport:{width:1000,height:900},deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC',reducedMotion,colorScheme:'light',recordVideo:{dir:path.join(root,'video'),size:{width:1000,height:900}}});
    const page = await context.newPage();
    page.on('pageerror',e=>data.errors.push({mode:reducedMotion,message:e.message}));
    page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){data.console.push({mode:reducedMotion,type:m.type(),text:m.text()});}});
    const result:any={mode:reducedMotion};
    await page.goto(url);
    await page.locator('[data-harness-version="shape-v1"]').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    result.marker=await page.locator('#scope').getAttribute('data-harness-version');
    result.initial=await page.evaluate(()=>{
      const measure=(id:string)=>{const n=document.getElementById(id)!;const s=getComputedStyle(n);const r=n.getBoundingClientRect();return {id,rect:{x:r.x,y:r.y,width:r.width,height:r.height},display:s.display,clipPath:s.clipPath,maskImage:s.maskImage,background:s.backgroundColor,color:s.color,role:n.getAttribute('role'),hidden:n.getAttribute('aria-hidden'),nativeHidden:n.getAttribute('hidden'),rendered:n.getClientRects().length>0,title:n.title,variant:n.getAttribute('data-variant'),data:n.getAttribute('data-forwarded')};};
      const live=document.getElementById('live-shape')!;
      return {viewport:{width:innerWidth,clientWidth:document.documentElement.clientWidth},nodes:['live-shape','live-image','icon-shape','default-shape','size-small','size-large','custom-small','custom-wide','decorative-shape','hidden-shape','hidden-control','inert-shape','inert-control','responsive-shape','responsive-parent'].map(measure),refMatches:(window as any).qa.ref.current===live,catalogCount:document.querySelectorAll('[data-catalog]').length,variants:(window as any).qa.variants,svg:document.querySelector('#icon-shape>svg')!.getBoundingClientRect().toJSON(),objectFit:getComputedStyle(document.getElementById('live-image')!).objectFit};
    });
    result.aria=await page.locator('main').ariaSnapshot();
    result.axe=await new AxeBuilder({page}).include('main').analyze().then(r=>({violations:r.violations,incomplete:r.incomplete.map(x=>({id:x.id,impact:x.impact,nodes:x.nodes.length}))}));
    const prefix=`${engine}-${reducedMotion}`;
    await page.screenshot({path:path.join(root,'images',`${prefix}-catalog.png`),fullPage:true,animations:'allow'});
    await page.locator('#change').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(900);
    result.keyboard={afterEnter:await page.locator('#live-shape').getAttribute('data-variant'),focus:await page.evaluate(()=>document.activeElement?.id),events:await page.locator('#events').textContent()};
    await page.keyboard.press('Tab');
    result.keyboard.nextFocus=await page.evaluate(()=>document.activeElement?.id);
    await page.locator('#live-shape').click();
    result.nativeClick=await page.locator('#events').textContent();
    await page.evaluate(()=>{(window as any).qa.setNamed(false);});
    await page.waitForTimeout(30);
    result.labelRemoval={role:await page.locator('#live-shape').getAttribute('role'),hidden:await page.locator('#live-shape').getAttribute('aria-hidden')};
    await page.evaluate(()=>{(window as any).qa.setNamed(true);(window as any).qa.setVariant('circle');});
    await page.waitForTimeout(900);
    const bounds=await page.locator('#live-shape').boundingBox();
    const neighbor=await page.locator('#neighbor').boundingBox();
    const recorder=await recordMotion(page,{shape:'#live-shape',image:'#live-image',neighbor:'#neighbor',parent:'#scene'},240);
    await page.evaluate(()=>{
      const clips:any[]=[];const start=performance.now();
      (window as any).clipSamples=clips;
      const sample=()=>{const n=document.getElementById('live-shape')!;clips.push({time:performance.now(),clip:getComputedStyle(n).clipPath,variant:n.getAttribute('data-variant'),animations:n.getAnimations().map(a=>({state:a.playState,currentTime:a.currentTime}))});if(performance.now()-start<1100){requestAnimationFrame(sample);}};
      sample();(window as any).qa.setVariant('heart');
    });
    await page.waitForTimeout(1200);
    const info:any={outputDir:path.join(root,'raw'),outputPath:(name:string)=>path.join(root,'raw',`${prefix}-${name}`),attach:async()=>{}};
    const recording=await recorder.stop(info,'motion');
    const rules:any[]=[
      {id:'SH-L1-width',kind:'range',target:'shape',metric:'width',min:120,max:120},
      {id:'SH-L1-height',kind:'range',target:'shape',metric:'height',min:120,max:120},
      {id:'SH-L1-x',kind:'range',target:'shape',metric:'x',min:bounds!.x,max:bounds!.x},
      {id:'SH-L1-y',kind:'range',target:'shape',metric:'y',min:bounds!.y,max:bounds!.y},
      ...(['x','y','width','height'] as const).map(metric=>({id:`SH-G2-image-${metric}`,kind:'relative',target:'image',other:'shape',metric,min:0,max:0})),
      ...(['x','y'] as const).map(metric=>({id:`SH-L1-neighbor-${metric}`,kind:'range',target:'neighbor',metric,min:neighbor![metric],max:neighbor![metric]})),
      {id:'SH-L1-parent',kind:'containment',target:'shape',boundary:'parent'}
    ];
    result.spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:6});
    result.frameCount=recording.frames.length;
    result.clips=await page.evaluate(()=>(window as any).clipSamples);
    result.distinctClips=new Set(result.clips.map((x:any)=>x.clip)).size;
    await page.evaluate(()=>{(window as any).qa.setVariant('circle');});
    await page.waitForTimeout(900);
    await page.locator('#scene').screenshot({path:path.join(root,'images',`${prefix}-motion-start.png`),animations:'allow'});
    await page.evaluate(()=>{(window as any).qa.setVariant('heart');});
    await page.waitForTimeout(90);
    await page.screenshot({path:path.join(root,'images',`${prefix}-motion-mid.png`),clip:{x:0,y:0,width:1000,height:400},animations:'allow'});
    await page.waitForTimeout(900);
    await page.locator('#scene').screenshot({path:path.join(root,'images',`${prefix}-motion-end.png`),animations:'allow'});
    await page.locator('#rapid').click();
    await page.waitForTimeout(1000);
    result.rapid={variant:await page.locator('#live-shape').getAttribute('data-variant'),events:await page.locator('#events').textContent(),focus:await page.evaluate(()=>document.activeElement?.id)};
    await page.evaluate(()=>{(window as any).qa.setMorph(false);(window as any).qa.setVariant('circle');});
    await page.waitForTimeout(50);
    await page.evaluate(()=>{(window as any).qa.setVariant('heart');});
    await page.waitForTimeout(40);
    result.static=await page.locator('#live-shape').evaluate(n=>({clip:getComputedStyle(n).clipPath,mask:getComputedStyle(n).maskImage,animations:n.getAnimations().length,variant:n.getAttribute('data-variant')}));
    await page.evaluate(()=>{(window as any).qa.setDirection('rtl');(window as any).qa.setScheme('dark');(window as any).qa.setBrand('forest');});
    await page.waitForTimeout(80);
    result.darkRtl=await page.locator('#live-shape').evaluate(n=>({background:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,direction:getComputedStyle(n).direction,mask:getComputedStyle(n).maskImage}));
    await page.screenshot({path:path.join(root,'images',`${prefix}-dark-rtl.png`),clip:{x:0,y:0,width:1000,height:650},animations:'allow'});
    await page.evaluate(()=>{(window as any).qa.setDirection('ltr');(window as any).qa.setScheme('light');});
    if(reducedMotion==='no-preference') {
      await page.locator('#open-dialog').click();
      await page.locator('#dialog-shape').waitFor();
      await page.locator('#nested-trigger').click();
      await page.locator('#popover-shape').waitFor();
      result.overlay={dialogRect:await page.locator('#dialog-shape').boundingBox(),popoverRect:await page.locator('#popover-shape').boundingBox(),name:await page.getByRole('img',{name:'Favorite place'}).count()};
      await page.waitForTimeout(700);
      await page.screenshot({path:path.join(root,'images',`${prefix}-nested.png`),animations:'allow'});
      await page.keyboard.press('Escape');await page.waitForTimeout(500);await page.keyboard.press('Escape');await page.waitForTimeout(500);
      result.overlay.focusAfter=await page.evaluate(()=>document.activeElement?.id);
    }
    result.video=await page.video()?.path();
    await context.close();
    data.cases.push(result);
    await out(`${engine}.json`,data);
  }
  all.push({engine,version:data.version,errors:data.errors,console:data.console,cases:data.cases.map((r:any)=>({mode:r.mode,frames:r.frameCount,distinctClips:r.distinctClips,spatial:r.spatial,hidden:r.initial.nodes.filter((x:any)=>x.id.includes('hidden')),axe:r.axe.violations.map((x:any)=>x.id)}))});
  await browser.close();
}
await out('matrix-summary.json',all);
console.log(JSON.stringify(all,null,2));
