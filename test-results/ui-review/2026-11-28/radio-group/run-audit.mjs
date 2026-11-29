import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = fileURLToPath(new URL('./', import.meta.url));
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/radio-group/harness.html';
const results = { startedAt: new Date().toISOString(), browsers: [], checks: [], console: [], errors: [] };
const selected = process.argv[2] || 'all';
const engines = selected === 'all' ? {chromium,firefox,webkit} : {[selected]:{chromium,firefox,webkit}[selected]};
const save = async () => writeFile(`${root}results-${selected}.json`, JSON.stringify(results,null,2));
const record = (name, actual, expected, pass, extra={}) => {
  const row = {name,actual,expected,pass,at:new Date().toISOString(),...extra};
  results.checks.push(row); console.log(JSON.stringify(row)); return row;
};
const wait = page => page.waitForTimeout(220);
const snap = async (page,name) => { const path=`${root}${name}.png`; await page.screenshot({path,fullPage:true,animations:'allow'});return path; };
const state = page => page.evaluate(() => {
  const group=document.querySelector('#main-group');
  const form=document.querySelector('#main-form');
  return {
    active:document.activeElement?.getAttribute('data-radio-id') || document.activeElement?.id,
    checked:[...group?.querySelectorAll('[role="radio"]')||[]].filter(el=>el.getAttribute('aria-checked')==='true').map(el=>el.getAttribute('data-radio-id') || el.id),
    radios:[...group?.querySelectorAll('[role="radio"]')||[]].map(el=>({id:el.getAttribute('data-radio-id') || el.id,checked:el.getAttribute('aria-checked'),disabled:el.getAttribute('aria-disabled'),readOnly:el.getAttribute('aria-readonly'),tabIndex:el.tabIndex})),
    inputs:[...group?.querySelectorAll('input')||[]].map(el=>({value:el.value,checked:el.checked,defaultChecked:el.defaultChecked,disabled:el.disabled,effectiveDisabled:el.matches(':disabled'),name:el.name,form:el.form?.id,required:el.required})),
    data:form ? [...new FormData(form)] : null,
    events:window.__rgEvents,
    attrs:group ? Object.fromEntries([...group.attributes].map(a=>[a.name,a.value])) : null,
  };
});
const visit = async (context,scenario,params={}) => {
  const page=await context.newPage();
  page.on('console',m=>{if(m.type()==='warning'||m.type()==='error')results.console.push({engine:context._qaEngine,scenario,type:m.type(),text:m.text()});});
  page.on('pageerror',e=>results.errors.push({engine:context._qaEngine,scenario,message:String(e)}));
  const timing=JSON.parse(await readFile(`${root}timing.json`,'utf8'));
  if(!timing.firstUiCheckAt){timing.firstUiCheckAt=new Date().toISOString(); await writeFile(`${root}timing.json`,JSON.stringify(timing,null,2));}
  await page.goto(`${base}?${new URLSearchParams({case:scenario,...params})}`,{waitUntil:'networkidle'});
  await page.locator('[data-harness-version="radio-group-v3"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  return page;
};

for(const [engineName,engine] of Object.entries(engines)){
  let browser;
  try{
    const options={headless:true};
    if(engineName==='firefox'){
      await mkdir('/private/tmp/react-md3e-qa-firefox-radio-group',{recursive:true});
      options.env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-radio-group'};
    }
    browser=await engine.launch(options);
    results.browsers.push({name:engineName,version:browser.version()});
    const context=await browser.newContext({viewport:{width:1000,height:900},locale:'en-US',timezoneId:'UTC',deviceScaleFactor:1});context._qaEngine=engineName;
    const prefix=`${engineName}`;
    // Built Storybook, no snapshots as oracle.
    const story=await context.newPage();
    for(const id of ['playground','controlled','horizontal','right-to-left','read-only','disabled']){
      const timing=JSON.parse(await readFile(`${root}timing.json`,'utf8'));
      if(!timing.firstUiCheckAt){timing.firstUiCheckAt=new Date().toISOString();await writeFile(`${root}timing.json`,JSON.stringify(timing,null,2));}
      await story.goto(`http://127.0.0.1:6106/iframe.html?id=components-radiogroup--${id}&viewMode=story&globals=a11y.manual:!true`,{waitUntil:'networkidle'});
      await story.getByRole('radiogroup').waitFor();
      if(id==='controlled')await story.getByRole('radio',{name:'Business'}).click();
      record(`${prefix}:storybook:${id}`,await story.getByRole('radiogroup').getAttribute('role'),'radiogroup',true);
      if(engineName==='chromium')await snap(story,`storybook-${id}`);
    }
    await story.close();
    let page=await visit(context,'keyboard');
    let s=await state(page);record(`${prefix}:default`,s,['main-a'],JSON.stringify(s.checked)==='["main-a"]');
    await page.locator('#before').click();await page.keyboard.press('Tab');
    record(`${prefix}:keyboard-entry`,await state(page),'active main-a',(await state(page)).active==='main-a');
    await page.keyboard.press('ArrowDown');s=await state(page);record(`${prefix}:arrow-select`,s,'main-b selected/focused',s.active==='main-b'&&s.checked[0]==='main-b');
    await page.keyboard.press('ArrowDown');s=await state(page);record(`${prefix}:readonly-arrow`,s,'readonly option may focus, cannot select',s.checked[0]==='main-b');
    await page.keyboard.press('Tab');s=await state(page);record(`${prefix}:keyboard-exit`,s,'after',s.active==='after');
    await page.keyboard.press('Shift+Tab');s=await state(page);record(`${prefix}:selected-reentry`,s,'checked main-b',s.active==='main-b');
    await snap(page,`${prefix}-reentry`);
    await page.close();
    // Pointer-first test uses a fresh page before any keyboard initialization.
    page=await visit(context,'controlled');await page.locator('[data-radio-id="main-b"]').click();await wait(page);s=await state(page);
    record(`${prefix}:controlled-pointer`,s,'main-b; one native callback',s.checked[0]==='main-b'&&s.events.filter(e=>e.kind==='change').length===1&&s.events.find(e=>e.kind==='change').native);
    await page.keyboard.press('Tab');s=await state(page);record(`${prefix}:pointer-first-tab-exit`,s,'after',s.active==='after');
    await page.keyboard.press('Shift+Tab');s=await state(page);record(`${prefix}:pointer-first-reentry`,s,'main-b',s.active==='main-b');
    const beforeRepeat=s.events.filter(e=>e.kind==='change').length;await page.keyboard.press('Space');s=await state(page);record(`${prefix}:repeat-space`,s,'one chosen, no change callback',s.checked[0]==='main-b'&&s.events.filter(e=>e.kind==='change').length===beforeRepeat);
    await page.keyboard.press('Shift+Tab');s=await state(page);record(`${prefix}:pointer-first-reverse-exit`,s,'before',s.active==='before');await page.close();
    for(const scenario of ['empty','held','null','cancel','disabled','readonly']){
      page=await visit(context,scenario);const initial=await state(page);
      await page.locator('[data-radio-id="main-b"]').click({force:true});await wait(page);s=await state(page);
      const expected=scenario==='empty'||scenario==='null'?'main-b':'main-a';
      record(`${prefix}:${scenario}:pointer`,{initial,after:s},expected,s.checked[0]===expected);
      if(scenario==='empty'){await page.locator('#before').click();await page.keyboard.press('Tab');record(`${prefix}:empty-selected-entry`,await state(page),'main-b',(await state(page)).active==='main-b');}
      if(['disabled','readonly'].includes(scenario)){await page.locator('[data-radio-id="main-b"]').focus();await page.keyboard.press('Space');record(`${prefix}:${scenario}:space`,await state(page),'main-a',(await state(page)).checked[0]==='main-a');}
      await page.close();
    }
    page=await visit(context,'empty');await page.locator('#before').click();await page.keyboard.press('Tab');s=await state(page);record(`${prefix}:empty-forward-entry`,s,'main-a',s.active==='main-a');await page.keyboard.press('ArrowUp');s=await state(page);record(`${prefix}:arrow-wrap`,s,'main-c',s.active==='main-c'&&s.checked[0]==='main-c');await page.close();
    page=await visit(context,'controlled',{row:'true',dir:'rtl'});await page.locator('#before').click();await page.keyboard.press('Tab');await page.keyboard.press('ArrowLeft');s=await state(page);record(`${prefix}:rtl-left-next`,s,'main-b',s.active==='main-b'&&s.checked[0]==='main-b');await page.keyboard.press('ArrowRight');s=await state(page);record(`${prefix}:rtl-right-previous`,s,'main-a',s.active==='main-a'&&s.checked[0]==='main-a');await page.close();
    // Native reset compares visible state, input checkedness and successful controls.
    page=await visit(context,'reset');await page.locator('[data-radio-id="main-b"]').click();await page.locator('#native-b').check();const edited=await state(page);await page.locator('#reset').click();await page.waitForTimeout(350);s=await state(page);
    const native=await page.locator('#native-a').isChecked();record(`${prefix}:native-reset`,{edited,reset:s,nativeRestored:native},'visible/native/form a; native comparison a',s.checked[0]==='main-a'&&s.inputs.find(i=>i.value==='a')?.checked&&s.data.some(([k,v])=>k==='choice'&&v==='a')&&native);await snap(page,`${prefix}-native-reset`);await page.close();
    for(const scenario of ['required','external']){
      page=await visit(context,scenario);const invalid=await page.locator('#main-form').evaluate(f=>f.checkValidity());await page.locator('#submit').click();const noSubmit=(await state(page)).events.filter(e=>e.kind==='submit').length===0;await page.locator('[data-radio-id="main-b"]').click();await page.locator('#submit').click();s=await state(page);record(`${prefix}:${scenario}:form`,{invalid,noSubmit,after:s},'invalid empty; submit choice b to correct form',!invalid&&noSubmit&&s.data.some(([k,v])=>k==='choice'&&v==='b')&&s.events.some(e=>e.kind==='submit'));await page.close();
    }
    page=await visit(context,'fieldset');await page.locator('[data-radio-id="fieldset-b"]').click({force:true});await page.locator('[data-radio-id="fieldset-c"]').focus();await page.keyboard.press('Space');
    const fs=await page.evaluate(()=>({checked:[...document.querySelectorAll('#fieldset-group [role="radio"][aria-checked="true"]')].map(e=>e.getAttribute('data-radio-id') || e.id),inputs:[...document.querySelectorAll('#fieldset-group input')].map(e=>({value:e.value,checked:e.checked,disabled:e.matches(':disabled')})),events:window.__rgEvents,data:[...new FormData(document.querySelector('#fieldset-form'))],nativeB:document.querySelector('#native-fieldset-b').checked}));
    record(`${prefix}:fieldset-disabled`,fs,'no changes/callback, native disabled omits fieldset data',fs.checked[0]==='fieldset-a'&&!fs.events.some(e=>e.kind==='fieldset-change'));
    await page.locator('[data-radio-id="legend-b"]').click();await page.locator('#native-legend-b').check();const legend=await page.evaluate(()=>({checked:document.querySelector('[data-radio-id="legend-b"]').getAttribute('aria-checked'),native:document.querySelector('#native-legend-b').checked,data:[...new FormData(document.querySelector('#fieldset-form'))]}));record(`${prefix}:first-legend-exception`,legend,'both b controls usable/submitted',legend.checked==='true'&&legend.native&&legend.data.some(([k,v])=>k==='legend'&&v==='b'));await snap(page,`${prefix}-fieldset`);await page.close();
    page=await visit(context,'hidden');const hidden=await page.evaluate(()=>({group:{display:getComputedStyle(document.querySelector('#main-group')).display,rects:document.querySelector('#main-group').getClientRects().length,hidden:document.querySelector('#main-group').hidden},native:{display:getComputedStyle(document.querySelector('#native-hidden')).display,rects:document.querySelector('#native-hidden').getClientRects().length}}));await page.locator('#before').click();await page.keyboard.press('Tab');hidden.tab=(await state(page)).active;record(`${prefix}:native-hidden`,hidden,'hidden group display none/0 rects; Tab after',hidden.group.rects===0&&hidden.tab==='after');await snap(page,`${prefix}-hidden`);await page.close();
    page=await visit(context,'dynamic');await page.locator('[data-radio-id="main-b"]').click();await page.locator('#disable-b').click();s=await state(page);record(`${prefix}:disable-selected`,s,'selected b retained but omitted from FormData',s.checked[0]==='main-b'&&!s.data.some(([k])=>k==='choice'));await page.locator('#remove-b').click();s=await state(page);record(`${prefix}:remove-selected`,s,'no visible/native checked value or submitted choice',s.checked.length===0&&!s.inputs.some(i=>i.checked)&&!s.data.some(([k])=>k==='choice'));await page.locator('#set-null').click();await page.locator('[data-radio-id="main-a"]').click();s=await state(page);record(`${prefix}:dynamic-recover`,s,'main-a',s.checked[0]==='main-a');await page.close();
    page=await visit(context,'error');const ax=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();record(`${prefix}:axe`,ax.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),'no axe violations',ax.violations.length===0);record(`${prefix}:public-dom`,await state(page),'ref DIV/native props + names',await page.locator('#main-group').getAttribute('data-ref-native')==='true');if(engineName==='chromium')await snap(page,'error-described');await page.close();
    // Nested overlay group integration, do not audit overlay choreography.
    page=await visit(context,'overlay');await page.locator('#open-dialog').click();await page.locator('#open-popover').click();await page.locator('[data-radio-id="overlay-b"]').click();await page.keyboard.press('ArrowDown');const ov=await page.evaluate(()=>({active:document.activeElement.getAttribute('data-radio-id') || document.activeElement.id,overlay:document.querySelector('[data-radio-id="overlay-c"]').getAttribute('aria-checked'),sibling:document.querySelector('[data-radio-id="sibling-a"]').getAttribute('aria-checked'),data:[...new FormData(document.querySelector('#popover-form'))]}));record(`${prefix}:nested-overlay`,ov,'overlay c, sibling a',ov.overlay==='true'&&ov.sibling==='true'&&ov.data.some(([k,v])=>k==='overlay'&&v==='c'));if(engineName==='chromium')await snap(page,'nested-overlay');await page.keyboard.press('Escape');await page.keyboard.press('Escape');await page.close();
    // Production SSR/prehydration & hydrated composition.
    const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:900}});const server=await nojs.newPage();await server.goto('http://127.0.0.1:3100/selection-controls',{waitUntil:'domcontentloaded'});const ssr=await server.getByRole('radio',{name:'Server first'}).getAttribute('aria-checked');const ssrGroup=await server.getByRole('radio',{name:'Server first'}).locator('xpath=ancestor::*[@role="radiogroup"]').getAttribute('role');record(`${prefix}:ssr-nojs`,{ssr,ssrGroup},'server selected a in styled group',ssr==='true'&&ssrGroup==='radiogroup');if(engineName==='chromium')await snap(server,'ssr-nojs');await nojs.close();
    const hydrated=await context.newPage();const hydrationErrors=[];hydrated.on('pageerror',e=>hydrationErrors.push(String(e)));hydrated.on('console',m=>{if(m.type()==='error'&&/hydration|mismatch/i.test(m.text()))hydrationErrors.push(m.text());});await hydrated.goto('http://127.0.0.1:3100/selection-controls',{waitUntil:'networkidle'});await hydrated.getByRole('radiogroup',{name:'Cabin',exact:true}).getByRole('radio',{name:'Business',exact:true}).click();record(`${prefix}:hydration`,{errors:hydrationErrors,business:await hydrated.getByRole('radiogroup',{name:'Cabin',exact:true}).getByRole('radio',{name:'Business',exact:true}).getAttribute('aria-checked')},'business selected, no hydration errors',hydrationErrors.length===0&&await hydrated.getByRole('radiogroup',{name:'Cabin',exact:true}).getByRole('radio',{name:'Business',exact:true}).getAttribute('aria-checked')==='true');await hydrated.goto('http://127.0.0.1:3100/streaming',{waitUntil:'networkidle'});const streaming=await hydrated.getByRole('radio',{name:'Streamed radio'}).getAttribute('aria-checked');record(`${prefix}:streaming`,{streaming},'streamed radio true',streaming==='true');await hydrated.close();
    await context.close();
    await browser.close();
  }catch(error){results.errors.push({engine:engineName,message:String(error),stack:error.stack});console.error(error);if(browser)await browser.close();}
  await save();
}
results.finishedAt=new Date().toISOString();await save();
