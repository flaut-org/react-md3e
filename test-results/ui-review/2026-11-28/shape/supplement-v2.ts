import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root=path.resolve('test-results/ui-review/2026-11-28/shape');
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/shape/harness-v2.html';
const result:any={startedAt:new Date().toISOString(),errors:[],console:[],hiddenControls:[],colors:[],sources:[]};
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:1000,height:900}});
const page=await context.newPage();
page.on('pageerror',e=>result.errors.push(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))result.console.push({type:m.type(),text:m.text()});});
await page.goto(url);await page.locator('[data-harness-version="shape-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
result.marker=await page.locator('#scope').getAttribute('data-harness-version');
for(const color of ['surface','surfaceDim','surfaceBright','surfaceContainerLowest','surfaceContainerLow','surfaceContainer','surfaceContainerHigh','surfaceContainerHighest','inverseSurface','primary','primaryContainer','secondary','secondaryContainer','tertiary','tertiaryContainer','error','errorContainer']){
  await page.evaluate(c=>(window as any).qa.setColor(c),color);await page.waitForTimeout(10);
  result.colors.push(await page.locator('#live-shape').evaluate(n=>({color:n.getAttribute('data-color'),background:getComputedStyle(n).backgroundColor,foreground:getComputedStyle(n).color})));
}
await page.evaluate(()=>{(window as any).qa.setColor('primaryContainer');});
result.hiddenControls.push(await page.evaluate(()=>{
  const shape=document.getElementById('hidden-shape')!,bare=document.getElementById('hidden-control')!;
  const inspect=(n:HTMLElement)=>{const r=n.getBoundingClientRect();return {tag:n.tagName,id:n.id,hidden:n.hidden,inlineStyle:n.getAttribute('style'),display:getComputedStyle(n).display,width:r.width,height:r.height,rendered:n.getClientRects().length>0,hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id};};
  return {kind:'initial',shape:inspect(shape),bare:inspect(bare),rules:[...document.styleSheets].flatMap(sheet=>{try{return [...sheet.cssRules].map(r=>r.cssText).filter(x=>x.includes('.smdepta')&&x.includes('display:'));}catch{return [];}})};
}));
await page.locator('.native').screenshot({path:path.join(root,'images','hidden-native-control.png'),animations:'allow'});
await page.evaluate(()=>document.getElementById('hidden-shape')!.className='');
result.hiddenControls.push(await page.locator('#hidden-shape').evaluate(n=>({kind:'remove-only-generated-class',display:getComputedStyle(n).display,rendered:n.getClientRects().length>0,hidden:(n as HTMLElement).hidden})));
await page.reload();await page.locator('[data-harness-version="shape-v2"]').waitFor();
await page.emulateMedia({forcedColors:'active'});
result.forcedColors=await page.locator('#live-shape').evaluate(n=>({active:matchMedia('(forced-colors:active)').matches,background:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,adjust:getComputedStyle(n).forcedColorAdjust}));
await page.screenshot({path:path.join(root,'images','chromium-forced-colors.png'),clip:{x:0,y:0,width:1000,height:600},animations:'allow'});
await page.emulateMedia({forcedColors:'none'});
for(const brand of ['material','forest','expressive'])for(const scheme of ['light','dark']){
  await page.evaluate(({brand,scheme})=>{(window as any).qa.setBrand(brand);(window as any).qa.setScheme(scheme);},{brand,scheme});await page.waitForTimeout(20);
  result.colors.push(await page.locator('#live-shape').evaluate((n,meta)=>({...meta,background:getComputedStyle(n).backgroundColor,foreground:getComputedStyle(n).color,expectedBackground:getComputedStyle(n).getPropertyValue('--md-sys-color-primary-container'),expectedForeground:getComputedStyle(n).getPropertyValue('--md-sys-color-on-primary-container')}),{brand,scheme}));
}
await page.evaluate(()=>{(window as any).qa.setBrand('material');(window as any).qa.setScheme('light');(window as any).qa.setDirection('ltr');});
const ltr=await page.locator('#live-shape').evaluate(n=>getComputedStyle(n).clipPath);
await page.evaluate(()=>(window as any).qa.setDirection('rtl'));await page.waitForTimeout(20);
result.rtlSameClip=ltr===await page.locator('#live-shape').evaluate(n=>getComputedStyle(n).clipPath);
await page.setViewportSize({width:320,height:700});await page.evaluate(()=>{document.querySelector('main')!.style.fontSize='32px';});
await page.screenshot({path:path.join(root,'images','compact-large-text.png'),fullPage:true,animations:'allow'});
result.compact=await page.evaluate(()=>({width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,responsive:document.getElementById('responsive-shape')!.getBoundingClientRect().toJSON(),parent:document.getElementById('responsive-parent')!.getBoundingClientRect().toJSON(),shape:document.getElementById('live-shape')!.getBoundingClientRect().toJSON()}));
await page.setViewportSize({width:1000,height:900});await page.waitForTimeout(30);
result.resized=await page.locator('#responsive-shape').boundingBox();

const story=await context.newPage();await story.goto('http://127.0.0.1:6106/iframe.html?id=components-shape--gallery&viewMode=story');await story.locator('[data-md3-shape]').first().waitFor();await story.evaluate(()=>document.fonts.ready);
result.storybook={shapes:await story.locator('[data-md3-shape]').count()};await story.screenshot({path:path.join(root,'images','storybook-gallery.png'),fullPage:true,animations:'allow'});
await story.goto('http://127.0.0.1:6106/iframe.html?id=components-shape--morphing&viewMode=story');await story.locator('[data-md3-shape]').first().waitFor();
result.storybook.morphing=await story.locator('body').ariaSnapshot();await story.screenshot({path:path.join(root,'images','storybook-morphing.png'),fullPage:true,animations:'allow'});

const mobile=await browser.newContext({viewport:{width:320,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1});const touch=await mobile.newPage();await touch.goto(url);await touch.locator('[data-harness-version="shape-v2"]').waitFor();
result.touch={viewport:await touch.evaluate(()=>({width:innerWidth,clientWidth:document.documentElement.clientWidth}))};await touch.locator('#change').tap();await touch.waitForTimeout(800);
result.touch.afterChange={variant:await touch.locator('#live-shape').getAttribute('data-variant'),events:await touch.locator('#events').textContent(),focus:await touch.evaluate(()=>document.activeElement?.id)};await touch.locator('#rapid').tap();await touch.waitForTimeout(1000);result.touch.afterRapid={variant:await touch.locator('#live-shape').getAttribute('data-variant'),events:await touch.locator('#events').textContent()};
await touch.screenshot({path:path.join(root,'images','touch-compact.png'),clip:{x:0,y:0,width:320,height:700},animations:'allow'});
await mobile.close();

const server=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:900}});const nojs=await server.newPage();const response=await nojs.goto('http://127.0.0.1:3100/surfaces');result.server={status:response?.status(),shapeCount:await nojs.locator('[data-md3-shape]').count(),galleryCount:await nojs.locator('[data-testid="shape-gallery"] [data-md3-shape]').count(),namedCount:await nojs.getByRole('img',{name:'Favorite illustration'}).count()};
await nojs.locator('[data-testid="shape-gallery"]').screenshot({path:path.join(root,'images','next-nojs-catalog.png'),animations:'allow'});await writeFile(path.join(root,'raw','next-server.html'),await response!.text());await server.close();
const hydration=await context.newPage();const hydrationErrors:string[]=[];hydration.on('pageerror',e=>hydrationErrors.push(e.message));hydration.on('console',m=>{if(m.type()==='error')hydrationErrors.push(m.text());});await hydration.goto('http://127.0.0.1:3100/surfaces');await hydration.waitForTimeout(700);result.hydration={shapeCount:await hydration.locator('[data-md3-shape]').count(),errors:hydrationErrors};

for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
  const b=engine==='chromium'?browser:await type.launch({...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-shape'}}:{})});
  const c=await b.newContext({viewport:{width:1000,height:900},recordVideo:{dir:path.join(root,'video'),size:{width:1000,height:900}}});const p=await c.newPage();await p.goto(url);await p.locator('[data-harness-version="shape-v2"]').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
  const timing=await p.evaluate(()=>({date:Date.now(),performance:performance.now()}));await p.locator('#change').click();await p.waitForTimeout(1000);const video=await p.video()!.path();await c.close();result[`native-${engine}`]={video,timing};if(engine!=='chromium')await b.close();
}
await context.close();await browser.close();await writeFile(path.join(root,'raw','supplement-v2.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({...result,storybook:'retained',hiddenControls:result.hiddenControls.map((x:any)=>({...x,rules:undefined}))},null,2));
