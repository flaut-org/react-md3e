import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const base = dirname(fileURLToPath(import.meta.url));
const out = join(base, 'evidence');
await mkdir(out, { recursive: true });
const harnessUrl = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/surface/harness.html';
const results: any = { firstUiCheckAt: new Date().toISOString(), runs: [], checks: [] };
const check = async (name: string, action: () => Promise<any>) => {
  try { const data = await action(); results.checks.push({ name, status: 'completed', data }); console.log(`${name}: completed`); return data; }
  catch (error) { results.checks.push({ name, status: 'error', error: String(error) }); console.log(`${name}: ${error}`); return null; }
};
const waitReady = async (page: any) => { await page.locator('[data-harness-version="surface-v1"]').waitFor(); await page.evaluate(() => document.fonts.ready); };
const measure = () => {
  const rect = (node: Element) => { const r=node.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}; };
  const styles = (node: Element) => { const c=getComputedStyle(node); return { background:c.backgroundColor,color:c.color,radius:c.borderRadius,border:c.border,borderColor:c.borderColor,shadow:c.boxShadow,display:c.display,overflow:c.overflow,padding:c.padding,fontSize:c.fontSize,boxSizing:c.boxSizing,animation:c.animationName,transition:c.transitionProperty,transitionDuration:c.transitionDuration }; };
  const pairs: Record<string,string>={surface:'onSurface',surfaceDim:'onSurface',surfaceBright:'onSurface',surfaceContainerLowest:'onSurface',surfaceContainerLow:'onSurface',surfaceContainer:'onSurface',surfaceContainerHigh:'onSurface',surfaceContainerHighest:'onSurface',inverseSurface:'inverseOnSurface',primary:'onPrimary',primaryContainer:'onPrimaryContainer',secondary:'onSecondary',secondaryContainer:'onSecondaryContainer',tertiary:'onTertiary',tertiaryContainer:'onTertiaryContainer',error:'onError',errorContainer:'onErrorContainer'};
  const kebab=(s:string)=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
  const cssValue = (role: string, colorRole: boolean=true) => {
    const probe=document.createElement('i'); probe.style.position='absolute'; probe.style.visibility='hidden'; probe.style.color=`var(--md-sys-color-${kebab(role)})`; document.querySelector('[data-harness-version]')!.append(probe);const value=getComputedStyle(probe).color;probe.remove();return value;
  };
  return {
    version:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),viewport:{innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,innerHeight},
    corners:Array.from(document.querySelectorAll('[data-qa-shape]')).map(n=>({id:n.id,rect:rect(n),...styles(n)})),
    roles:Array.from(document.querySelectorAll('[data-qa-role]')).map(n=>{const role=n.getAttribute('data-qa-role')!;return{id:n.id,role,...styles(n),expectedBackground:cssValue(role),expectedColor:cssValue(pairs[role]),childColor:getComputedStyle(n.firstElementChild!).color};}),
    elevations:Array.from(document.querySelectorAll('[data-qa-elevation]')).map(n=>({id:n.id,rect:rect(n),...styles(n)})),
    outlined:{rect:rect(document.querySelector('#outlined')!),...styles(document.querySelector('#outlined')!),expectedBorder:cssValue('outlineVariant')},
    natives:Array.from(document.querySelectorAll('#tag-matrix > *')).map(n=>({id:n.id,tag:n.tagName,role:n.getAttribute('role'),tabindex:n.getAttribute('tabindex'),...styles(n)})),
    refs:(window as any).surfaceRefs,
    hidden:['hidden-surface','hidden-native','inert-surface'].map(id=>{const n=document.getElementById(id)!;return{id,hidden:(n as HTMLElement).hidden,inert:(n as HTMLElement).inert,rect:rect(n),clientRects:n.getClientRects().length,...styles(n)};}),
    passive:{role:document.querySelector('#passive')!.getAttribute('role'),tabindex:document.querySelector('#passive')!.getAttribute('tabindex')},
    styled:{...styles(document.querySelector('#styled')!),className:document.querySelector('#styled')!.className,title:document.querySelector('#styled')!.getAttribute('title'),dataCustom:document.querySelector('#styled')!.getAttribute('data-custom'),ariaLabel:document.querySelector('#styled')!.getAttribute('aria-label')},
    inline:{parent:rect(document.querySelector('#inline-parent')!),span:rect(document.querySelector('#inline-span')!),display:getComputedStyle(document.querySelector('#inline-span')!).display},
    growth:['growth-parent','growth','growth-text','growth-sibling'].map(id=>{const n=document.getElementById(id)!;return{id,rect:rect(n),clientWidth:n.clientWidth,scrollWidth:n.scrollWidth,clientHeight:n.clientHeight,scrollHeight:n.scrollHeight,fontSize:getComputedStyle(n).fontSize};}),
  };
};

for (const [name,type] of Object.entries({chromium,firefox,webkit})) {
  const ffHome=`/private/tmp/react-md3e-qa-firefox-surface`;
  if(name==='firefox') await mkdir(ffHome,{recursive:true});
  const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ffHome}}:{})});
  const context=await browser.newContext({viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC',reducedMotion:'no-preference',recordVideo:name==='chromium'?{dir:join(out,'video'),size:{width:1280,height:900}}:undefined});
  const page=await context.newPage();
  const consoleLog:any[]=[];
  page.on('console',message=>{if(message.type()==='error'||message.type()==='warning')consoleLog.push({type:message.type(),text:message.text()});});
  page.on('pageerror',error=>consoleLog.push({type:'pageerror',text:error.message}));
  const run:any={browser:name,version:browser.version(),console:consoleLog};results.runs.push(run);
  await check(`${name}: built Storybook`,async()=>{
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-surface--playground&viewMode=story',{waitUntil:'domcontentloaded'});
    await page.locator('[data-md3-surface]').waitFor();await page.evaluate(()=>document.fonts.ready);
    run.story=await page.locator('[data-md3-surface]').evaluate(n=>({tag:n.tagName,text:n.textContent,radius:getComputedStyle(n).borderRadius,background:getComputedStyle(n).backgroundColor}));
    await page.screenshot({path:join(out,`${name}-storybook.png`)});
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-surface--outlined&viewMode=story&globals=colorScheme:dark',{waitUntil:'domcontentloaded'});
    await page.locator('[data-md3-surface]').waitFor();
    run.storyOutlined=await page.locator('[data-md3-surface]').evaluate(n=>({border:getComputedStyle(n).border,background:getComputedStyle(n).backgroundColor}));
  });
  await check(`${name}: public consumer matrix`,async()=>{
    await page.goto(harnessUrl,{waitUntil:'domcontentloaded'});await waitReady(page);
    run.defaultLight=await page.evaluate(measure);
    await page.locator('#gallery').screenshot({path:join(out,`${name}-gallery-light.png`)});
    await page.locator('#scheme-toggle').click();run.defaultDark=await page.evaluate(measure);
    await page.locator('#gallery').screenshot({path:join(out,`${name}-gallery-dark.png`)});
    await page.locator('#theme-toggle').click();run.forestDark=await page.evaluate(measure);
    await page.locator('#scheme-toggle').click();run.forestLight=await page.evaluate(measure);
    await page.locator('#theme-toggle').click();run.expressiveLight=await page.evaluate(measure);
    await page.locator('#theme-toggle').click();
    return {corners:run.defaultLight.corners.map((r:any)=>({id:r.id,radius:r.radius})),roleMismatches:[run.defaultLight,run.defaultDark,run.forestDark,run.forestLight,run.expressiveLight].flatMap((m:any)=>m.roles.filter((r:any)=>r.background!==r.expectedBackground||r.color!==r.expectedColor||r.childColor!==r.expectedColor))};
  });
  await check(`${name}: clipping/native boundaries`,async()=>{
    await page.locator('#clip-pair').scrollIntoViewIfNeeded();
    run.clip=await page.evaluate(()=>[false,true].map(clip=>{const s=document.getElementById(`clip-${clip}`)!;const r=s.getBoundingClientRect();const probes=[{x:r.x-5,y:r.y+5},{x:r.x+2,y:r.y+2},{x:r.x+50,y:r.y+15}];return{clip,rect:{x:r.x,y:r.y,width:r.width,height:r.height},overflow:getComputedStyle(s).overflow,probes:probes.map(p=>({...p,hit:document.elementFromPoint(p.x,p.y)?.id}))};}));
    await page.locator('#clip-child-false').focus();await page.locator('#clip-pair').screenshot({path:join(out,`${name}-clipping-focus.png`)});
    await page.locator('#native-block').screenshot({path:join(out,`${name}-native-hidden.png`)});
    await page.locator('#hidden-action').focus();run.hiddenChildFocused=await page.locator('#hidden-action').evaluate(n=>document.activeElement===n);
    run.hiddenAccessibleSnapshot=await page.locator('#native-block').ariaSnapshot();
    await page.locator('#inert-action').focus();run.inertChildFocused=await page.locator('#inert-action').evaluate(n=>document.activeElement===n);
    return{clip:run.clip,hidden:run.defaultLight.hidden,hiddenChildFocused:run.hiddenChildFocused,inertChildFocused:run.inertChildFocused};
  });
  await check(`${name}: mouse/keyboard`,async()=>{
    await page.locator('#native-action').click();await page.keyboard.press('Enter');await page.keyboard.press('Space');
    await page.locator('#before-interactions').focus();const focus=[];for(let i=0;i<7;i++){await page.keyboard.press('Tab');focus.push(await page.evaluate(()=>document.activeElement?.id));}
    run.tabSequence=focus;await page.locator('#native-input').fill('Kyiv → Tokyo');await page.locator('#library-action').click();
    run.events=await page.evaluate(()=>(window as any).surfaceEvents);return{tabSequence:focus,events:run.events};
  });
  await check(`${name}: resize/large text/RTL/scroll`,async()=>{
    await page.setViewportSize({width:320,height:640});await page.locator('#large-toggle').click();await page.locator('#direction-toggle').click();
    await page.locator('#boundaries').scrollIntoViewIfNeeded();run.compact=await page.evaluate(measure);await page.locator('#growth').screenshot({path:join(out,`${name}-compact-200text.png`)});
    await page.locator('#grow-button').click();run.expandedGrowth=await page.evaluate(measure);await page.locator('#rtl-action').click();await page.locator('#scroll-action').click();
    run.scroll=await page.locator('#scroll-parent').evaluate(n=>({scrollTop:n.scrollTop,scrollHeight:n.scrollHeight,clientHeight:n.clientHeight}));
    await page.setViewportSize({width:1280,height:900});run.resized=await page.evaluate(measure);await page.locator('#large-toggle').click();await page.locator('#direction-toggle').click();
    return{compactViewport:run.compact.viewport,scroll:run.scroll,growth:run.expandedGrowth.growth};
  });
  if(name==='chromium') {
    await check('chromium: nested overlay/axe',async()=>{
      await page.locator('#popover-trigger').click();await page.locator('#popup-action').waitFor();await page.locator('#popup-action').click();
      run.popup={focus:await page.evaluate(()=>document.activeElement?.id),rect:await page.locator('#nested-popup-surface').boundingBox(),hit:await page.locator('#popup-action').evaluate(n=>{const r=n.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===n;})};
      await page.screenshot({path:join(out,'chromium-nested-popup.png')});await page.keyboard.press('Escape');run.popup.focusAfterEscape=await page.evaluate(()=>document.activeElement?.id);
      run.axe=await new AxeBuilder({page}).include('#interactive-a11y').analyze();
      return{popup:run.popup,axeViolations:run.axe.violations.map((v:any)=>({id:v.id,impact:v.impact,nodes:v.nodes.map((n:any)=>n.target)}))};
    });
    for(const motion of ['no-preference','reduce'] as const) await check(`chromium: ${motion} spatial stability`,async()=>{
      await page.emulateMedia({reducedMotion:motion});await page.locator('#step-button').scrollIntoViewIfNeeded();
      const start=await page.locator('#dynamic').boundingBox();
      const recorder=await recordMotion(page,{parent:'#fixed-parent',root:'#dynamic',marker:'#dynamic-marker'});
      for(let i=0;i<12;i++)await page.locator('#step-button').click();
      await page.waitForTimeout(180);
      const data=await recorder.stop({outputDir:out,outputPath:(name:string)=>join(out,name),attach:async()=>{}} as any,`spatial-${motion}`);
      const spatial=analyzeSpatialConstraints(data,[
        {id:'root-x',kind:'range',target:'root',metric:'x',min:start!.x,max:start!.x},
        {id:'root-y',kind:'range',target:'root',metric:'y',min:start!.y,max:start!.y},
        {id:'root-width',kind:'range',target:'root',metric:'width',min:220,max:220},
        {id:'root-height',kind:'range',target:'root',metric:'height',min:80,max:80},
        {id:'root-parent-x',kind:'relative',target:'root',other:'parent',metric:'x',min:10,max:10},
        {id:'root-parent-y',kind:'relative',target:'root',other:'parent',metric:'y',min:10,max:10},
        {id:'marker-root-x',kind:'relative',target:'marker',other:'root',metric:'x',min:24,max:25},
        {id:'marker-root-y',kind:'relative',target:'marker',other:'root',metric:'y',min:24,max:25},
      ],{tolerancePx:0.5,maxFrameGapMs:100,minSamples:2});
      run[`motion-${motion}`]={spatial,frames:data.frames.length,animationCounts:[...new Set(data.frames.map((f:any)=>f.elements.root?.animations))],final:await page.locator('#dynamic').getAttribute('data-shape'),step:await page.locator('#step-count').textContent()};
      await page.locator('#stability-section').screenshot({path:join(out,`chromium-stability-${motion}.png`),animations:'allow'});
      return run[`motion-${motion}`];
    });
    await check('chromium: forced colors',async()=>{
      await page.emulateMedia({forcedColors:'active'});run.forced=await page.evaluate(measure);
      run.systemColors=await page.evaluate(()=>{const p=document.createElement('i');p.style.backgroundColor='Canvas';p.style.color='CanvasText';document.body.append(p);const s=getComputedStyle(p);const r={canvas:s.backgroundColor,canvasText:s.color};p.remove();return r;});
      await page.locator('#gallery').screenshot({path:join(out,'chromium-forced-colors.png')});await page.emulateMedia({forcedColors:'none'});
      return{systemColors:run.systemColors,surfaces:run.forced.roles.map((r:any)=>({id:r.id,bg:r.background,fg:r.color,border:r.border,shadow:r.shadow})),outlined:run.forced.outlined};
    });
    await check('chromium: production SSR/hydration/stream',async()=>{
      const prodConsole:any[]=[];const prod=await context.newPage();prod.on('console',m=>{if(m.type()==='error')prodConsole.push(m.text());});prod.on('pageerror',e=>prodConsole.push(e.message));
      await prod.goto('http://127.0.0.1:3100/surfaces',{waitUntil:'load'});await prod.getByTestId('surface-medium').waitFor();
      run.production={console:prodConsole,surface:await prod.getByTestId('surface-medium').evaluate(n=>({tag:n.tagName,radius:getComputedStyle(n).borderRadius,color:getComputedStyle(n).backgroundColor,text:n.textContent}))};
      await prod.getByRole('button',{name:'Check surface refs'}).click();run.production.ref=await prod.getByTestId('surface-ref').getAttribute('data-ref-checked');
      await prod.goto('http://127.0.0.1:3100/streaming',{waitUntil:'load'});await prod.getByTestId('streamed-surface').waitFor();run.production.stream=await prod.getByTestId('streamed-surface').evaluate(n=>({tag:n.tagName,radius:getComputedStyle(n).borderRadius,text:n.textContent}));
      await prod.getByTestId('streamed-surface').screenshot({path:join(out,'chromium-production-streamed-surface.png')});await prod.close();
      const nojsContext=await browser.newContext({javaScriptEnabled:false,viewport:{width:1280,height:900}});const nojs=await nojsContext.newPage();await nojs.goto('http://127.0.0.1:3100/surfaces',{waitUntil:'load'});
      run.production.nojs=await nojs.getByTestId('surface-medium').evaluate(n=>({tag:n.tagName,radius:getComputedStyle(n).borderRadius,color:getComputedStyle(n).backgroundColor,text:n.textContent}));
      await nojs.getByTestId('surface-corners').screenshot({path:join(out,'chromium-production-nojs-corners.png')});await nojsContext.close();return run.production;
    });
    await check('chromium: emulated touch',async()=>{
      const mobile=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});const touch=await mobile.newPage();await touch.goto(harnessUrl);await waitReady(touch);
      run.mobileViewport=await touch.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,touchPoints:navigator.maxTouchPoints}));
      await touch.locator('#native-action').tap();await touch.locator('#library-action').tap();await touch.locator('#rtl-action').tap();run.touchEvents=await touch.evaluate(()=>(window as any).surfaceEvents);
      await touch.locator('#interactive-a11y').screenshot({path:join(out,'chromium-touch.png')});await mobile.close();return{viewport:run.mobileViewport,events:run.touchEvents};
    });
  }
  await context.close();await browser.close();
  await writeFile(join(out,'raw-results.json'),JSON.stringify(results,null,2));
}
await writeFile(join(out,'raw-results.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify({firstUiCheckAt:results.firstUiCheckAt,browsers:results.runs.map((r:any)=>({name:r.browser,version:r.version})),errors:results.checks.filter((r:any)=>r.status==='error')},null,2));
