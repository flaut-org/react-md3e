import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/toolbar-overflow/harness-v1.html';
const results = { firstUiCheckAt: new Date().toISOString(), cases: [], errors: [], console: [] };
await fs.writeFile(path.join(dir, 'first-ui-time.json'), JSON.stringify({ firstUiCheckAt: results.firstUiCheckAt }, null, 2));
const browser = await chromium.launch();
results.browser = browser.version();
const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, locale: 'en-US', deviceScaleFactor: 1 });
const page = await context.newPage();
page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') results.console.push({ type: msg.type(), text: msg.text() }); });
page.on('pageerror', (error) => results.errors.push(String(error)));
const rect = (element) => { const b = element.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; };
async function ready(query = '') {
  await page.goto(base + query);
  await page.locator('[data-harness-version="toolbar-overflow-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const preconditions = await page.evaluate(() => ({ marker: document.querySelector('main').dataset.harnessVersion, width: innerWidth, clientWidth: document.documentElement.clientWidth, overlay: !!document.querySelector('vite-error-overlay'), rootWidth: document.querySelector('#overflow').clientWidth }));
  if (preconditions.overlay || preconditions.width !== 1000) throw new Error('Invalid fixture precondition ' + JSON.stringify(preconditions));
  return preconditions;
}
async function snapshot(label) {
  const data = await page.evaluate(() => {
    const box = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return { x:r.x,y:r.y,width:r.width,height:r.height,display:s.display,visibility:s.visibility,overflow:s.overflow,inert:!!el.closest('[inert]'),ariaHidden:!!el.closest('[aria-hidden="true"]') }; };
    const root = document.querySelector('#overflow');
    return { config: window.qa.state(), viewport: { width:innerWidth,height:innerHeight,bodyWidth:document.body.scrollWidth }, root:box(root), actions:[...root.querySelectorAll('[data-md3-toolbar-overflow-action]')].map(el=>({id:el.dataset.md3ToolbarOverflowAction,overflowed:el.dataset.overflowed,box:box(el),button:box(el.querySelector('button'))})), trigger:box(root.querySelector('[data-md3-toolbar-overflow-trigger]')), active:{id:document.activeElement.id,text:document.activeElement.textContent,inert:!!document.activeElement.closest('[inert]')}, menuItems:[...document.querySelectorAll('[role^="menuitem"]')].map(el=>({text:el.textContent,role:el.getAttribute('role'),disabled:el.getAttribute('aria-disabled'),box:box(el)})), scroll:{pageX:scrollX,pageY:scrollY,localX:root.scrollLeft,localY:root.scrollTop} };
  });
  results.cases.push({ label, ...data });
  return data;
}
try {
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-toolbar--floating-with-overflow-menu&viewMode=story');
  await page.getByRole('button', { name: 'More commands', exact:true }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('button', { name:'More commands',exact:true }).click();
  await page.waitForTimeout(450);
  results.cases.push({ label:'built-storybook', menuText:await page.getByRole('menu').innerText(), expanded:await page.getByRole('button',{name:'More commands',exact:true}).getAttribute('aria-expanded') });
  await page.screenshot({ path:path.join(dir,'storybook-open.png') });
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Resize parent'}).click();
  await page.waitForTimeout(450);
  results.cases.push({ label:'storybook-grow', visible:await page.getByRole('toolbar').innerText() });

  await ready('?width=520');
  for (const width of [520,300,180,180.5,640]) {
    await page.evaluate((width)=>window.qa.set({width}),width);
    await page.waitForTimeout(400);
    await snapshot('width-'+width);
    const trigger=page.getByRole('button',{name:'More commands',exact:true});
    if(await trigger.isVisible()) {
      await trigger.click();await page.waitForTimeout(400);await snapshot('open-'+width);await page.keyboard.press('Escape');
    }
  }
  await page.screenshot({path:path.join(dir,'wide-controls.png')});
  await ready('?width=300');
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);
  const axe = await new AxeBuilder({page}).analyze();
  results.axe = axe.violations.map(({id,impact,description,nodes})=>({id,impact,description,nodes:nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
  await page.screenshot({path:path.join(dir,'narrow-open.png')});
  await page.keyboard.press('Escape');
  await snapshot('escape-pointer-first');
  await page.locator('#after').focus(); await page.keyboard.press('Shift+Tab');await snapshot('shift-tab-entry');
  await page.keyboard.press('End');await snapshot('keyboard-end');
  await page.keyboard.press('Enter');await page.waitForTimeout(400);await snapshot('keyboard-menu');
  await page.keyboard.press('Home');await page.keyboard.press('Enter');await page.waitForTimeout(250);await snapshot('keyboard-activate');

  await ready('?width=300');
  await page.locator('#before').click();await page.keyboard.press('Tab');await snapshot('fresh-keyboard-entry');
  await page.keyboard.press('End');await page.keyboard.press('Space');await page.waitForTimeout(400);await snapshot('space-open');
  await page.keyboard.press('Escape');await page.keyboard.press('Tab');await snapshot('tab-exit');
  await page.keyboard.press('Shift+Tab');await page.keyboard.press('Shift+Tab');await snapshot('shift-tab-exit');

  await ready('?width=640');
  await page.getByRole('button',{name:'Gamma',exact:true}).click();
  await page.evaluate(()=>window.qa.set({width:180}));await page.waitForTimeout(450);await snapshot('shrink-focused-control');
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);
  await page.getByRole('menuitem',{name:'Gamma',exact:true}).focus();
  await page.evaluate(()=>window.qa.set({width:640}));await page.waitForTimeout(500);await snapshot('grow-focused-menu-item');
  await page.evaluate(()=>window.qa.set({width:180}));await page.waitForTimeout(400);
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);
  await page.getByRole('menuitem',{name:'Delta',exact:true}).focus();
  await page.evaluate(()=>window.qa.set({extra:false}));await page.waitForTimeout(500);await snapshot('remove-focused-menu-item');

  await ready('?width=180');
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);
  await page.getByRole('menuitemcheckbox',{name:'Marks',exact:true}).click();await page.waitForTimeout(350);
  await page.evaluate(()=>window.qa.set({width:850}));await page.waitForTimeout(400);await snapshot('shared-toggle-return');
  await page.getByRole('button',{name:'Marks',exact:true}).click();await page.evaluate(()=>window.qa.set({width:180}));await page.waitForTimeout(400);
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);await snapshot('shared-toggle-menu');

  await ready('?width=300&hidden=1');await snapshot('hidden-native-comparison');
  results.hidden = await page.evaluate(()=>({componentDisplay:getComputedStyle(document.querySelector('#overflow')).display,componentRects:document.querySelector('#overflow').getClientRects().length,nativeDisplay:getComputedStyle(document.querySelector('#native-hidden')).display,nativeRects:document.querySelector('#native-hidden').getClientRects().length,ref:window.qa.state().refTag,prop:document.querySelector('#overflow').dataset.native}));
  await page.screenshot({path:path.join(dir,'hidden-native-comparison.png')});

  await ready('?width=90&never=1');await snapshot('never-boundary');
  await page.locator('#before').click();await page.keyboard.press('Tab');await page.keyboard.press('End');await snapshot('never-local-reveal');
  await page.screenshot({path:path.join(dir,'never-local-scroll.png')});

  await ready('?width=180&vertical=1&rtl=1&dark=1&brand=forest');
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);await snapshot('vertical-rtl-dark');
  await page.screenshot({path:path.join(dir,'vertical-rtl-dark.png')});

  await ready('?width=300&clip=1');
  await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(400);await snapshot('clipped-parent-menu');
  results.clippedHit = await page.getByRole('menuitem',{name:'Delta',exact:true}).evaluate(el=>{const b=el.getBoundingClientRect();return el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));});
  await page.screenshot({path:path.join(dir,'clipped-parent-menu.png')});
  await page.keyboard.press('Escape');await page.getByRole('button',{name:'Open Dialog',exact:true}).click();await page.waitForTimeout(600);
  await page.getByRole('button',{name:'Nested more',exact:true}).click();await page.waitForTimeout(400);
  results.cases.push({label:'nested-dialog',menu:await page.getByRole('menu').innerText(),focus:await page.evaluate(()=>document.activeElement.textContent)});
  await page.screenshot({path:path.join(dir,'nested-dialog.png')});
  await page.getByRole('menuitem',{name:'Delta',exact:true}).click();await page.waitForTimeout(300);
  results.cases.push({label:'nested-activation',events:await page.locator('#event-log').innerText(),dialogVisible:await page.getByRole('dialog').isVisible()});
} catch(error) { results.fatal=String(error);console.error(error); }
finally { await fs.writeFile(path.join(dir,'main-results.json'),JSON.stringify(results,null,2));await context.close();await browser.close(); }
console.log(JSON.stringify({cases:results.cases.map(c=>c.label),errors:results.errors,console:results.console,hidden:results.hidden,axe:results.axe,fatal:results.fatal,browser:results.browser}));
