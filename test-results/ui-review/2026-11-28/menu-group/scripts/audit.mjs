import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url).pathname;
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-group/harness.html';
const output = { startedAt: new Date().toISOString(), engines: {}, attempts: [], scenarios: [] };
const order = JSON.parse(await readFile(`${root}discovery-order.json`, 'utf8'));
async function firstUi() { if (!order.firstUiCheckAt) { order.firstUiCheckAt = new Date().toISOString(); await writeFile(`${root}discovery-order.json`, JSON.stringify(order, null, 2)); } }
const save = async () => writeFile(`${root}artifacts/audit.json`, JSON.stringify(output, null, 2));
const delay = (page, n = 650) => page.waitForTimeout(n);
async function details(page) {
 return page.evaluate(() => {
  const rect = n => { const r = n.getBoundingClientRect(); return { x:r.x, y:r.y, width:r.width, height:r.height, right:r.right, bottom:r.bottom }; };
  const info = n => { const s = getComputedStyle(n); return { tag:n.tagName, role:n.getAttribute('role'), id:n.id, hidden:n.hidden, display:s.display, visibility:s.visibility, rect:rect(n), padding:s.padding, gap:s.gap, bg:s.backgroundColor, color:s.color, fontSize:s.fontSize, lineHeight:s.lineHeight, direction:s.direction, radius:[s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomRightRadius,s.borderBottomLeftRadius], clientWidth:n.clientWidth, scrollWidth:n.scrollWidth, ariaLabel:n.getAttribute('aria-label'), ariaLabelledBy:n.getAttribute('aria-labelledby'), text:n.textContent, testId:n.getAttribute('data-testid') }; };
  const groups = [...document.querySelectorAll('[data-md3-menu-group]')].map(g => {
   const caption = g.firstElementChild?.getAttribute('role')?.startsWith('menuitem') ? null : g.firstElementChild;
   const ranges = [];
   if (caption) { const walker = document.createTreeWalker(caption, NodeFilter.SHOW_TEXT); for (let n; n = walker.nextNode();) { const r = document.createRange(); r.selectNodeContents(n); ranges.push(...[...r.getClientRects()].map(x=>({ x:x.x,y:x.y,width:x.width,height:x.height,right:x.right,bottom:x.bottom,text:n.textContent }))); } }
   const r = g.getBoundingClientRect(); const hit = r.width && r.height ? document.elementFromPoint(r.x+r.width/2,r.y+r.height/2) : null;
   return { ...info(g), caption:caption ? info(caption) : null, body:caption?.firstElementChild ? info(caption.firstElementChild) : null, ranges, hit:hit?.textContent, items:[...g.querySelectorAll('[role^="menuitem"]')].map(info) };
  });
  const menu = document.querySelector('[data-testid="qa-menu"]'); const bare = document.querySelector('#bare-group');
  const forced = [...document.querySelectorAll('[data-testid^="forced-"]')].map(info);
  return { marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'), innerWidth, clientWidth:document.documentElement.clientWidth, viewport:{width:innerWidth,height:innerHeight}, menu:menu?info(menu):null, groups, bare:bare?info(bare):null, ref:window.qaRef?.(), forced, forcedMatches:matchMedia('(forced-colors:active)').matches, forcedColorAdjustSupport:CSS.supports('forced-color-adjust','none'), events:window.qaEvents, active:document.activeElement?.getAttribute('data-testid') || document.activeElement?.textContent?.slice(0,80) };
 });
}
async function scenario(browser, engine, name, query = '', { viewport = {width:800,height:640}, forcedColors, touch=false, action } = {}) {
 const context = await browser.newContext({ viewport, deviceScaleFactor:1, ...(touch ? {hasTouch:true,isMobile:engine==='chromium'}:{}), ...(forcedColors ? {forcedColors}: {}) });
 const page = await context.newPage();
 const errors = []; page.on('pageerror', e=>errors.push(e.message)); page.on('console', m=> { if (['error','warning'].includes(m.type())) errors.push(`${m.type()}: ${m.text()}`); });
 const row = { engine,name,query,startedAt:new Date().toISOString(),errors };
 try {
  await firstUi(); await page.goto(`${base}${query}`, {waitUntil:'networkidle'}); await page.locator('[data-harness-version="menu-group-v1"]').waitFor();
  if (query.includes('nested')) await page.getByTestId('open-dialog').click();
  if (touch) await page.getByTestId('opener').tap(); else await page.getByTestId('opener').click();
  await page.getByTestId('qa-menu').waitFor({state:'visible'}); await delay(page);
  row.initial = await details(page); row.aria = await page.getByTestId('qa-menu').ariaSnapshot();
  if (action) await action(page,row);
  row.final = await details(page);
  const screenshot = `artifacts/${engine}-${name}.png`;
  await page.screenshot({path:`${root}${screenshot}`,animations:'allow'}); row.screenshot=screenshot;
  row.finishedAt=new Date().toISOString();
 } catch(e) { row.error = String(e); output.attempts.push({engine,name,error:String(e)}); }
 finally { output.scenarios.push(row); await context.close(); await save(); }
 return row;
}
for (const [engine,type] of Object.entries({chromium,firefox,webkit})) {
 let browser;
 try {
  if (engine==='firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-menu-group',{recursive:true});
  browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-group'}}:{});
  output.engines[engine]={version:browser.version(),startedAt:new Date().toISOString()};
  if(engine==='chromium') {
   const page = await browser.newPage({viewport:{width:800,height:640}});
   const errors=[]; page.on('pageerror', e=>errors.push(e.message));
   await firstUi(); await page.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--vertical-menu-with-gap&viewMode=story',{waitUntil:'networkidle'});
   await page.getByRole('button',{name:'Vertical menu with gap',exact:true}).click(); await delay(page);
   output.storybook={url:page.url(),aria:await page.getByRole('menu').ariaSnapshot(),errors,screenshot:'artifacts/chromium-storybook.png'};
   await page.screenshot({path:`${root}artifacts/chromium-storybook.png`}); await page.keyboard.press('Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown');
   output.storybook.crossBoundaryFocus=await page.evaluate(()=>document.activeElement?.textContent); await page.keyboard.press('Escape'); await page.close(); await save();
  }
  await scenario(browser,engine,'grouped','',{action:async(page,row)=>{
   row.axe=(await new AxeBuilder({page}).include('[data-testid="qa-menu"]').withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations;
   await page.getByTestId('caption1-text').click(); row.captionClick={open:await page.getByTestId('qa-menu').isVisible(),events:await page.evaluate(()=>window.qaEvents)};
   await page.keyboard.press('Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); row.crossBoundaryFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
   await page.keyboard.press('Escape'); row.escapeFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
   await page.getByTestId('opener').press('ArrowDown'); await delay(page); await page.getByTestId('item-1').click(); row.activation=await page.evaluate(()=>window.qaEvents); await delay(page); await page.getByTestId('opener').click(); await delay(page);
   await page.getByTestId('update').click(); await delay(page,50); row.updatedAria=await page.getByTestId('qa-menu').ariaSnapshot();
  }});
  await scenario(browser,engine,'hidden','?hidden=1',{action:async(page,row)=>{
   row.hiddenAria=await page.getByTestId('qa-menu').ariaSnapshot(); await page.keyboard.press('Home'); row.hiddenFirstFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
   const item=page.getByTestId('item-1'); if(await item.isVisible()) { await item.click(); row.hiddenActivation=await page.evaluate(()=>window.qaEvents); await delay(page); await page.getByTestId('opener').click(); await delay(page); }
  }});
  await scenario(browser,engine,'zero','?label=zero');
  await scenario(browser,engine,'standard','?layout=standard&label=rich');
  await scenario(browser,engine,'aria','?name=aria');
  await scenario(browser,engine,'external','?name=external');
  await scenario(browser,engine,'single','?single=1');
  await scenario(browser,engine,'dark-rtl','?dark=1&rtl=1&vibrant=1&custom=1');
  await scenario(browser,engine,'forced','?vibrant=1',{forcedColors:'active'});
  await scenario(browser,engine,'keyboard-fresh','',{action:async(page,row)=>{
   await page.keyboard.press('Escape'); await page.getByTestId('opener').press('ArrowDown'); await delay(page);
   row.keyboardEntry=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid')); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); row.keyboardBoundary=await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
   await page.keyboard.press('Tab'); row.tabExit={open:await page.getByTestId('qa-menu').isVisible(),focus:await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'))}; await delay(page);
   await page.getByTestId('opener').press('ArrowDown'); await delay(page); await page.keyboard.press('Shift+Tab'); row.shiftTabExit={open:await page.getByTestId('qa-menu').isVisible(),focus:await page.evaluate(()=>document.activeElement?.getAttribute('data-testid'))};
  }});
  if(engine==='chromium') {
   await scenario(browser,engine,'long-enlarged','?long=1&enlarged=1',{viewport:{width:320,height:640},action:async(page,row)=>{row.axe=(await new AxeBuilder({page}).include('[data-testid="qa-menu"]').withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations;}});
   await scenario(browser,engine,'long-rtl-short','?long=1&enlarged=1&rtl=1&dark=1&vibrant=1',{viewport:{width:320,height:240},action:async(page,row)=>{await page.keyboard.press('End'); row.scrolled=await details(page); await page.keyboard.press('Enter'); row.lastActivation=await page.evaluate(()=>window.qaEvents); await delay(page); await page.getByTestId('opener').click(); await delay(page);}});
   await scenario(browser,engine,'resize','?long=1',{viewport:{width:1024,height:720},action:async(page,row)=>{await page.setViewportSize({width:320,height:640}); await delay(page); row.resized=await details(page);}});
   await scenario(browser,engine,'nested-constrained','?nested=1&constrained=1',{action:async(page,row)=>{row.dialogAria=await page.getByRole('dialog').ariaSnapshot(); await page.getByTestId('item-final').click(); row.nestedActivation=await page.evaluate(()=>window.qaEvents); row.dialogRetained=await page.getByRole('dialog').isVisible(); await delay(page); await page.getByTestId('opener').click(); await delay(page);}});
   await scenario(browser,engine,'touch','',{viewport:{width:390,height:700},touch:true,action:async(page,row)=>{await page.getByTestId('caption1-text').tap(); row.captionTouchOpen=await page.getByTestId('qa-menu').isVisible(); await page.getByTestId('item-final').tap(); row.touchActivation=await page.evaluate(()=>window.qaEvents); await delay(page); await page.getByTestId('opener').tap(); await delay(page);}});
  }
 } catch(e) {output.attempts.push({engine,error:String(e)});}
 finally {if(browser)await browser.close(); await save();}
}
output.finishedAt=new Date().toISOString(); await save(); console.log(JSON.stringify({engines:output.engines,scenarios:output.scenarios.length,attempts:output.attempts,firstUiCheckAt:order.firstUiCheckAt}));
