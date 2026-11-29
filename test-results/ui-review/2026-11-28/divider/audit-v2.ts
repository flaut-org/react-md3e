import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = path.resolve('test-results/ui-review/2026-11-28/divider');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/divider/harness-v2.html';
const results: any = { startedAt: new Date().toISOString(), harness: 'divider-v2', engines: [], checks: [], motion: [], errors: [] };
const check = (name: string, pass: boolean, detail: any) => results.checks.push({ name, pass, detail });
const save = async () => writeFile(path.join(root, 'raw/v2/audit-v2.json'), JSON.stringify(results, null, 2));
const rects = async (page: any) => page.evaluate(() => {
  const rect = (n: Element) => { const b = n.getBoundingClientRect(); return { x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom }; };
  return Array.from(document.querySelectorAll('hr')).map(n => {
    const s = getComputedStyle(n);
    const par = n.closest('[data-parent]') || n.parentElement!;
    return { id:n.getAttribute('data-testid') || n.id, rect:rect(n), parent:rect(par), attrs:Object.fromEntries(n.getAttributeNames().map(k => [k,n.getAttribute(k)])), style:{display:s.display,borderTopWidth:s.borderTopWidth,borderLeftWidth:s.borderLeftWidth,background:s.backgroundColor,borderTopColor:s.borderTopColor,borderLeftColor:s.borderLeftColor,marginInlineStart:s.marginInlineStart,marginInlineEnd:s.marginInlineEnd,marginBlockStart:s.marginBlockStart,marginBlockEnd:s.marginBlockEnd,color:s.color}, rectCount:n.getClientRects().length };
  });
});
const near = (a:number,b:number,tol=.5) => Math.abs(a-b) <= tol;
const spatialRules = [
  {id:'DIV-M01-contained',kind:'containment',target:'divider',boundary:'parent'},
  {id:'DIV-M01-start',kind:'relative',target:'divider',other:'parent',metric:'x',min:16,max:16},
  {id:'DIV-M01-width',kind:'relative',target:'divider',other:'parent',metric:'width',min:-32,max:-32},
  {id:'DIV-M01-height',kind:'range',target:'divider',metric:'height',min:1,max:1},
  {id:'DIV-M01-y',kind:'relative',target:'divider',other:'parent',metric:'y',min:28,max:28},
  {id:'DIV-M01-follow',kind:'gap',target:'divider',other:'after',axis:'y',min:0,max:0},
] as any;

for (const [engineName, engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const) {
  const firefoxPath = `/private/tmp/react-md3e-qa-firefox-divider`;
  await mkdir(firefoxPath,{recursive:true});
  let browser: any;
  try {
    browser = await engine.launch({headless:true, ...(engineName === 'firefox' ? {env:{...process.env,CFFIXED_USER_HOME:firefoxPath}} : {})});
    results.engines.push({engine:engineName,version:browser.version(),os:process.platform,arch:process.arch,firefoxWorkaround:engineName==='firefox'});
    for (const motion of ['no-preference','reduce'] as const) {
      const key = `${engineName}-${motion}`;
      const ctx = await browser.newContext({viewport:{width:900,height:1000},deviceScaleFactor:1,reducedMotion:motion,recordVideo:{dir:path.join(root,'video/v2',key),size:{width:900,height:1000}}});
      const page = await ctx.newPage();
      const errors: any[] = [];
      page.on('pageerror',(e:any)=>errors.push({type:'pageerror',message:String(e)}));
      page.on('console',(m:any)=>{ if(['error','warning'].includes(m.type())) errors.push({type:m.type(),message:m.text()}); });
      await page.goto(url,{waitUntil:'networkidle'});
      await page.locator('[data-harness-version="divider-v2"]').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      const firstUi = new Date().toISOString();
      if (!results.firstUiCheckAt) results.firstUiCheckAt = firstUi;
      check(`${key}/harness`,await page.locator('[data-harness-version="divider-v2"]').count()===1,{url:page.url(),firstUi});
      const initial = await rects(page);
      await writeFile(path.join(root,`raw/v2/${key}-geometry.json`),JSON.stringify(initial,null,2));
      for (const dir of ['ltr','rtl']) {
        for (const variant of ['fullWidth','inset','middle']) {
          const r = initial.find((v:any)=>v.id===`${dir}-${variant}`)!;
          const left = r.rect.x-r.parent.x;
          const right = r.parent.right-r.rect.right;
          const start = dir==='ltr'?left:right;
          const end = dir==='ltr'?right:left;
          check(`${key}/DIV-G01/${dir}/${variant}`,near(r.rect.height,1,.05)&&near(start,variant==='fullWidth'?0:16)&&near(end,variant==='middle'?16:0),{...r,start,end});
        }
      }
      for (const id of ['vertical-fixed','vertical-flex']) {
        const r = initial.find((v:any)=>v.id===id)!;
        check(`${key}/DIV-G02/${id}`,near(r.rect.width,1,.05)&&near(r.rect.height,r.parent.height),r);
      }
      for (const id of ['narrow','fractional','clip']) {
        const r=initial.find((v:any)=>v.id===id)!;
        check(`${key}/DIV-L01/${id}`,r.rect.x>=r.parent.x-.5&&r.rect.right<=r.parent.right+.5,r);
      }
      const hidden = initial.find((v:any)=>v.id==='hidden-divider');
      const hiddenNative = initial.find((v:any)=>v.id==='hidden-native');
      check(`${key}/DIV-S01/native-hidden`,hidden.rectCount===0&&hiddenNative.rectCount===0,{hidden,hiddenNative});
      const ref = await page.evaluate(()=>({isHr:(window as any).dividerRef instanceof HTMLHRElement,id:(window as any).dividerRef?.id,title:(window as any).dividerRef?.title,css:(window as any).dividerRef?.className}));
      check(`${key}/DIV-I01/ref`,ref.isHr&&ref.id==='forwarded'&&ref.title==='Native forwarded rule'&&ref.css.includes('consumer-divider'),ref);
      const fwd=initial.find((v:any)=>v.id==='forwarded');
      check(`${key}/DIV-I01/style`,fwd.rect.height===12&&fwd.style.background==='rgb(221, 0, 0)',fwd);
      await page.locator('#before').focus();
      await page.keyboard.press('Tab');
      const afterTab=await page.evaluate(()=>document.activeElement?.id);
      await page.keyboard.press('Shift+Tab');
      const beforeTab=await page.evaluate(()=>document.activeElement?.id);
      check(`${key}/DIV-I01/keyboard`,afterTab==='after'&&beforeTab==='before',{afterTab,beforeTab});
      await page.locator('#forwarded').click();
      check(`${key}/DIV-I01/click`,JSON.stringify(await page.evaluate(()=>(window as any).dividerEvents))==='["pointerdown","click"]',await page.evaluate(()=>(window as any).dividerEvents));
      const semantic = page.getByTestId('semantics');
      const initialSem = {role:await semantic.getAttribute('role'),orientation:await semantic.getAttribute('aria-orientation'),aria:await semantic.ariaSnapshot()};
      await page.locator('#toggle-decorative').click();
      const decorativeSem={role:await semantic.getAttribute('role'),hidden:await semantic.getAttribute('aria-hidden'),aria:await semantic.ariaSnapshot()};
      await page.locator('#toggle-decorative').click();
      await page.locator('#toggle-orientation').click();
      const vertSem={orientation:await semantic.getAttribute('aria-orientation'),aria:await semantic.ariaSnapshot()};
      check(`${key}/DIV-S01/semantics`,initialSem.orientation==='horizontal'&&initialSem.aria.includes('separator')&&decorativeSem.hidden==='true'&&!decorativeSem.aria.includes('separator')&&vertSem.orientation==='vertical',{initialSem,decorativeSem,vertSem});
      await page.locator('#toggle-orientation').click();
      const colors=await page.evaluate(()=>Object.fromEntries(['light-probe','dark-probe','dark-divider','ltr-fullWidth','canvas-probe'].map(id=>{const n=document.querySelector(`[data-testid="${id}"]`)!;const s=getComputedStyle(n);return[id,{color:s.color,border:s.borderTopColor,background:s.backgroundColor}];})));
      check(`${key}/DIV-V01/token`,colors['light-probe'].color===colors['ltr-fullWidth'].background&&colors['dark-probe'].color===colors['dark-divider'].background&&colors['light-probe'].color!==colors['dark-probe'].color,colors);
      await page.screenshot({path:path.join(root,`images/v2/${key}-overview.png`),fullPage:true});
      if (motion==='no-preference') {
        const axe=await new AxeBuilder({page}).include('main').analyze();
        await writeFile(path.join(root,`raw/v2/${key}-axe.json`),JSON.stringify({violations:axe.violations,incomplete:axe.incomplete,passes:axe.passes.map(v=>v.id)},null,2));
        check(`${key}/accessibility/axe`,axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
      }
      await page.getByTestId('motion-parent').scrollIntoViewIfNeeded();
      const adapter:any={outputDir:path.join(root,'raw/v2'),outputPath:(f:string)=>path.join(root,'raw/v2',f),attach:async()=>{}};
      const recorder=await recordMotion(page,{parent:'[data-testid="motion-parent"]',divider:'[data-testid="motion-divider"]',after:'[data-testid="motion-after"]'},180);
      await page.locator('#animate').click();
      await page.waitForTimeout(110);
      await page.screenshot({path:path.join(root,`images/v2/${key}-parent-intermediate.png`),animations:'allow'});
      await page.waitForTimeout(390);
      const recording=await recorder.stop(adapter,`${key}-parent-motion`);
      const spatial=analyzeSpatialConstraints(recording,spatialRules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:10});
      const widths=Array.from(new Set(recording.frames.map(f=>f.elements.parent?.width).filter(w=>w>220.5&&w<419.5)));
      results.motion.push({key,spatial,intermediateWidthCount:widths.length,intermediateWidths:widths,frames:recording.frames.length});
      check(`${key}/DIV-M01/coupling`,spatial.violations.length===0&&spatial.samplingAdequate,{spatial,intermediateWidthCount:widths.length});
      check(`${key}/DIV-M01/poses`,motion==='reduce'||widths.length>=3,{motion,widths});
      const rapid=await recordMotion(page,{parent:'[data-testid="motion-parent"]',divider:'[data-testid="motion-divider"]',after:'[data-testid="motion-after"]'},180);
      await page.locator('#animate').click();await page.waitForTimeout(80);await page.locator('#animate').click();await page.waitForTimeout(80);await page.locator('#animate').click();await page.waitForTimeout(460);
      const rapidData=await rapid.stop(adapter,`${key}-rapid-motion`);
      const rapidSpatial=analyzeSpatialConstraints(rapidData,spatialRules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:10});
      results.motion.push({key:`${key}-rapid`,spatial:rapidSpatial,frames:rapidData.frames.length});
      check(`${key}/DIV-M01/rapid`,rapidSpatial.violations.length===0&&rapidSpatial.samplingAdequate,rapidSpatial);
      await page.locator('#open-dialog').click();
      await page.getByTestId('dialog-divider').waitFor({state:'visible'});
      await page.locator('#open-popover').click();
      await page.getByTestId('popover-divider').waitFor({state:'visible'});
      await page.waitForTimeout(650);
      const overlay = await rects(page);
      const filtered=overlay.filter((v:any)=>['dialog-divider','popover-divider'].includes(v.id));
      const hit=await page.getByRole('button',{name:'Done',exact:true}).evaluate(n=>{const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));});
      check(`${key}/DIV-X01/overlays`,filtered.length===2&&filtered.every((r:any)=>r.rect.width>0&&r.rect.height===1&&r.rect.x>=r.parent.x-.5&&r.rect.right<=r.parent.right+.5)&&hit,{filtered,hit});
      await page.screenshot({path:path.join(root,`images/v2/${key}-nested-overlays.png`)});
      await page.getByRole('button',{name:'Done',exact:true}).click();
      await page.locator('#close-dialog').click();
      await page.setViewportSize({width:320,height:750});
      await page.waitForTimeout(100);
      const narrow=await rects(page);
      const flow=await page.evaluate(()=>({width:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
      check(`${key}/DIV-L01/viewport320`,flow.width===320&&flow.scroll<=flow.client+1,flow);
      await writeFile(path.join(root,`raw/v2/${key}-narrow.json`),JSON.stringify({geometry:narrow,flow},null,2));
      await page.screenshot({path:path.join(root,`images/v2/${key}-narrow.png`),fullPage:true});
      if(engineName==='chromium'&&motion==='no-preference') {
        await page.emulateMedia({forcedColors:'active'});
        const forced=await page.evaluate(()=>{const s=getComputedStyle(document.querySelector('[data-testid="ltr-fullWidth"]')!);const c=getComputedStyle(document.querySelector('[data-testid="canvas-probe"]')!);return {border:s.borderTopColor,background:s.backgroundColor,canvas:c.color,forced:matchMedia('(forced-colors:active)').matches};});
        check(`${key}/DIV-V01/forced`,forced.forced&&forced.border===forced.canvas,forced);
        await page.screenshot({path:path.join(root,'images/v2/chromium-forced-colors.png'),fullPage:true});
      }
      results.errors.push({key,errors});
      check(`${key}/console`,errors.length===0,errors);
      const video=page.video();
      await ctx.close();
      results.engines.find((v:any)=>v.engine===engineName).videos??=[];
      results.engines.find((v:any)=>v.engine===engineName).videos.push({key,path:await video?.path()});
      await save();
      process.stdout.write(`${key}: ${results.checks.filter((v:any)=>v.name.startsWith(key)&&!v.pass).length} failed observations\n`);
    }
    if(engineName==='chromium') {
      const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
      const page=await ctx.newPage();await page.goto(url,{waitUntil:'networkidle'});
      const viewport=await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth}));
      await page.locator('#forwarded').tap();
      const touch=await page.evaluate(()=>(window as any).dividerEvents);
      check('chromium-touch/DIV-I01/tap',viewport.innerWidth===390&&viewport.clientWidth===390&&JSON.stringify(touch)==='["pointerdown","click"]',{viewport,touch});
      await page.screenshot({path:path.join(root,'images/v2/chromium-touch.png'),fullPage:true});await ctx.close();
      const storyCtx=await browser.newContext({viewport:{width:900,height:700}});
      const storyPage=await storyCtx.newPage();
      for(const story of ['playground','inset','vertical']) {
        await storyPage.goto(`http://127.0.0.1:6106/iframe.html?id=components-divider--${story}&viewMode=story`,{waitUntil:'networkidle'});
        await storyPage.locator('hr').waitFor();
        check(`storybook/${story}`,(await storyPage.locator('hr').boundingBox())!.height>0,await rects(storyPage));
        await storyPage.screenshot({path:path.join(root,`images/v2/storybook-${story}.png`)});
      }
      await storyCtx.close();
      const prod=await browser.newContext({viewport:{width:900,height:900}});
      const prodPage=await prod.newPage();const prodErrors:string[]=[];prodPage.on('pageerror',(e:any)=>prodErrors.push(String(e)));
      for(const route of ['essentials','streaming','toolbars/server']) {
        const response=await prodPage.goto(`http://127.0.0.1:3100/${route}`,{waitUntil:'networkidle'});
        const selector=route==='streaming'?'[data-testid="streamed-divider"]':route==='essentials'?'[data-testid="horizontal-divider"]':'hr';
        await prodPage.locator(selector).waitFor();
        const html=await response!.text();await writeFile(path.join(root,`raw/v2/production-${route.replace('/','-')}.html`),html);
        const rs=await rects(prodPage);await writeFile(path.join(root,`raw/v2/production-${route.replace('/','-')}.json`),JSON.stringify({status:response?.status(),geometry:rs,errors:prodErrors,serverHr:html.includes('<hr')},null,2));
        check(`production/${route}`,response?.ok()&&rs.some((r:any)=>r.rect.height>0)&&html.includes('<hr'),{status:response?.status(),geometry:rs,errors:prodErrors});
        await prodPage.screenshot({path:path.join(root,`images/v2/production-${route.replace('/','-')}.png`)});
      }
      await prod.close();
    }
  } catch(error) { results.errors.push({engine:engineName,error:String(error),stack:(error as Error).stack}); await save(); process.stdout.write(`${engineName}: ${String(error)}\n`); }
  finally { await browser?.close(); }
}
results.finishedAt=new Date().toISOString();await save();
process.stdout.write(JSON.stringify({engines:results.engines.map((e:any)=>({engine:e.engine,version:e.version})),checks:results.checks.length,failed:results.checks.filter((v:any)=>!v.pass).map((v:any)=>v.name),errors:results.errors.filter((v:any)=>v.error)}));
