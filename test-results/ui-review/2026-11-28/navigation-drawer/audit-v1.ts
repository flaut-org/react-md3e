import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir = new URL('./', import.meta.url).pathname;
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-drawer/harness-v1.html';
const output: any = { startedAt: new Date().toISOString(), checks: [], scenarios: [], browsers: [], console: [], videos: [] };
await mkdir(`${dir}artifacts-v1`, { recursive: true });
await mkdir('/private/tmp/react-md3e-qa-firefox-navigation-drawer', { recursive: true });
const save = async () => writeFile(`${dir}audit-v1.json`, JSON.stringify(output, null, 2));
const check = (name: string, pass: boolean, data?: unknown) => { output.checks.push({ name, pass, data }); console.log(JSON.stringify({ name, pass })); };
async function scenario(name: string, action: () => Promise<void>) {
  const start = new Date().toISOString();
  try { await action(); output.scenarios.push({ name, start, status: 'completed' }); }
  catch (error) { output.scenarios.push({ name, start, status: 'error', error: String(error) }); console.log(name, String(error)); }
  await save();
}
async function gate(page: any, params: string) {
  await page.goto(`${base}?${params}`, { waitUntil: 'networkidle' });
  await expect(page.locator('[data-harness-version="nd-v1"]')).toHaveCount(1);
  await expect(page.locator('vite-error-overlay')).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready);
  const dimensions = await page.evaluate(() => ({ innerWidth, innerHeight, cssWidth: document.documentElement.clientWidth, version: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version') }));
  expect(dimensions.innerWidth).toBe(page.viewportSize().width);
  expect(dimensions.cssWidth).toBe(page.viewportSize().width);
  output.checks.push({ name: `gate ${params}`, pass: true, data: dimensions });
}
async function state(page: any) {
  return page.evaluate(() => ({ active: (document.activeElement as HTMLElement)?.id || document.activeElement?.getAttribute('data-testid') || document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName, log: (window as any).__qa?.log, refs: (window as any).__qa?.refs, scrollY, bodyOverflow: getComputedStyle(document.body).overflow }));
}
async function rects(page: any) {
  return page.evaluate(() => Object.fromEntries(['#qa-drawer', '[data-md3-navigation-popup]', '[data-md3-navigation-backdrop]', '[data-testid="item-0"]', '[data-testid="item-0"] [data-md3-navigation-surface]', '[data-testid="item-0"] [data-md3-navigation-icon]', '[data-testid="item-1"] [data-md3-navigation-inline-label] > span'].map((selector) => { const e = document.querySelector(selector); if (!e) return [selector, null]; const r = e.getBoundingClientRect(); const c = getComputedStyle(e); return [selector, { x:r.x,y:r.y,width:r.width,height:r.height, scrollHeight:(e as HTMLElement).scrollHeight,clientHeight:(e as HTMLElement).clientHeight, scrollWidth:(e as HTMLElement).scrollWidth,clientWidth:(e as HTMLElement).clientWidth, whiteSpace:c.whiteSpace, fontSize:c.fontSize, display:c.display,background:c.backgroundColor, color:c.color, topLeft:c.borderTopLeftRadius,topRight:c.borderTopRightRadius, direction:c.direction }]; })));
}
async function shot(page: any, name: string) { await page.screenshot({ path: `${dir}artifacts-v1/${name}.png`, fullPage: false, animations: 'allow' }); }
function watch(page: any, label: string) { page.on('console', (msg: any) => { if (['error','warning'].includes(msg.type())) output.console.push({ label,type:msg.type(),text:msg.text() }); }); page.on('pageerror',(error:any)=> output.console.push({label,type:'pageerror',text:String(error)})); }
output.firstUiCheckAt = new Date().toISOString(); await save();
{
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 } }); const page = await context.newPage(); watch(page,'storybook');
  await scenario('built-storybook', async () => {
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-navigationdrawer--standard&viewMode=story');
    await expect(page.getByRole('navigation', {name:'Mail navigation'})).toBeVisible();
    await page.evaluate(() => document.fonts.ready); await shot(page,'storybook-standard');
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-navigationdrawer--modal&viewMode=story');
    await page.getByRole('button',{name:'Open navigation drawer',exact:true}).click();
    await expect(page.getByRole('dialog',{name:'Mail navigation',exact:true})).toBeVisible();
    await page.waitForTimeout(800); await shot(page,'storybook-modal');
    output.storyAX = await page.locator('body').ariaSnapshot(); await page.keyboard.press('Escape');
  }); await context.close(); await browser.close();
}
for (const [name, engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const) {
  const browser = await engine.launch(name === 'firefox' ? {env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-navigation-drawer'}} : {});
  output.browsers.push({name,version:browser.version()});
  const context = await browser.newContext({ viewport:{width:1200,height:900}, locale:'en-US',timezoneId:'UTC' });
  const page = await context.newPage(); watch(page,name);
  await scenario(`${name}-standard-keyboard`, async () => {
    await gate(page,'variant=standard');
    const geometry:any = await rects(page); check(`${name} default dimensions`, Math.abs(geometry['#qa-drawer'].width-360)<=.5 && Math.abs(geometry['[data-testid="item-0"]'].height-56)<=.5 && Math.abs(geometry['[data-testid="item-0"] [data-md3-navigation-surface]'].width-336)<=.5,geometry);
    await page.locator('#before').click(); const sequence = [];
    for(let i=0;i<8;i++){await page.keyboard.press('Tab');sequence.push((await state(page)).active); if(await page.getByTestId('item-0').evaluate((e:any)=>e===document.activeElement))break;}
    if(name==='webkit' && !(await page.getByTestId('item-0').evaluate((e:any)=>e===document.activeElement))) {
      output.checks.push({name:'webkit ordinary Tab platform control',pass:false,data:sequence});
      await page.locator('#before').click(); for(let i=0;i<8;i++){await page.keyboard.press('Alt+Tab');sequence.push((await state(page)).active);if(await page.getByTestId('item-0').evaluate((e:any)=>e===document.activeElement))break;}
    }
    check(`${name} fresh keyboard entry`, await page.getByTestId('item-0').evaluate((e:any)=>e===document.activeElement),sequence);
    await page.keyboard.press('ArrowDown'); check(`${name} arrow focus no selection`,await page.getByTestId('item-1').evaluate((e:any)=>e===document.activeElement) && await page.getByTestId('item-0').getAttribute('aria-current')==='page',await state(page));
    await page.keyboard.press('Enter'); await expect(page.getByTestId('item-1')).toHaveAttribute('aria-current','page');
    await page.keyboard.press('Home'); await expect(page.getByTestId('item-0')).toBeFocused();
    await page.keyboard.press('End'); await expect(page.getByTestId('item-2')).toBeFocused();
    await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab'); check(`${name} Tab exits destinations`,(await state(page)).active==='Drawer note',await state(page));
    await page.keyboard.press(name==='webkit'?'Alt+Shift+Tab':'Shift+Tab'); await page.keyboard.press('Home');
    await page.keyboard.press(name==='webkit'?'Alt+Shift+Tab':'Shift+Tab'); check(`${name} ShiftTab exits standard`,(await state(page)).active==='final',await state(page));
    await shot(page,`${name}-standard`);
    output[`${name}standardAxe`] = (await new AxeBuilder({page}).analyze()).violations;
    output[`${name}standardAX`] = await page.locator('#qa-drawer').ariaSnapshot();
    await gate(page,'variant=standard&hidden');const hidden=await page.evaluate(()=>({drawer:getComputedStyle(document.querySelector('#qa-drawer')!).display,native:getComputedStyle(document.querySelector('#native-hidden')!).display,ref:(window as any).__qa.refs,prop:document.querySelector('#qa-drawer')?.getAttribute('data-native-prop')}));check(`${name} native hidden and ref`,hidden.drawer==='none'&&hidden.native==='none'&&hidden.ref.rootTag==='NAV'&&hidden.prop==='forwarded',hidden);
  });
  await scenario(`${name}-pointer-first-selection`,async()=>{
    await gate(page,'variant=standard');await page.getByTestId('item-1').click();await page.keyboard.press('ArrowDown');check(`${name} pointer-first arrows`,await page.getByTestId('item-2').evaluate((e:any)=>e===document.activeElement),await state(page));
    await page.getByTestId('item-1').click();check(`${name} repeat selected event count`,(await state(page)).log.filter((e:any)=>e.type==='selection').length===1,await state(page));
    await gate(page,'variant=standard&holdSelection');await page.getByTestId('item-1').click();check(`${name} controlled hold`,await page.getByTestId('item-0').getAttribute('aria-current')==='page',await state(page));
    await gate(page,'variant=standard&cancelSelection');await page.getByTestId('item-1').click();check(`${name} canceled selection`,await page.getByTestId('item-0').getAttribute('aria-current')==='page',await state(page));
  });
  await scenario(`${name}-modal-focus-state`,async()=>{
    await gate(page,'keepMounted'); await page.locator('#opener').click();const dialog=page.getByRole('dialog',{name:'Mail destinations',exact:true});await expect(dialog).toBeVisible();await page.waitForTimeout(800);
    check(`${name} initial focus`,await page.getByTestId('item-0').evaluate((e:any)=>e===document.activeElement),await state(page));
    check(`${name} modal dimensions`,Math.abs((await dialog.boundingBox())!.width-360)<=.5,await rects(page));
    await page.keyboard.press(name==='webkit'?'Alt+Shift+Tab':'Shift+Tab');check(`${name} backward containment`,await page.locator('#close-app').evaluate((e:any)=>e===document.activeElement),await state(page));
    await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');check(`${name} forward containment`,await page.getByTestId('item-0').evaluate((e:any)=>e===document.activeElement),await state(page));
    await page.getByTestId('item-1').click();await page.getByLabel('Drawer note',{exact:true}).fill('retained');
    output[`${name}modalAxe`] = (await new AxeBuilder({page}).analyze()).violations;output[`${name}modalAX`] = await page.locator('body').ariaSnapshot();
    await shot(page,`${name}-modal-focus`);await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();check(`${name} restored opener`,(await state(page)).active==='opener',await state(page));
    await page.locator('#opener').click();await expect(page.getByTestId('item-1')).toHaveAttribute('aria-current','page');await expect(page.getByLabel('Drawer note',{exact:true})).toHaveValue('retained');
    await page.locator('#nested-trigger').click();await expect(page.getByRole('dialog',{name:'Drawer options',exact:true})).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog',{name:'Drawer options',exact:true})).not.toBeVisible();check(`${name} nested Escape preserves drawer`,await dialog.isVisible()&&(await state(page)).active==='nested-trigger',await state(page));
    await page.mouse.click(1100,300);await expect(dialog).not.toBeVisible();check(`${name} backdrop reason`,(await state(page)).log.some((e:any)=>e.type==='close'&&e.data.reason==='backdropClick'),await state(page));
  });
  await scenario(`${name}-optouts-cancellation`,async()=>{
    for(const params of ['cancelClose','cancelClose=prevent','disableEscape']){await gate(page,params);await page.locator('#opener').click();await page.waitForTimeout(600);await page.keyboard.press('Escape');await page.waitForTimeout(250);check(`${name} retain ${params}`,await page.getByRole('dialog',{name:'Mail destinations',exact:true}).isVisible(),await state(page));}
    await gate(page,'initial=input&final');await page.locator('#opener').click();await page.waitForTimeout(700);check(`${name} initialFocus ref`,(await state(page)).active==='Drawer note',await state(page));await page.keyboard.press('Escape');await page.waitForTimeout(350);check(`${name} finalFocus ref`,(await state(page)).active==='final',await state(page));
  });
  await scenario(`${name}-boundaries`,async()=>{
    await page.setViewportSize({width:320,height:568});await gate(page,'long&constrained&large');await page.locator('#opener').click();await page.waitForTimeout(800);await shot(page,`${name}-compact-long-large`);const r:any=await rects(page);output[`${name}longGeometry`]=r;
    check(`${name} compact width and scrim`,Math.abs(r['[data-md3-navigation-popup]'].width-264)<=.5&&Math.abs(r['[data-md3-navigation-popup]'].x)<=.5,r);
    check(`${name} drawer long label single line`,r['[data-testid="item-1"] [data-md3-navigation-inline-label] > span'].height<=20.5,r['[data-testid="item-1"] [data-md3-navigation-inline-label] > span']);
    await page.getByTestId('item-0').click();await page.keyboard.press('End');await expect(page.getByTestId('item-23')).toBeFocused();output[`${name}endState`]=await state(page);await shot(page,`${name}-compact-end`);
    check(`${name} arrow scroll keeps page still`,(await state(page)).scrollY===0,await state(page));
    await page.setViewportSize({width:390,height:320});await page.waitForTimeout(250);await page.getByLabel('Drawer note',{exact:true}).scrollIntoViewIfNeeded();await page.getByLabel('Drawer note',{exact:true}).fill('reachable');await shot(page,`${name}-short-footer`);
    await page.setViewportSize({width:1024,height:768});await page.waitForTimeout(250);check(`${name} resize anchored`,Math.abs((await page.getByRole('dialog',{name:'Mail destinations',exact:true}).boundingBox())!.x)<=.5,await rects(page));await page.keyboard.press('Escape');
    await page.setViewportSize({width:1200,height:900});await gate(page,'dir=rtl&scheme=dark&brand=forest&constrained');await page.locator('#opener').click();await page.waitForTimeout(800);const rtl:any=await rects(page);check(`${name} RTL anchoring`,Math.abs(rtl['[data-md3-navigation-popup]'].x+rtl['[data-md3-navigation-popup]'].width-1200)<=.5,rtl);await shot(page,`${name}-rtl-dark-forest`);
    await page.emulateMedia({forcedColors:'active'});await page.getByTestId('item-0').press('ArrowDown');output[`${name}forcedColors`]=await page.evaluate(()=>({match:matchMedia('(forced-colors: active)').matches,adjust:CSS.supports('forced-color-adjust','auto')}));await shot(page,`${name}-forced-colors-focus`);await page.emulateMedia({forcedColors:'none'});
  });
  await scenario(`${name}-custom-host`,async()=>{
    for(const host of ['early','late']){await gate(page,`host=${host}`);if(host==='late')await page.locator('#show-host').click();await page.locator('#opener').click();await page.waitForTimeout(800);check(`${name} ${host} custom container`,await page.locator('#late-host [data-md3-navigation-popup]').count()===1,await page.locator('[data-md3-navigation-popup]').evaluate((e:any)=>({ancestors:Array.from((function*(node:any){while(node){yield node.id||node.tagName;node=node.parentElement}})(e))})));}
  });
  await context.close();await browser.close();await save();
}
output.finishedAt=new Date().toISOString();await save();console.log(JSON.stringify({firstUiCheckAt:output.firstUiCheckAt,browsers:output.browsers,failures:output.checks.filter((x:any)=>!x.pass),scenarioErrors:output.scenarios.filter((x:any)=>x.status==='error')}));
