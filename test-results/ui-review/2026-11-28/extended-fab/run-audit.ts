import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const output = path.resolve('test-results/ui-review/2026-11-28/extended-fab');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/harness.html';
const result: any = { startedAt: new Date().toISOString(), browsers: {}, steps: [] };
const sizes = ['small', 'medium', 'large'];
const heights = [56, 80, 96];
const icons = [24, 28, 36];
const adapter: any = { outputDir: output, outputPath: (file: string) => path.join(output, file), attach: async () => {} };
await mkdir(path.join(output, 'videos'), { recursive: true });
await mkdir('/private/tmp/react-md3e-qa-firefox-extended-fab', { recursive: true });
const save = async () => writeFile(path.join(output, 'audit-results.json'), JSON.stringify(result, null, 2));
const step = async (name: string, fn: () => Promise<any>) => {
  try { const value = await fn(); result.steps.push({ name, value }); console.log(name, JSON.stringify(value).slice(0, 1200)); }
  catch (error) { result.steps.push({ name, error: String(error) }); console.log(name, String(error)); }
  await save();
};
async function loaded(page: any, url = base) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.locator('[data-harness-version="1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
}
async function measure(page: any, selector: string) {
  return page.locator(selector).evaluate((node: HTMLElement) => {
    const rect = (el: Element | null) => { if (!el) { return null; } const r = el.getBoundingClientRect(); return { x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom }; };
    const style = getComputedStyle(node);
    const icon = node.querySelector('[data-md3-icon="start"]');
    const label = node.querySelector('[data-md3-extended-fab-label]');
    const text = label ? document.createRange() : null;
    text?.selectNodeContents(label!);
    const textRect = text?.getBoundingClientRect();
    return { id:node.id, tag:node.tagName, rect:rect(node), icon:rect(icon), glyph:rect(node.querySelector('svg,[data-qa-text-icon]')), label:rect(label), text:textRect ? { x:textRect.x,y:textRect.y,width:textRect.width,height:textRect.height,right:textRect.right,bottom:textRect.bottom } : null, labelOpacity:label ? getComputedStyle(label).opacity : null, style:{height:style.height,paddingInlineStart:style.paddingInlineStart,paddingInlineEnd:style.paddingInlineEnd,gap:style.gap,borderRadius:style.borderRadius,fontSize:style.fontSize,fontWeight:style.fontWeight,lineHeight:style.lineHeight,color:style.color,background:style.backgroundColor,boxShadow:style.boxShadow,outline:style.outline,transition:style.transition,overflow:style.overflow}, attrs:{ariaLabel:node.getAttribute('aria-label'),labelledby:node.getAttribute('aria-labelledby'),pressed:node.getAttribute('aria-pressed'),disabled:node.getAttribute('disabled'),ariaDisabled:node.getAttribute('aria-disabled'),href:node.getAttribute('href'),tabIndex:node.tabIndex,type:node.getAttribute('type')}, hit:document.elementFromPoint(node.getBoundingClientRect().x+node.getBoundingClientRect().width/2,node.getBoundingClientRect().y+node.getBoundingClientRect().height/2)?.closest('[data-md3-extended-fab]')?.id };
  });
}
async function motion(page: any, name: string, rtl = false) {
  await page.evaluate(() => window.scrollTo(0,0));
  const targets: Record<string,string> = {};
  const rules: any[] = [];
  for (let index=0;index<sizes.length;index++) {
    const size=sizes[index];
    targets[size]=`#motion-${size}`; targets[`${size}Icon`]=`#motion-${size} > [data-md3-icon="start"]`; targets[`${size}Glyph`]=`#motion-${size} svg`; targets[`${size}Label`]=`#motion-${size} [data-md3-extended-fab-label]`; targets[`${size}Parent`]=`#parent-${size}`; targets[`${size}Protected`]=`#protected-${size}`;
    rules.push({id:`${size}-surface-contained`,kind:'containment',target:size,boundary:`${size}Parent`},{id:`${size}-icon-contained`,kind:'containment',target:`${size}Icon`,boundary:size},{id:`${size}-height`,kind:'range',target:size,metric:'height',min:heights[index],max:heights[index]},{id:`${size}-icon-width`,kind:'range',target:`${size}Icon`,metric:'width',min:icons[index],max:icons[index]},{id:`${size}-icon-height`,kind:'range',target:`${size}Icon`,metric:'height',min:icons[index],max:icons[index]},{id:`${size}-top`,kind:'relative',target:size,other:`${size}Parent`,metric:'y',min:11,max:11},{id:`${size}-start`,kind:'relative',target:size,other:`${size}Parent`,metric:rtl?'right':'x',min:rtl?-11:11,max:rtl?-11:11},{id:`${size}-protected-row`,kind:'relative',target:`${size}Protected`,other:`${size}Parent`,metric:'y',min:120,max:120});
  }
  const before = await Promise.all(sizes.map((size)=>measure(page, `#motion-${size}`)));
  const recorder = await recordMotion(page, targets, 240);
  await page.locator('#toggle').click();
  await page.waitForTimeout(950);
  const recording = await recorder.stop(adapter, name);
  const analysis = analyzeSpatialConstraints(recording, rules, {tolerancePx:0.75,maxFrameGapMs:60,minSamples:3});
  const after = await Promise.all(sizes.map((size)=>measure(page, `#motion-${size}`)));
  const interpolation = sizes.map((size,index)=> {
    const widths = recording.frames.map((frame:any)=>frame.elements[size]?.width).filter((v:any)=>typeof v==='number');
    const a=before[index].rect!.width,b=after[index].rect!.width;
    const intermediate=widths.filter((v:number)=>v>Math.min(a,b)+0.75&&v<Math.max(a,b)-0.75);
    return {size,start:a,end:b,min:Math.min(...widths),max:Math.max(...widths),intermediateWidths:[...new Set(intermediate.map((v:number)=>Math.round(v*100)/100))],runningFrames:recording.frames.filter((f:any)=>f.elements[size]?.animations>0).length};
  });
  await writeFile(path.join(output,`${name}-analysis.json`),JSON.stringify({analysis,interpolation,before,after,rules},null,2));
  return {analysis,interpolation,before,after};
}

for (const [engine, browserType] of Object.entries({chromium,firefox,webkit})) {
  const browser = await browserType.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-extended-fab'}}:{});
  result.browsers[engine] = browser.version();
  const context = await browser.newContext({viewport:{width:1100,height:850},locale:'en-US',reducedMotion:'no-preference',recordVideo:{dir:path.join(output,'videos'),size:{width:1100,height:850}}});
  const page = await context.newPage();
  const consoleLog: any[]=[];
  page.on('console',(msg:any)=>{if(msg.type()==='error'||msg.type()==='warning'){consoleLog.push({type:msg.type(),text:msg.text()});}});
  page.on('pageerror',(error:any)=>consoleLog.push({type:'pageerror',text:String(error)}));
  await step(`${engine}:storybook`,async()=> {
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-extendedfab--sizes&viewMode=story');
    await page.locator('[data-md3-extended-fab]').first().waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:path.join(output,`${engine}-storybook-sizes.png`),fullPage:true});
    const boxes=await page.locator('[data-md3-extended-fab]').evaluateAll((nodes:HTMLElement[])=>nodes.map(n=>({text:n.textContent,rect:{width:n.getBoundingClientRect().width,height:n.getBoundingClientRect().height}})));
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-extendedfab--collapsible&viewMode=story');
    await page.locator('[data-md3-extended-fab]').first().waitFor();
    const snapshot=await page.locator('body').ariaSnapshot();
    return {boxes,snapshot};
  });
  await step(`${engine}:geometry-expanded`,async()=> {
    await loaded(page);
    await page.screenshot({path:path.join(output,`${engine}-expanded.png`),fullPage:true});
    return {support:await page.evaluate(()=>CSS.supports('interpolate-size','allow-keywords')),version:await page.locator('main').getAttribute('data-harness-version'),measurements:await Promise.all([...sizes.map(s=>`#motion-${s}`),...sizes.map(s=>`#text-${s}`),...sizes.map(s=>`#texticon-${s}`)].map(s=>measure(page,s)))};
  });
  await step(`${engine}:native-input`,async()=> {
    await page.locator('#native-default').click();
    await page.locator('#native-default').press('Enter');
    await page.locator('#native-default').press('Space');
    const defaultLog=await page.locator('#event-log').innerText();
    await page.locator('#native-submit').click();
    await page.locator('#native-submit').press('Enter');
    await page.locator('#native-link').click();
    await page.locator('#native-link').press('Enter');
    const disabled=await measure(page,'#native-disabled');
    const disabledLink=await measure(page,'#disabled-link');
    for (const id of ['#native-disabled','#disabled-link']) {const box=await page.locator(id).boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);}
    await page.locator('#focus-native').click();
    await page.keyboard.press('Space');
    await page.screenshot({path:path.join(output,`${engine}-focus.png`),fullPage:true});
    const focus={id:await page.evaluate(()=>document.activeElement?.id),style:await measure(page,'#native-default')};
    await page.keyboard.press('Tab');
    const afterTab=await page.evaluate(()=>document.activeElement?.id);
    const log=await page.locator('#event-log').innerText();
    const snapshot=await page.locator('#native').ariaSnapshot();
    return {defaultLog,log,disabled,disabledLink,focus,afterTab,ref:await page.locator('main').getAttribute('data-ref-valid'),snapshot,extended:await page.locator('main').getAttribute('data-extended')};
  });
  await step(`${engine}:motion-collapse`,()=>motion(page,`${engine}-normal-collapse`));
  await step(`${engine}:collapsed-name-and-geometry`,async()=> {
    await page.screenshot({path:path.join(output,`${engine}-collapsed.png`),fullPage:true});
    return {measurements:await Promise.all([...sizes.map(s=>`#motion-${s}`),'#complex-aria','#complex-labelledby'].map(s=>measure(page,s))),snapshot:await page.locator('#native').ariaSnapshot()};
  });
  await step(`${engine}:motion-expand`,()=>motion(page,`${engine}-normal-expand`));
  await step(`${engine}:interrupt`,async()=> {
    for(let i=0;i<7;i++){await page.locator('#toggle').click();await page.waitForTimeout(30);}
    await page.waitForTimeout(950);
    const interrupted=await Promise.all(sizes.map(s=>measure(page,`#motion-${s}`)));
    await page.locator('#toggle').click();await page.waitForTimeout(950);
    return {interrupted,final:await Promise.all(sizes.map(s=>measure(page,`#motion-${s}`)))};
  });
  await step(`${engine}:axe-light`,async()=> {
    const axe=await new AxeBuilder({page}).analyze();
    await writeFile(path.join(output,`${engine}-axe-light.json`),JSON.stringify(axe,null,2));
    return {violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};
  });
  await step(`${engine}:overlay`,async()=> {
    await page.locator('#dialog-trigger').click();
    await page.getByRole('alertdialog').waitFor();
    await page.locator('#popover-trigger').click();
    await page.locator('#nested-action').waitFor();
    await page.locator('#nested-action').click();
    await page.screenshot({path:path.join(output,`${engine}-nested-overlay.png`),fullPage:true});
    const nested=await measure(page,'#nested-action');
    await page.setViewportSize({width:390,height:680});
    await page.locator('#nested-action').click();
    await page.keyboard.press('Escape');await page.waitForTimeout(450);
    const firstEscape=await page.evaluate(()=>document.activeElement?.id);
    await page.keyboard.press('Escape');await page.waitForTimeout(700);
    const secondEscape=await page.evaluate(()=>document.activeElement?.id);
    const log=await page.locator('#event-log').innerText();
    await page.setViewportSize({width:1100,height:850});
    return {nested,firstEscape,secondEscape,log,dialogs:await page.getByRole('alertdialog').count()};
  });
  await step(`${engine}:dark-rtl`,async()=> {
    await loaded(page,`${base}?mode=dark&dir=rtl&scheme=standard`);
    await page.screenshot({path:path.join(output,`${engine}-dark-rtl.png`),fullPage:true});
    const colors=await Promise.all(['primaryContainer','secondaryContainer','tertiaryContainer','primary','secondary','tertiary','surface'].map(s=>measure(page,`#color-${s}`)));
    const recording=await motion(page,`${engine}-rtl-standard-collapse`,true);
    const axe=await new AxeBuilder({page}).analyze();
    await writeFile(path.join(output,`${engine}-axe-dark-rtl.json`),JSON.stringify(axe,null,2));
    return {colors,recording,violations:axe.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}))};
  });
  await step(`${engine}:responsive`,async()=> {
    await loaded(page,`${base}?font=200`);
    await page.setViewportSize({width:320,height:568});
    await page.screenshot({path:path.join(output,`${engine}-320-large-text.png`),fullPage:true});
    const measured=await Promise.all(['#narrow','#long','#text-small','#scroll-action'].map(s=>measure(page,s)));
    const overflow=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));
    await page.locator('#toggle').click();await page.waitForTimeout(850);
    await page.screenshot({path:path.join(output,`${engine}-320-collapsed.png`),fullPage:true});
    await page.locator('#scroll-action').click();
    await page.locator('#scroll-parent').evaluate((n:HTMLElement)=>n.scrollTop=50);
    await page.setViewportSize({width:568,height:320});
    await page.locator('#scroll-action').click();
    return {measured,overflow,collapsed:await Promise.all(['#narrow','#long'].map(s=>measure(page,s))),log:await page.locator('#event-log').innerText()};
  });
  await step(`${engine}:reduced-forced`,async()=> {
    await page.setViewportSize({width:1100,height:850});
    await page.emulateMedia({reducedMotion:'reduce',forcedColors:'active'});
    await loaded(page);
    const collapsed=await motion(page,`${engine}-reduced-collapse`);
    await page.locator('#focus-native').click();
    await page.keyboard.press('Space');
    await page.screenshot({path:path.join(output,`${engine}-forced-focus.png`),fullPage:true});
    const focused=await measure(page,'#native-default');
    const expanded=await motion(page,`${engine}-reduced-expand`);
    return {collapsed,expanded,focused};
  });
  result.browsers[`${engine}Console`]=consoleLog;
  const video=page.video();
  await context.close();
  result.browsers[`${engine}Video`]=await video?.path();
  await step(`${engine}:touch`,async()=> {
    const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:engine!=='firefox'});
    const touch=await ctx.newPage();await loaded(touch);
    await touch.locator('#native-default').tap();
    await touch.locator('#toggle').tap();await touch.waitForTimeout(800);
    await touch.locator('#motion-small').tap();
    await touch.screenshot({path:path.join(output,`${engine}-touch.png`),fullPage:true});
    const value={log:await touch.locator('#event-log').innerText(),collapsed:await measure(touch,'#motion-small'),pointer:await touch.evaluate(()=>({coarse:matchMedia('(pointer:coarse)').matches,hover:matchMedia('(hover:hover)').matches}))};
    await ctx.close();return value;
  });
  if(engine==='chromium') {
    await step('chromium:production-next',async()=> {
      const ctx=await browser.newContext();const next=await ctx.newPage();const logs:any[]=[];next.on('pageerror',e=>logs.push(String(e)));next.on('console',m=>{if(m.type()==='error'){logs.push(m.text());}});
      await next.goto('http://127.0.0.1:3100/fabs');await next.locator('[data-testid="server-extended-fab"]').waitFor();
      await next.getByRole('button',{name:'Toggle extended label'}).click();await next.waitForTimeout(850);
      const snapshot=await next.locator('[data-testid="collapsible-fab"]').ariaSnapshot();
      await next.screenshot({path:path.join(output,'next-hydrated.png'),fullPage:true});
      const hydration={snapshot,logs,server:await next.locator('[data-testid="server-extended-fab"]').evaluate(n=>({tag:n.tagName,text:n.textContent,height:n.getBoundingClientRect().height}))};
      await ctx.close();const nojs=await browser.newContext({javaScriptEnabled:false});const server=await nojs.newPage();await server.goto('http://127.0.0.1:3100/fabs');const html=await server.content();await writeFile(path.join(output,'next-server.html'),html);await server.locator('[data-testid="server-extended-fab"]').screenshot({path:path.join(output,'next-server-button.png')});const initial=await server.locator('[data-testid="server-extended-fab"]').getAttribute('aria-label');await nojs.close();return {hydration,initial};
    });
  }
  await browser.close();await save();
}
result.finishedAt=new Date().toISOString();await save();console.log('DONE',result.browsers);
