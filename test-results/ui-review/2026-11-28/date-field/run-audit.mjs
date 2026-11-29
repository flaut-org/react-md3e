import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = fileURLToPath(new URL('./', import.meta.url));
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-field/harness-v1.html';
const results = { startedAt: new Date().toISOString(), cases: [], browsers: {}, console: [], images: [] };
const save = async (name, value) => writeFile(`${out}/${name}`, JSON.stringify(value, null, 2));
const check = async (id, fn) => { try { const data = await fn(); results.cases.push({ id, status: 'PASS', data }); } catch (error) { results.cases.push({ id, status: 'FAIL', error: error.stack }); } await save('execution.json',results); };
const sleep = (page, ms) => page.waitForTimeout(ms);
const watch = (page, label) => { page.on('console', m => { if (['warning','error'].includes(m.type())) results.console.push({ label,type:m.type(), text:m.text() }); }); page.on('pageerror',e => results.console.push({ label,type:'pageerror',text:e.message })); };
const gate = async (page, query = '') => {
  await page.goto(`${base}${query}`, { waitUntil:'networkidle' });
  await page.locator('[data-harness-version="date-field-harness-v1"]').waitFor();
  assert.equal(await page.locator('vite-error-overlay').count(),0);
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() => ({ marker:document.querySelector('[data-harness-version]').dataset.harnessVersion, innerWidth, clientWidth:document.documentElement.clientWidth, mode:window.qa.version, temporal:typeof Temporal, font:getComputedStyle(document.querySelector('input')).fontSize }));
};
const shot = async (page,name,fullPage=false) => { await page.screenshot({ path:`${out}/${name}.png`,fullPage,animations:'allow',caret:'hide' }); results.images.push(`${name}.png`); };
const snap = (page, ids=['reset','bare']) => page.evaluate(ids => ({
  inputs: Object.fromEntries(ids.map(id => { const n=document.getElementById(id); return [id, n ? { value:n.value, defaultValue:n.defaultValue, disabled:n.disabled, matchesDisabled:n.matches(':disabled'), readOnly:n.readOnly, valid:n.validity.valid, message:n.validationMessage, invalid:n.getAttribute('aria-invalid'), selection:[n.selectionStart,n.selectionEnd], form:n.form?.id } : null ]; })),
  forms: Object.fromEntries(['dates','associated','fieldset-form'].map(id => [id, document.getElementById(id) ? Object.fromEntries(new FormData(document.getElementById(id))) : null])),
  events:window.qa.events,
  focus:document.activeElement.id,
}),ids);
const adapter = { outputDir:out, outputPath:name=>`${out}/${name}`,attach:async()=>{} };

const browser = await chromium.launch({headless:true});
results.browsers.chromium = browser.version();
try {
  const context=await browser.newContext({viewport:{width:1280,height:900},locale:'en-US',timezoneId:'UTC'});
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  const page=await context.newPage(); watch(page,'chromium');
  const firstUiCheckAt = new Date().toISOString(); await save('execution-start.json',{firstUiCheckAt,discovery:JSON.parse(await readFile(`${out}/initial-inventory.meta.json`,'utf8'))});
  await check('built-storybook',async()=>{
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-datefield--playground&viewMode=story',{waitUntil:'networkidle'});
    await page.getByRole('textbox',{name:'Date',exact:true}).waitFor();
    await page.getByRole('textbox',{name:'Date',exact:true}).click();
    await page.getByRole('textbox',{name:'Date',exact:true}).pressSequentially('02292024');
    assert.equal(await page.getByRole('textbox',{name:'Date',exact:true}).inputValue(),'02/29/2024');
    await shot(page,'storybook-entry');
    return {title:await page.title(),value:await page.getByRole('textbox',{name:'Date',exact:true}).inputValue()};
  });
  await check('harness-gate',async()=>gate(page));
  await shot(page,'main-initial');
  await check('DF-01-keyboard-sections',async()=>{
    const f=page.locator('#entry'); await f.click();
    const first=await f.evaluate(n=>({value:n.value,selection:[n.selectionStart,n.selectionEnd]}));
    assert.deepEqual(first,{value:'mm/dd/yyyy',selection:[0,2]});
    await f.pressSequentially('02292024'); assert.equal(await f.inputValue(),'02/29/2024');
    await f.evaluate(n=>n.setSelectionRange(6,10)); await f.press('ArrowDown');
    assert.equal(await f.inputValue(),'02/29/2023'); assert.equal(await f.getAttribute('aria-invalid'),'true');
    const leap=await snap(page,['entry']);
    await f.press('ArrowUp'); assert.equal(await f.inputValue(),'02/29/2024');
    await f.press('ArrowLeft'); const left=await f.evaluate(n=>[n.selectionStart,n.selectionEnd]); assert.deepEqual(left,[3,5]);
    await f.press('ControlOrMeta+A');await f.press('Backspace'); assert.equal(await f.inputValue(),'mm/dd/yyyy');
    await f.pressSequentially('3'); assert.equal(await f.inputValue(),'03/dd/yyyy');
    await f.press('ControlOrMeta+A');await f.press('Backspace');await page.locator('#before').click(); assert.equal(await f.inputValue(),'');
    return {first,left,leap,final:await snap(page,['entry'])};
  });
  await check('DF-01-native-paste',async()=>{
    const f=page.locator('#entry');await f.click(); await f.press('ControlOrMeta+A');
    const pastes=[];
    for(const text of ['02/29/2024','02292024','02-29-2024','02.29.2024','02 29 2024']){
      await page.evaluate(text=>navigator.clipboard.writeText(text),text);await f.press('ControlOrMeta+A');await f.press('ControlOrMeta+V');
      pastes.push({text,...(await snap(page,['entry'])).inputs.entry,form:(await snap(page,['entry'])).forms.dates.entry});
    }
    await save('paste.json',pastes);
    assert.equal(pastes[0].form,'2024-02-29'); assert.equal(pastes[1].form,'2024-02-29');
    return pastes;
  });
  await check('DF-02-validation',async()=>{
    const entries=[];
    for(const [id,raw] of [['bounded','02/10/2024'],['bounded','03/20/2024'],['bounded','02/09/2024'],['bounded','03/21/2024'],['bounded','02/31/2024'],['bounded','02/29/2024'],['restricted','02/24/2024'],['restricted','05/01/2024'],['restricted','02/28/2025'],['past','02/28/2024'],['future','03/01/2024']]){
      await page.locator(`#${id}`).fill(raw); await sleep(page,30);entries.push({id,raw,snapshot:await snap(page,[id])});
    }
    await page.locator('#required').fill('02/2');const partial=await snap(page,['required']);
    assert.equal(partial.inputs.required.valid,false);
    await page.locator('#required').fill('02/29/2024');
    assert.equal(await page.locator('#required').evaluate(n=>n.checkValidity()),true);
    assert.equal(entries[0].snapshot.inputs.bounded.valid,true);assert.equal(entries[1].snapshot.inputs.bounded.valid,true);
    for(const i of [2,3,4,6,7,8,9,10]) assert.equal(entries[i].snapshot.inputs[entries[i].id].valid,false);
    assert.equal(entries[5].snapshot.inputs.bounded.valid,true);
    await shot(page,'validation-focused'); return {entries,partial};
  });
  await check('DF-03-native-restrictions',async()=>{
    const f=page.locator('#readonly'); await f.click();await f.press('ControlOrMeta+A');await f.pressSequentially('03102024');await f.press('ArrowUp');
    const data=await snap(page,['disabled','readonly']);assert.equal(data.inputs.readonly.value,'02/29/2024');assert.equal(data.inputs.disabled.matchesDisabled,true);
    assert.equal('disabled' in data.forms.dates,false); assert.equal(data.forms.dates.readonly,'2024-02-29');
    assert.equal(await page.locator('#readonly').locator('..').getByRole('button',{name:'Clear'}).count(),0);
    return data;
  });
  await check('DF-04-controlled-ownership',async()=>{
    await page.locator('#reject').fill('03/10/2024');await page.locator('#echo').fill('03/10/2024');const edited=await snap(page,['reject','echo']);
    assert.equal(edited.forms.dates.reject,'2024-02-29');assert.equal(edited.forms.dates.echo,'2024-03-10');
    await page.locator('#external-update').click();assert.equal(await page.locator('#echo').inputValue(),'03/10/2024');
    return edited;
  });
  for(const mode of ['none','capture','native','react']){
    await check(`DF-05-reset-${mode}`,async()=>{
      await gate(page);await page.locator('#reset').fill('03/10/2024');await page.locator('#bare').fill('03/10/2024');
      await page.evaluate(mode=>{window.qa.resetMode=mode;window.qa.events=[];},mode);
      const before=await snap(page);await page.locator('#reset-button').click();await sleep(page,100);const after=await snap(page);
      await save(`reset-${mode}.json`,{before,after});
      if(mode==='react')await shot(page,'canceled-reset-actual');
      assert.equal(after.inputs.bare.value,mode==='none'?'02/29/2024':'03/10/2024');
      assert.equal(after.inputs.reset.value,mode==='none'?'02/29/2024':'03/10/2024');
      assert.equal(after.forms.dates.reset,mode==='none'?'2024-02-29':'2024-03-10');
      assert.equal(after.events.filter(e=>e.id==='reset'&&e.type==='change').length,0);
      return {before,after};
    });
  }
  await check('DF-06-fieldset-and-external-form',async()=>{
    await gate(page);
    const before=await snap(page,['legend-date','fieldset-date','legend-native','fieldset-native','external']);
    assert.equal(before.inputs['fieldset-date'].matchesDisabled,true);assert.equal(before.inputs['legend-date'].matchesDisabled,false);
    await page.locator('#legend-date').fill('03/10/2024');await page.locator('#legend-native').fill('03/10/2024');
    const b=await page.locator('#fieldset-date').locator('..').getByRole('button',{name:'Clear'}).boundingBox();
    if(b)await page.mouse.click(b.x+b.width/2,b.y+b.height/2);
    const after=await snap(page,['legend-date','fieldset-date','legend-native','fieldset-native','external']);
    assert.equal(after.inputs['fieldset-date'].value,'02/29/2024');assert.equal(after.forms['fieldset-form'].legend,'2024-03-10');assert.equal('fieldset' in after.forms['fieldset-form'],false);
    assert.equal(after.forms.associated.external,'2024-02-29');return {before,after};
  });
  await check('DF-07-a11y-focus-geometry',async()=>{
    await gate(page);await page.locator('#before').focus();await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'entry');
    await page.keyboard.press('Tab');const clearName=await page.evaluate(()=>({tag:document.activeElement.tagName,name:document.activeElement.getAttribute('aria-label')}));assert.equal(clearName.name,'Clear');
    await page.keyboard.press('Shift+Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'entry');await page.keyboard.press('Shift+Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'before');
    const axe=await new AxeBuilder({page}).include('#dates').analyze();await save('axe.json',{violations:axe.violations,incomplete:axe.incomplete.map(x=>({id:x.id,impact:x.impact,nodes:x.nodes.length}))});
    const geom=await page.locator('#entry').evaluate(n=>{const c=n.closest('[data-md3-field-container]'),l=c.querySelector('label');const r=c.getBoundingClientRect();return {container:{x:r.x,y:r.y,width:r.width,height:r.height},name:n.getAttribute('aria-labelledby'),description:n.getAttribute('aria-describedby'),label:l.textContent};});
    assert.equal(geom.container.height,56);assert.equal(geom.container.width,280);assert.equal(axe.violations.length,0);
    return {clearName,geom,axeViolations:axe.violations};
  });
  await check('DF-11-locales-and-formats',async()=>{
    await gate(page);assert.equal(await page.locator('#uk').inputValue(),'29.02.2024');await page.locator('#iso').click();await page.locator('#iso').pressSequentially('20240229');assert.equal(await page.locator('#iso').inputValue(),'2024-02-29');
    const arabic=await page.locator('#arabic').inputValue();await page.locator('#arabic').fill('٢٩/٠٢/٢٠٢٤'); await page.locator('#uk').fill('31.02.2024');
    const data=await snap(page,['uk','iso','arabic']);assert.equal(data.forms.dates.arabic,'2024-02-29');assert.equal(data.inputs.uk.valid,false);await shot(page,'locales');return {arabic,data};
  });
  for(const q of ['?case=narrow&dir=rtl&scheme=dark&brand=forest','?case=narrow&dir=rtl&scheme=light&scale=2']){
    await check(`DF-08-narrow-${q.includes('scale')?'large-text':'dark-forest'}`,async()=>{
      await page.setViewportSize({width:320,height:568});const gateData=await gate(page,q);assert.equal(gateData.innerWidth,320);
      await page.locator('#narrow').click();await page.locator('#narrow').pressSequentially('29022024');await page.locator('#narrow').press('ControlOrMeta+A');await page.locator('#narrow').press('Backspace');
      const data=await page.evaluate(()=>{const e=document.querySelector('#narrow'),c=e.closest('[data-md3-field-container]'),l=c.querySelector('label'),b=c.querySelector('button'),p=document.querySelector('#constraint');const r=n=>{const x=n.getBoundingClientRect();return {x:x.x,y:x.y,width:x.width,height:x.height,right:x.right,bottom:x.bottom};};return {input:r(e),container:r(c),label:r(l),button:r(b),parent:r(p),font:getComputedStyle(e).fontSize,rootWidth:document.documentElement.scrollWidth,viewport:innerWidth,hit:document.elementFromPoint(b.getBoundingClientRect().x+20,b.getBoundingClientRect().y+20)?.closest('button')===b};});
      await shot(page,q.includes('scale')?'narrow-large-text':'narrow-dark-forest',true);assert.ok(data.container.width<=220.5);assert.ok(data.rootWidth<=320);assert.equal(data.hit,true);return {gateData,data};
    });
  }
  await check('DF-10-nested-integration',async()=>{
    await page.setViewportSize({width:900,height:700});await gate(page,'?case=nested&scheme=dark&brand=forest');await page.getByRole('button',{name:'Open dialog'}).click();await page.locator('#nested').fill('03/10/2024');
    await page.getByRole('button',{name:'Details',exact:true}).click();await page.locator('#popover-date').click();await page.locator('#popover-date').pressSequentially('02292024');assert.equal(await page.locator('#popover-date').inputValue(),'02/29/2024');
    await shot(page,'nested-popover');await page.keyboard.press('Escape');await page.getByRole('button',{name:'Close dialog'}).click();await page.getByRole('button',{name:'Open dialog'}).waitFor();return {closed:true};
  });
  await check('DF-10-production-Next',async()=>{
    const response=await page.request.get('http://127.0.0.1:3100/date-pickers');const html=await response.text();const hasServerDate=html.includes('Server date')&&html.includes('02/29/2024');
    await save('production-ssr.json',{status:response.status(),hasServerDate,hasFlight:html.includes('self.__next_f.push'),clientBoundaryText:html.match(/.{0,100}date-field.{0,160}/g)?.slice(0,3)});
    await page.goto('http://127.0.0.1:3100/date-pickers',{waitUntil:'networkidle'});const server=page.getByRole('textbox',{name:'Server date',exact:true});await server.fill('03/10/2024');assert.equal(await server.inputValue(),'03/10/2024');assert.equal(hasServerDate,true);return {status:response.status(),hasServerDate,hydratedValue:await server.inputValue()};
  });
  await context.close();

  for(const reducedMotion of ['no-preference','reduce']){
    const ctx=await browser.newContext({viewport:{width:800,height:500},reducedMotion,recordVideo:{dir:out,size:{width:800,height:500}}});const p=await ctx.newPage();watch(p,`motion-${reducedMotion}`);
    await check(`DF-09-motion-${reducedMotion}`,async()=>{
      await gate(p,'?case=motion');await p.locator('#before').click();await sleep(p,200);
      const selectors={container:'#motion [never]',label:'#motion [never]',neighbor:'#neighbor'};
      selectors.container='[data-md3-field-container]';selectors.label='[data-md3-field-label]';
      const record=await recordMotion(p,selectors);await p.locator('#motion').click();await sleep(p,700);await p.locator('#after').click();await sleep(p,700);
      const data=await record.stop(adapter,`motion-${reducedMotion}`);
      const initial=data.frames[0].elements;const rules=[
        {id:'DF09-container-x',kind:'range',target:'container',metric:'x',min:initial.container.x,max:initial.container.x},
        {id:'DF09-container-y',kind:'range',target:'container',metric:'y',min:initial.container.y,max:initial.container.y},
        {id:'DF09-container-h',kind:'range',target:'container',metric:'height',min:56,max:56},
        {id:'DF09-label-y',kind:'relative',target:'label',other:'container',metric:'y',min:-12,max:28},
        {id:'DF09-neighbor',kind:'relative',target:'neighbor',other:'container',metric:'y',min:initial.neighbor.y-initial.container.y,max:initial.neighbor.y-initial.container.y},
      ];
      const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:3});
      const poses=[...new Set(data.frames.map(f=>f.elements.label?.y.toFixed(2)))];const nativeTransitions=data.frames.some(f=>f.elements.label?.animations>0);
      await save(`motion-analysis-${reducedMotion}.json`,{spatial,poses,nativeTransitions,frameCount:data.frames.length});
      assert.equal(spatial.truncated,false);assert.equal(spatial.samplingAdequate,true);assert.equal(spatial.violations.length,0);
      if(reducedMotion==='no-preference'){assert.ok(poses.length>2);assert.equal(nativeTransitions,true);}
      await shot(p,`motion-final-${reducedMotion}`);return {spatial,poses,nativeTransitions};
    });
    await check(`DF-09-rapid-${reducedMotion}`,async()=>{
      const r=await recordMotion(p,{container:'[data-md3-field-container]',label:'[data-md3-field-label]'});for(let i=0;i<5;i++){await p.locator('#motion').click();await sleep(p,35);await p.locator('#after').click();await sleep(p,35);}await sleep(p,500);const d=await r.stop(adapter,`rapid-${reducedMotion}`);return {frames:d.frames.length,truncated:d.truncated,final:await p.locator('#motion').inputValue()};
    });
    const video=p.video();await p.close();await ctx.close();await video.saveAs(`${out}/motion-native-${reducedMotion}.webm`);await video.delete();
  }

  const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const tp=await touch.newPage();watch(tp,'touch');
  await check('DF-07-touch',async()=>{
    const g=await gate(tp);assert.equal(g.innerWidth,390);assert.equal(g.clientWidth,390);await tp.locator('#entry').tap();await tp.locator('#entry').pressSequentially('02292024');const c=tp.locator('#entry').locator('..').getByRole('button',{name:'Clear'});await c.tap();assert.equal((await snap(tp,['entry'])).forms.dates.entry,'');await shot(tp,'touch-390');return {gate:g,after:await snap(tp,['entry'])};
  });await touch.close();
} finally { await browser.close(); }

for(const [engine,type] of [['firefox',firefox],['webkit',webkit]]){
  await mkdir(`/private/tmp/react-md3e-qa-firefox-date-field`,{recursive:true});
  let b;
  try{
    b=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-date-field'}}:{})});results.browsers[engine]=b.version();
    const ctx=await b.newContext({viewport:{width:1000,height:760}});const p=await ctx.newPage();watch(p,engine);
    await check(`DF-cross-browser-${engine}`,async()=>{
      const g=await gate(p);await p.locator('#entry').click();await p.locator('#entry').pressSequentially('02292024');assert.equal(await p.locator('#entry').inputValue(),'02/29/2024');
      await p.locator('#entry').locator('..').getByRole('button',{name:'Clear'}).click();assert.equal((await snap(p,['entry'])).forms.dates.entry,'');
      await p.locator('#reset').fill('03/10/2024');await p.locator('#bare').fill('03/10/2024');await p.evaluate(()=>{window.qa.resetMode='capture';window.qa.events=[];});await p.locator('#reset-button').click();await sleep(p,50);const reset=await snap(p);
      await save(`cross-${engine}.json`,{gate:g,reset});await shot(p,`cross-${engine}`);
      assert.equal(reset.inputs.reset.value,reset.inputs.bare.value);return {gate:g,reset};
    });
    await ctx.close();
  }catch(error){results.cases.push({id:`engine-${engine}`,status:'UNVERIFIED',error:error.stack});}
  finally{if(b)await b.close();}
}
results.finishedAt=new Date().toISOString();await save('execution.json',results);
console.log(JSON.stringify({browsers:results.browsers,cases:results.cases.map(({id,status,error})=>({id,status,error:error?.split('\n')[0]})),console:results.console,images:results.images},null,2));
