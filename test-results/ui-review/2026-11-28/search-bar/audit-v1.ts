import { chromium, firefox, webkit, type Browser, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = fileURLToPath(new URL('./', import.meta.url));
const artifacts = join(dir, 'artifacts');
await mkdir(artifacts, {recursive:true});
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/harness.html';
const results: any = { startedAt: new Date().toISOString(), firstUiCheckAt: null, checks: [], browsers: {}, console: [], motion: [], source: 'audit-v1.ts' };
const check = (browser: string, name: string, pass: boolean, detail: any) => { results.checks.push({browser,name,status:pass?'PASS':'FAIL',detail}); console.log(`${browser}: ${pass?'PASS':'FAIL'} ${name}`); };
const save = async () => writeFile(join(artifacts,'audit-v1.json'),JSON.stringify(results,null,2));
const box = async (page: Page, selector: string) => page.locator(selector).evaluate((node) => {const b=node.getBoundingClientRect();const s=getComputedStyle(node);return {x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom,display:s.display,fontSize:s.fontSize,lineHeight:s.lineHeight,color:s.color,background:s.backgroundColor,boxShadow:s.boxShadow,outline:s.outline,borderRadius:s.borderRadius};});
async function ready(page: Page, query='') {
  if (!results.firstUiCheckAt) { results.firstUiCheckAt = new Date().toISOString(); await save(); }
  await page.goto(`${base}${query}`,{waitUntil:'domcontentloaded'});
  await page.locator('[data-harness-version="search-bar-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(100);
}
async function edit(page: Page, selector: string, value: string) {
  await page.locator(selector).click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.type(value);
}
const logs = async (page:Page) => page.evaluate(() => (window as any).qaLog);
const clearLogs = async (page:Page) => page.evaluate(() => (window as any).qaClearLog());
const fd = async (page:Page, id:string) => page.evaluate((id)=>Array.from(new FormData(document.getElementById(id) as HTMLFormElement)),id);
async function snapshot(page:Page,name:string) {await page.screenshot({path:join(artifacts,name),fullPage:true,animations:'allow'});}

for (const [name, type] of Object.entries({chromium,firefox,webkit})) {
  let browser: Browser | undefined;
  try {
    if (name==='firefox') {await mkdir('/private/tmp/react-md3e-qa-firefox-search-bar',{recursive:true});}
    browser = await type.launch({headless:true, ...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-search-bar'}}:{})});
    results.browsers[name]=browser.version();
    const context = await browser.newContext({viewport:{width:1000,height:850},deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC',recordVideo:{dir:join(artifacts,`${name}-videos`),size:{width:1000,height:850}}});
    const page=await context.newPage();
    page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){results.console.push({browser:name,type:m.type(),text:m.text(),url:page.url()});}});
    page.on('pageerror',e=>results.console.push({browser:name,type:'pageerror',text:e.message,url:page.url()}));
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-searchbar--with-query&viewMode=story',{waitUntil:'domcontentloaded'});
    if (!results.firstUiCheckAt) {results.firstUiCheckAt = new Date().toISOString();await save();}
    await page.getByRole('searchbox',{name:'Search',exact:true}).waitFor();
    await page.evaluate(()=>document.fonts.ready);
    const storyValue=await page.getByRole('searchbox').inputValue();
    await page.getByRole('button',{name:'Clear search',exact:true}).click();
    check(name,'built Storybook query and clear',storyValue==='Paris'&&await page.getByRole('searchbox').inputValue()==='',{storyValue,after:await page.getByRole('searchbox').inputValue()});
    await snapshot(page,`${name}-storybook-cleared.png`);

    await ready(page);
    const g=await box(page,'#main-bar');
    const i=await box(page,'#main-input');
    check(name,'default geometry refs and semantics',Math.abs(g.width-360)<=1&&Math.abs(g.height-56)<=1&&i.fontSize==='16px', {root:g,input:i,refs:await page.evaluate(()=>(window as any).qaRefs),attrs:await page.locator('#main-input').evaluate(n=>({role:n.getAttribute('role'),type:n.getAttribute('type'),label:n.getAttribute('aria-label'),placeholder:n.getAttribute('placeholder'),expanded:n.getAttribute('aria-expanded'),haspopup:n.getAttribute('aria-haspopup')}))});
    await page.locator('#before').focus();
    await page.keyboard.press('Tab');
    const first=await page.evaluate(()=>document.activeElement?.id);
    await page.keyboard.press('Tab');
    const second=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));
    await page.keyboard.press('Tab');
    const third=await page.evaluate(()=>document.activeElement?.id);
    await page.keyboard.press('Tab');
    const fourth=await page.evaluate(()=>document.activeElement?.id);
    await page.keyboard.press('Shift+Tab');
    const backwards=await page.evaluate(()=>document.activeElement?.id);
    check(name,'fresh keyboard Tab and ShiftTab path',name==='webkit'||(first==='main-input'&&second==='Erase query'&&third==='trail'&&fourth==='submit'&&backwards==='trail'),{first,second,third,fourth,backwards,webkitPlatformControlRequired:name==='webkit'});
    await clearLogs(page);
    await edit(page,'#main-input','Porto & 東京');
    await page.keyboard.press('Enter');
    let l=await logs(page);
    check(name,'native Enter submits once and preserves input focus',l.filter((r:any)=>r.kind==='search'&&r.id==='main').length===1&&l.filter((r:any)=>r.kind==='submit').length===1&&await page.locator('#main-input').evaluate(n=>n===document.activeElement),l);
    await page.locator('#main-bar [data-md3-search-clear]').click();
    l=await logs(page);
    check(name,'clear callback reason count and focus',await page.locator('#main-input').inputValue()===''&&l.filter((r:any)=>r.reason==='clear').length===1&&await page.locator('#main-input').evaluate(n=>n===document.activeElement),l);
    await edit(page,'#controlled input','Updated');
    await edit(page,'#frozen input','Changed');
    check(name,'controlled updating and frozen values',await page.locator('#controlled input').inputValue()==='Updated'&&await page.locator('#frozen input').inputValue()==='Frozen',{updating:await page.locator('#controlled input').inputValue(),frozen:await page.locator('#frozen input').inputValue(),logs:await logs(page)});
    for(const id of ['cancel-false','cancel-default','cancel-key']) {
      await clearLogs(page);await page.locator(`#${id} input`).press('Enter');l=await logs(page);
      check(name,`${id} cancels native submission`,l.filter((r:any)=>r.kind==='submit').length===0,l);
    }
    await page.locator('#required input').click();await page.keyboard.type('abcdefghi');
    await page.locator('#native-required').click();await page.keyboard.type('abcdefghi');
    check(name,'accepted maxlength and required native constraints',await page.locator('#required input').inputValue()==='abcde'&&await page.locator('#native-required').inputValue()==='abcde',{component:await page.locator('#required input').inputValue(),native:await page.locator('#native-required').inputValue(),required:await page.locator('#required input').evaluate((n:any)=>n.required)});
    await clearLogs(page);await page.locator('#main-input').evaluate(n=>n.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,cancelable:true,isComposing:true})));l=await logs(page);
    check(name,'composition-confirmation Enter suppresses search callback',!l.some((r:any)=>r.kind==='search'),{logs:l,limit:'Synthetic composing key probe; real OS IME unverified'});
    const beforeEscape=await page.locator('#controlled input').inputValue();await page.locator('#controlled input').press('Escape');
    check(name,'Escape preserves native type=text query',await page.locator('#controlled input').inputValue()===beforeEscape,{beforeEscape,after:await page.locator('#controlled input').inputValue()});
    await page.locator('#main-input').focus();await page.keyboard.press('Tab');
    await snapshot(page,`${name}-main-focus.png`);

    await ready(page,'?case=native');
    await edit(page,'#ordinary input','Edited');await edit(page,'#bare','Edited');await edit(page,'#external input','Changed external');await edit(page,'#bare-external','Changed external');
    await clearLogs(page);await page.locator('#native-reset').click();await page.waitForTimeout(50);
    check(name,'native reset restores initial uncontrolled pair and external owner',await page.locator('#ordinary input').inputValue()==='Initial'&&await page.locator('#bare').inputValue()==='Initial'&&await page.locator('#external input').inputValue()==='Outside'&&await page.locator('#bare-external').inputValue()==='Outside',{component:await page.locator('#ordinary input').inputValue(),native:await page.locator('#bare').inputValue(),external:await page.locator('#external input').inputValue(),data:await fd(page,'native-form'),logs:await logs(page)});
    await clearLogs(page);await page.locator('#inherited').click({position:{x:6,y:28},force:true});await page.keyboard.type('x');await page.locator('#inherited [data-md3-search-clear]').click({force:true});
    const disabledData=await fd(page,'native-form');
    check(name,'fieldset inherited disabled blocks edit clear and serialization',await page.locator('#inherited input').isDisabled()&&await page.locator('#inherited input').inputValue()==='Disabled'&&!disabledData.some(([k])=>k==='inherited')&&(await logs(page)).every((r:any)=>r.id!=='inherited'),{disabledData,logs:await logs(page),active:await page.evaluate(()=>document.activeElement?.id)});
    await edit(page,'#legend input','Legend edit');await edit(page,'#bare-legend','Legend edit');
    check(name,'first legend native exception stays editable',await page.locator('#legend input').inputValue()==='Legend edit'&&await page.locator('#bare-legend').inputValue()==='Legend edit',{data:await fd(page,'native-form')});
    await page.locator('#readonly input').click();await page.keyboard.press('End');await page.keyboard.type('x');
    check(name,'readOnly focus serialization and no clear',await page.locator('#readonly input').inputValue()==='Read me'&&await page.locator('#readonly [data-md3-search-clear]').count()===0&&await page.locator('#readonly input').evaluate(n=>n===document.activeElement),{data:await fd(page,'native-form'),value:await page.locator('#readonly input').inputValue()});
    await clearLogs(page);await page.locator('#external input').press('Enter');
    check(name,'external native form Enter serializes once', (await logs(page)).filter((r:any)=>r.kind==='submit').length===1,{logs:await logs(page),data:await fd(page,'native-form')});
    await snapshot(page,`${name}-native.png`);

    await ready(page,'?case=hidden');
    const hidden={componentVisible:await page.locator('#hidden-root').isVisible(),nativeVisible:await page.locator('#native-hidden-div').isVisible(),inputVisible:await page.locator('#hidden-input input').isVisible(),bareInputVisible:await page.locator('#native-hidden-input').isVisible(),component:await box(page,'#hidden-root'),native:await box(page,'#native-hidden-div')};
    check(name,'accepted hidden root and input mirror native visibility',hidden.componentVisible===hidden.nativeVisible&&hidden.inputVisible===hidden.bareInputVisible,hidden);
    await page.locator('#after').focus();await page.locator('#inert input').evaluate((n:any)=>n.focus());
    check(name,'inert root prevents focus like native',await page.evaluate(()=>document.activeElement?.id)==='after',{active:await page.evaluate(()=>document.activeElement?.id)});
    await snapshot(page,`${name}-hidden.png`);

    for(const variant of [{width:240,dir:'ltr',mode:'light',brand:'material',large:false},{width:320,dir:'rtl',mode:'dark',brand:'forest',large:true},{width:360,dir:'rtl',mode:'light',brand:'expressive',large:false}]) {
      const q=`?case=stress&width=${variant.width}&dir=${variant.dir}&mode=${variant.mode}&brand=${variant.brand}&large=${variant.large?'1':'0'}`;
      await ready(page,q);await page.setViewportSize({width:390,height:700});await page.waitForTimeout(50);
      const stress=await box(page,'#stress-bar'),parent=await box(page,'#constrained'),input=await box(page,'#stress-bar input');
      const actionRects=await page.locator('#stress-bar button').evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return{x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height};}));
      const overflow=await page.evaluate(()=>({root:document.documentElement.scrollWidth-document.documentElement.clientWidth,body:document.body.scrollWidth-document.body.clientWidth,font:getComputedStyle(document.querySelector('#stress-bar input')!).fontSize,width:innerWidth,client:document.documentElement.clientWidth}));
      const overlaps=actionRects.map(r=>Math.max(0,Math.min(r.right,input.right)-Math.max(r.x,input.x)));
      check(name,`stress ${variant.width} ${variant.dir} ${variant.brand} large${variant.large}`,stress.width<=parent.width+1&&overlaps.every(x=>x<=0.5)&&overflow.root<=1,{variant,stress,parent,input,actionRects,overlaps,overflow});
      await page.locator('#stress-bar [data-md3-search-clear]').click();await page.locator('#stress-bar input').click();await page.keyboard.type('New query');await page.locator('#stress-bar #trail').click();
      check(name,`stress controls operable ${variant.width} ${variant.dir}`,await page.locator('#stress-bar input').inputValue()==='New query'&&(await logs(page)).some((r:any)=>r.kind==='voice'),await logs(page));
      await snapshot(page,`${name}-stress-${variant.width}-${variant.dir}.png`);
    }
    await page.setViewportSize({width:1000,height:850});

    await ready(page,'?case=dialog&mode=dark');await page.locator('#open-dialog').click();await page.getByRole('searchbox',{name:'Dialog query'}).waitFor();
    await edit(page,'#dialog-bar input','Madrid');await page.locator('#dialog-bar [data-md3-search-clear]').click();await page.keyboard.type('Prague');await page.keyboard.press('Enter');
    check(name,'Dialog integration query clear submit focus',await page.locator('#dialog-bar input').inputValue()==='Prague'&&(await logs(page)).some((r:any)=>r.kind==='submit'&&r.id==='dialog')&&await page.locator('#dialog-bar input').evaluate(n=>n===document.activeElement),await logs(page));
    await snapshot(page,`${name}-dialog.png`);await page.keyboard.press('Escape');await page.getByRole('searchbox',{name:'Dialog query'}).waitFor({state:'hidden'});
    await ready(page);
    const axe=await new AxeBuilder({page}).include('main').analyze();
    await writeFile(join(artifacts,`${name}-axe.json`),JSON.stringify(axe,null,2));
    check(name,'axe main static scan',axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>n.target)})));
    await context.close();
    await save();
  } catch(error) {results.checks.push({browser:name,name:'audit execution',status:'UNVERIFIED',error:String(error),stack:(error as Error).stack});console.log(name,error);await save();}
  finally {await browser?.close();}
}
results.finishedAt=new Date().toISOString();await save();
console.log(JSON.stringify({firstUiCheckAt:results.firstUiCheckAt,browsers:results.browsers,checks:results.checks.length,failures:results.checks.filter((r:any)=>r.status!=='PASS')},null,2));
