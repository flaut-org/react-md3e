import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('test-results/ui-review/2026-11-28/tooltip');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tooltip/harness.html';
const results = [];
const firstUiCheckAt = new Date().toISOString();
await writeFile(path.join(root, 'first-ui-check.json'), JSON.stringify({firstUiCheckAt}, null, 2));
for (const [name, engine] of Object.entries({chromium, firefox, webkit})) {
  const outputDir = path.join(root, name);
  await mkdir(outputDir, {recursive:true});
  await mkdir(`/private/tmp/react-md3e-qa-firefox-tooltip`, {recursive:true});
  const browser = await engine.launch({headless:true, ...(name === 'firefox' ? {env: {...process.env, CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tooltip'}} : {})});
  const context = await browser.newContext({viewport:{width:1024,height:768}, reducedMotion:'no-preference'});
  const page = await context.newPage();
  const consoleLog = [];
  page.on('console', msg => { if (['error','warning'].includes(msg.type())) consoleLog.push({type:msg.type(),text:msg.text(),url:page.url()}); });
  page.on('pageerror', error => consoleLog.push({type:'pageerror',text:error.stack,url:page.url()}));
  const record = {browser:name, version:browser.version(), cases:[], console:consoleLog};
  results.push(record);
  const save = async () => writeFile(path.join(root,'core-results.json'), JSON.stringify({firstUiCheckAt,results},null,2));
  const snapshot = async (filename) => page.screenshot({path:path.join(outputDir, filename+'.png'),animations:'allow'});
  const load = async (params='') => { await page.goto(url+'?'+params); await expect(page.locator('[data-harness-version]')).toHaveAttribute('data-harness-version','tooltip-v1'); await page.evaluate(() => document.fonts.ready); };
  const run = async (title, fn) => { const entry={title,started:new Date().toISOString()}; record.cases.push(entry); try {entry.data=await fn();entry.outcome='PASS';}catch(e){entry.outcome='FAIL';entry.error=String(e.stack); await snapshot('failure-'+record.cases.length).catch(()=>{});} await save(); console.log(name+': '+title+' '+entry.outcome); };
  const geometry=async() => page.evaluate(()=>{const tip=document.querySelector('[data-testid="tip"]'); const trigger=document.getElementById('trigger'); const style=tip && getComputedStyle(tip); const rect=(n)=>{if(!n)return null;const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}};return {tip:rect(tip),trigger:rect(trigger),side:tip?.parentElement?.getAttribute('data-side'),align:tip?.parentElement?.getAttribute('data-align'),style:style&&{padding:style.padding,fontSize:style.fontSize,lineHeight:style.lineHeight,color:style.color,backgroundColor:style.backgroundColor,borderRadius:style.borderRadius,transition:style.transition,dir:style.direction},html:tip?.outerHTML,active:document.activeElement?.id,viewport:{width:innerWidth,height:innerHeight}}});
  await run('built Storybook plain and rich',async()=>{
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-tooltip--playground&viewMode=story');
    const trigger=page.getByRole('button',{name:'Hover or focus',exact:true});
    await trigger.hover(); await expect(page.getByRole('tooltip')).toBeVisible();await page.waitForTimeout(500);await snapshot('storybook-plain');
    await page.getByRole('tooltip').hover();await page.waitForTimeout(250);await expect(page.getByRole('tooltip')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('tooltip')).toHaveCount(0);
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-tooltip--rich-with-actions&viewMode=story');
    await page.keyboard.press('Tab');await expect(page.getByRole('dialog',{name:'Baggage allowance'})).toBeVisible();await page.waitForTimeout(500);await snapshot('storybook-rich');
    await page.keyboard.press('Tab');const focused=await page.evaluate(()=>document.activeElement?.textContent);return {focused};
  });
  await run('plain semantics, prior description, keyboard and Escape',async()=>{
    await load('described');
    const closed=await page.locator('#trigger').evaluate(n=>({describedby:n.getAttribute('aria-describedby'),references:n.getAttribute('aria-describedby')?.split(' ').map(id=>({id,exists:!!document.getElementById(id)}))}));
    const closedAxe=await new AxeBuilder({page}).analyze();await writeFile(path.join(outputDir,'axe-closed.json'),JSON.stringify(closedAxe,null,2));
    await page.keyboard.press('Tab');await expect(page.locator('#outside')).toBeFocused();await page.keyboard.press('Tab');
    await expect(page.getByRole('tooltip')).toBeVisible();await expect(page.locator('#trigger')).toBeFocused();await expect(page.locator('#trigger')).toHaveAccessibleName('Baggage');await expect(page.locator('#trigger')).toHaveAccessibleDescription('Additional baggage guidance Carry-on baggage: 8 kg.');await page.waitForTimeout(400);await snapshot('plain-focused');
    const open=await geometry();const axe=await new AxeBuilder({page}).analyze();await writeFile(path.join(outputDir,'axe-plain.json'),JSON.stringify(axe,null,2));
    await page.keyboard.press('Escape');await expect(page.getByRole('tooltip')).toHaveCount(0);await expect(page.locator('#trigger')).toBeFocused();
    return {closed,open,violations:axe.violations,closedIncomplete:closedAxe.incomplete.filter(v=>v.id==='aria-valid-attr-value')};
  });
  await run('default hover delay and hoverability',async()=>{
    await load();await page.locator('#trigger').hover();await page.waitForTimeout(300);const early=await page.getByRole('tooltip').count();expect(early).toBe(0);await page.waitForTimeout(400);await expect(page.getByRole('tooltip')).toBeVisible();await page.waitForTimeout(400);
    const r=await page.getByRole('tooltip').boundingBox();const t=await page.locator('#trigger').boundingBox();
    await page.mouse.move(t.x+t.width/2,t.y-2,{steps:8});await page.mouse.move(r.x+r.width/2,r.y+r.height/2,{steps:12});await page.waitForTimeout(300);await expect(page.getByRole('tooltip')).toBeVisible();await snapshot('plain-hovered');
    await page.locator('#outside').hover();await page.waitForTimeout(500);await expect(page.getByRole('tooltip')).toHaveCount(0);return {early,rect:r};
  });
  await run('rich keyboard actions and nonmodal focus departure',async()=>{
    await load('variant=rich');await page.keyboard.press('Tab');await page.keyboard.press('Tab');await expect(page.locator('#trigger')).toBeFocused();await expect(page.getByRole('dialog',{name:'Baggage information'})).toBeVisible();await expect(page.locator('#trigger')).toHaveAttribute('aria-haspopup','dialog');await expect(page.getByRole('dialog')).not.toHaveAttribute('aria-modal','true');
    await page.keyboard.press('Tab');await expect(page.locator('#action-one')).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('#counts')).toHaveText('Clicks 0; Actions 1');await expect(page.getByRole('dialog')).toBeVisible();await snapshot('rich-action-focused');
    const axe=await new AxeBuilder({page}).analyze();await writeFile(path.join(outputDir,'axe-rich.json'),JSON.stringify(axe,null,2));
    await page.keyboard.press('Shift+Tab');await expect(page.locator('#trigger')).toBeFocused();await page.keyboard.press('Tab');await page.keyboard.press('Escape');await expect(page.locator('#trigger')).toBeFocused();await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.keyboard.press('Shift+Tab');await page.keyboard.press('Tab');await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.keyboard.press('Tab');await expect(page.locator('#after')).toBeFocused();await expect(page.getByRole('dialog')).toHaveCount(0);
    return {violations:axe.violations,events:await page.evaluate(()=>window.__tooltipAudit.events)};
  });
  await run('rich hover -> pointer actions and Escape focus restoration',async()=>{
    await load('variant=rich&arrow');await page.locator('#trigger').hover();await expect(page.getByRole('dialog')).toBeVisible();await expect(page.locator('#trigger')).not.toBeFocused();await page.waitForTimeout(450);const geo=await geometry();await page.getByRole('dialog').hover();await page.waitForTimeout(200);await page.locator('#action-one').click();await expect(page.locator('#counts')).toHaveText('Clicks 0; Actions 1');await page.locator('#outside').hover();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await expect(page.locator('#trigger')).toBeFocused();return geo;
  });
  await run('persistent click and outside dismissal',async()=>{
    await load('variant=rich&persistent');await page.locator('#trigger').hover();await page.waitForTimeout(700);await expect(page.getByRole('dialog')).toHaveCount(0);await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.waitForTimeout(200);await expect(page.getByRole('dialog')).toHaveCount(0);await page.locator('#trigger').click();await expect(page.getByRole('dialog')).toBeVisible();await page.locator('#outside').hover();await page.waitForTimeout(300);await expect(page.getByRole('dialog')).toBeVisible();await page.locator('#outside').click();await expect(page.getByRole('dialog')).toHaveCount(0);return await page.evaluate(()=>window.__tooltipAudit.events);
  });
  await run('title boundary and disabled states',async()=>{
    const states=[];for(const title of ['null','false','true','empty','array','zero']){await load('state=open&title='+title);await page.waitForTimeout(350);const count=await page.getByRole('tooltip').count();const text=count?await page.getByRole('tooltip').innerText():null;states.push({title,count,text});expect(count).toBe(title==='zero'?1:0);}
    for(const variant of ['plain','rich']){await load('state=open&disabled&variant='+variant);await page.locator('#trigger').click();await expect(page.locator('[data-md3-tooltip]')).toHaveCount(0);await expect(page.locator('#counts')).toHaveText('Clicks 1; Actions 0');}return states;
  });
  await run('controlled cancellation and state ownership',async()=>{
    const states=[];for(const variant of ['plain','rich']){for(const cancel of ['open','prevent']){await load('variant='+variant+'&state=closed&cancel='+cancel);await page.locator('#trigger').hover();await page.waitForTimeout(700);expect(await page.locator('[data-md3-tooltip]').count()).toBe(0);states.push({variant,cancel,events:await page.evaluate(()=>window.__tooltipAudit.events)});}
      await load('variant='+variant+'&state=closed&cancel=close');await page.locator('#trigger').hover();await expect(page.locator('[data-md3-tooltip]')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('[data-md3-tooltip]')).toBeVisible();states.push({variant,cancel:'close',events:await page.evaluate(()=>window.__tooltipAudit.events)});
      await load('variant='+variant+'&state=hold');await page.locator('#trigger').hover();await page.waitForTimeout(700);expect(await page.locator('[data-md3-tooltip]').count()).toBe(0);states.push({variant,hold:true,events:await page.evaluate(()=>window.__tooltipAudit.events)});
    }return states;
  });
  await run('all placements and RTL logical alignment',async()=>{
    const rows=[];for(const rtl of [false,true]){for(const placement of ['top','top-start','top-end','bottom','bottom-start','bottom-end','left','left-start','left-end','right','right-start','right-end']){await load('state=open&variant=rich&noactions&placement='+placement+(rtl?'&rtl':''));await expect(page.getByRole('dialog')).toBeVisible();await page.waitForTimeout(350);const g=await geometry();expect(g.side).toBe(placement.split('-')[0]);expect(g.tip.x).toBeGreaterThanOrEqual(7);expect(g.tip.y).toBeGreaterThanOrEqual(7);expect(g.tip.right).toBeLessThanOrEqual(1017);expect(g.tip.bottom).toBeLessThanOrEqual(761);if(placement==='bottom-start'){expect(Math.abs((rtl?g.tip.right:g.tip.x)-(rtl?g.trigger.right:g.trigger.x))).toBeLessThanOrEqual(1);}rows.push({rtl,placement,...g});} } await snapshot('rtl-rich');return rows;
  });
  await run('viewport corners and constrained long body',async()=>{
    const rows=[];for(const edge of ['top-left','top-right','bottom-left','bottom-right']){await load('state=open&variant=rich&long&arrow&edge='+edge);await page.waitForTimeout(450);const g=await geometry();expect(g.tip.x).toBeGreaterThanOrEqual(7);expect(g.tip.y).toBeGreaterThanOrEqual(7);expect(g.tip.right).toBeLessThanOrEqual(1017);expect(g.tip.bottom).toBeLessThanOrEqual(761);rows.push({edge,...g});}
    await page.setViewportSize({width:240,height:180});await load('state=open&variant=rich&long&longactions&font2');await page.waitForTimeout(600);const g=await geometry();await snapshot('boundary-240x180-large-text');rows.push({boundary:'240x180+font2',...g});expect(g.tip.x).toBeGreaterThanOrEqual(7);expect(g.tip.y).toBeGreaterThanOrEqual(7);expect(g.tip.right).toBeLessThanOrEqual(233);expect(g.tip.bottom).toBeLessThanOrEqual(173);return rows;
  });
  await run('hidden parent and nested overlay integration',async()=>{
    await page.setViewportSize({width:1024,height:768});const rows=[];for(const parent of ['hidden','dialog','popover']){await load('variant=rich&parent='+parent);await page.locator('#trigger').hover();await expect(page.locator('[data-testid="tip"]')).toBeVisible();await page.waitForTimeout(450);await page.locator('#action-one').click();await expect(page.locator('#counts')).toHaveText('Clicks 0; Actions 1');const geo=await geometry();await snapshot('integration-'+parent);await page.keyboard.press('Escape');await expect(page.locator('[data-testid="tip"]')).toHaveCount(0);if(parent==='dialog')await expect(page.getByRole('alertdialog',{name:'Outer dialog'})).toBeVisible();if(parent==='popover')await expect(page.getByRole('dialog',{name:'Outer popover'})).toBeVisible();rows.push({parent,...geo,events:await page.evaluate(()=>window.__tooltipAudit.events)});}return rows;
  });
  await run('dynamic size and scroll anchor tracking',async()=>{
    await load('variant=rich&dynamic');await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.keyboard.press('Tab');await expect(page.locator('#action-one')).toBeFocused();await page.keyboard.press('Enter');await page.waitForTimeout(500);await expect(page.locator('#action-one')).toBeFocused();const dynamic=await geometry();await snapshot('dynamic-content');
    await load('state=open&variant=rich&parent=scroll');await page.waitForTimeout(450);const before=await geometry();await page.locator('#anchor-host').evaluate(n=>n.scrollTop=30);await page.waitForTimeout(350);const after=await geometry();expect(Math.abs((after.tip.y-before.tip.y)-(after.trigger.y-before.trigger.y))).toBeLessThanOrEqual(1);return {dynamic,before,after};
  });
  await run('theme colors, forced colors, rapid interactions',async()=>{
    const rows=[];for(const brand of ['material','forest','expressive']){for(const scheme of ['light','dark']){await load('state=open&variant=rich&brand='+brand+'&scheme='+scheme);await page.waitForTimeout(400);rows.push({brand,scheme,...await geometry()});await snapshot('theme-'+brand+'-'+scheme);}}
    if(name==='chromium'){await page.emulateMedia({forcedColors:'active'});await load('state=open');await page.waitForTimeout(350);await snapshot('forced-colors');rows.push({forcedColors:await geometry()});await page.emulateMedia({forcedColors:'none'});}
    await load('variant=rich&fast');for(let i=0;i<8;i++){await page.locator('#trigger').hover();await page.waitForTimeout(45);await page.locator('#outside').hover();}await page.waitForTimeout(500);await expect(page.locator('[data-md3-tooltip]')).toHaveCount(0);return rows;
  });
  await run('production Next SSR and hydration',async()=>{
    const response=await page.request.get('http://127.0.0.1:3100/tooltips');const text=await response.text();await writeFile(path.join(outputDir,'production-http.html'),text);expect(text).toContain('Server tooltip');await page.goto('http://127.0.0.1:3100/tooltips');await page.getByRole('button',{name:'Server tooltip',exact:true}).hover();await expect(page.getByRole('tooltip')).toHaveText('Server supplied content');await page.waitForTimeout(450);await snapshot('production-next');return {status:response.status(),triggerInServerHtml:text.includes('Server tooltip')};
  });
  await context.close();await browser.close();await save();
}
