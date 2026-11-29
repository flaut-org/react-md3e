import { chromium,firefox,webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir,writeFile,readFile } from 'node:fs/promises';
const out='test-results/ui-review/2026-11-28/avatar';
const result:any={at:new Date().toISOString(),runs:[],touch:null};
const nativeUrl='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/avatar/native-v2.html';
const harnessUrl='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/avatar/harness.html';
const measure=async(page:any,selector:string)=>page.locator(selector).evaluate((n:HTMLElement)=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return{width:r.width,height:r.height,x:r.x,y:r.y,hidden:n.hidden,display:s.display,visibility:s.visibility,html:n.outerHTML,hit:r.width?document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id:null}});
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  await mkdir('/private/tmp/react-md3e-qa-firefox-avatar',{recursive:true});
  const browser=await type.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-avatar'}}:{});
  const run:any={browser:name,version:browser.version(),errors:[],console:[]};result.runs.push(run);
  const context=await browser.newContext({viewport:{width:800,height:650}});const page=await context.newPage();
  page.on('pageerror',(e)=>run.errors.push(String(e)));page.on('console',(m)=>{if(['error','warning'].includes(m.type()))run.console.push(m.text())});
  await page.goto(nativeUrl);await page.locator('[data-harness-version="avatar-native-v2"]').waitFor();await page.waitForTimeout(120);
  run.hidden={bare:await measure(page,'#bare'),initials:await measure(page,'#initials'),image:await measure(page,'#image')};
  run.hiddenAria=await page.locator('#comparisons').ariaSnapshot();
  await page.screenshot({path:`${out}/images/${name}-minimal-hidden.png`});
  await page.locator('#toggle').click();run.shown={bare:await measure(page,'#bare'),initials:await measure(page,'#initials'),image:await measure(page,'#image')};
  await page.locator('#toggle').click();run.hiddenAgain={bare:await measure(page,'#bare'),initials:await measure(page,'#initials'),image:await measure(page,'#image')};
  await page.locator('#before').focus();await page.keyboard.press('Tab');run.plainTab=await page.evaluate(()=>document.activeElement?.id);
  await page.locator('#before').focus();await page.keyboard.press('Alt+Tab');run.altTab=await page.evaluate(()=>document.activeElement?.id);
  await page.locator('#passive').evaluate((n)=>n.remove());await page.locator('#before').focus();await page.keyboard.press('Tab');run.barePlainTab=await page.evaluate(()=>document.activeElement?.id);
  run.nativeKeyboardEquivalent=run.plainTab===run.barePlainTab&&run.plainTab!=='passive';
  const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:800}});const server=await noJs.newPage();
  await server.goto('http://127.0.0.1:3100/selection-controls');
  run.noJs={initial:await measure(server,'[data-testid="initial-avatar"]'),image:await measure(server,'[data-testid="server-image-avatar"]'),small:await measure(server,'[data-testid="small-avatar"]'),imageSrc:await server.locator('[data-testid="server-image-avatar"] img').getAttribute('src'),aria:await server.locator('[data-testid="server-controls"]').ariaSnapshot()};
  if(name==='chromium'){await server.locator('[data-testid="server-controls"]').screenshot({path:`${out}/images/next-ssr-nojs.png`});}
  await noJs.close();
  await page.goto('http://127.0.0.1:3100/selection-controls');await page.getByTestId('server-image-avatar').locator('img').waitFor();await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('[data-testid="server-image-avatar"] img')?.naturalWidth>0&&!document.querySelector('[data-testid="server-image-avatar"] img')?.hasAttribute('data-loading'));
  run.hydrated={root:await measure(page,'[data-testid="server-image-avatar"]'),img:await page.getByTestId('server-image-avatar').locator('img').evaluate((n:HTMLImageElement)=>({natural:n.naturalWidth,visible:getComputedStyle(n).visibility,outer:n.outerHTML}))};
  if(name==='chromium'){
    await page.goto('http://127.0.0.1:3100/streaming');await page.getByTestId('streamed-avatar').waitFor();run.streamed=await measure(page,'[data-testid="streamed-avatar"]');
    await page.getByTestId('streamed-avatar').screenshot({path:`${out}/images/next-streamed-avatar.png`});
    const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const tp=await touch.newPage();
    await tp.route('**/qa-avatar-network/**',(route)=>route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#156ab3"/></svg>'}));
    await tp.goto(harnessUrl);await tp.locator('[data-harness-version="avatar-v1"]').waitFor();
    result.touch={viewport:await tp.evaluate(()=>({inner:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})),before:await tp.evaluate(()=>window.avatarEvents)};
    await tp.locator('#forwarded').tap();result.touch.after=await tp.evaluate(()=>window.avatarEvents);result.touch.clickCount=result.touch.after.filter((e:any)=>e.type==='root-click').length;
    await tp.locator('#choose-success').tap();await tp.waitForFunction(()=>document.querySelector<HTMLImageElement>('#dynamic img')?.naturalWidth>0);result.touch.dynamic=await measure(tp,'#dynamic');
    await tp.locator('#direction').tap();await tp.locator('#native-panel').screenshot({path:`${out}/images/touch390-rtl-native.png`});
    result.touch.axe=(await new AxeBuilder({page:tp}).include('#fallback-matrix').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations;
    await touch.close();
  }
  await context.close();await browser.close();console.log(JSON.stringify({browser:name,hiddenWidths:Object.fromEntries(Object.entries(run.hidden).map(([k,v]:any)=>[k,v.width])),keyboard:{plain:run.plainTab,alt:run.altTab,bare:run.barePlainTab,equivalent:run.nativeKeyboardEquivalent},serverImageSrc:run.noJs.imageSrc,errors:run.errors}));
}
const raw=JSON.parse(await readFile(`${out}/raw/audit-results.json`,'utf8'));
function contrast(fg:string,bg:string){const lum=(color:string)=>{const c=color.match(/[\d.]+/g)!.slice(0,3).map(Number).map((v)=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return c[0]*0.2126+c[1]*0.7152+c[2]*0.0722};const a=lum(fg),b=lum(bg);return(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)}
result.contrast=raw.runs.map((r:any)=>({browser:r.browser,light:contrast(r.initialMatrix[0].color,r.initialMatrix[0].background),dark:contrast(r.dark.color,r.dark.background)}));
await writeFile(`${out}/raw/supplemental-results.json`,JSON.stringify(result,null,2));
console.log(JSON.stringify({touch:result.touch,contrast:result.contrast}));
