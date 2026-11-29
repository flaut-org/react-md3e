import { webkit } from 'playwright';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const browser = await webkit.launch({ headless: true });
const out = { at: new Date().toISOString(), browser: browser.version(), nativeTabControl: [], rows: [] };
const context = await browser.newContext({ viewport: { width: 1024, height: 768 } });
const native = await context.newPage();
await native.setContent('<!doctype html><button id="plain-before">Plain native</button><button id="explicit" tabindex="0">Explicit native</button><a href="#native" id="link">Native link</a><input id="text" aria-label="Text"><button id="plain-after">Plain after</button>');
for (let i=0; i<6; i+=1) { await native.keyboard.press('Tab'); out.nativeTabControl.push(await native.evaluate(() => document.activeElement.id)); }
await native.close();
const focus = (p) => p.evaluate(() => ({ id: document.activeElement.id, role: document.activeElement.getAttribute('role'), name: document.activeElement.getAttribute('aria-label') }));
const fresh = async () => { const p = await context.newPage(); await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/harness-v1.html?mode=basic'); await p.waitForSelector('[data-harness-version="fab-menu-item-v1"]'); await p.evaluate(() => document.fonts.ready); const tabs=[]; for(let i=0;i<6;i+=1){await p.keyboard.press('Tab');tabs.push(await focus(p));if(tabs.at(-1).name==='Create actions'){break;}}return {p,tabs}; };
{
  const {p,tabs}=await fresh();const r={case:'keyboard-first',tabs,steps:[]};out.rows.push(r);
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(800); r.steps.push(await focus(p));
  for (const key of ['ArrowDown','ArrowDown','Enter','ArrowDown','Enter','ArrowDown','Space','Home','End','f']) { await p.keyboard.press(key); await p.waitForTimeout(50); r.steps.push({key,focus:await focus(p),events:await p.evaluate(()=>window.audit.events)}); }
  r.aria=await p.getByRole('menu',{name:'Create actions'}).ariaSnapshot(); await p.screenshot({path:path.join(dir,'images/webkit-keyboard-corrected.png'),animations:'allow'});
  await p.keyboard.press('Escape'); await p.waitForTimeout(800); r.escape=await focus(p); await p.close();
}
for (const key of ['Tab','Shift+Tab']) { const {p,tabs}=await fresh();await p.keyboard.press('Enter');await p.waitForTimeout(800);const before=await focus(p);await p.keyboard.press(key);await p.waitForTimeout(800);out.rows.push({case:'keyboard-exit',key,tabs,before,after:await focus(p),menuVisible:await p.getByRole('menu',{name:'Create actions'}).isVisible(),events:await p.evaluate(()=>window.audit.events)});await p.close(); }
await context.close();await browser.close();await writeFile(path.join(dir,'keyboard-webkit.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out));
