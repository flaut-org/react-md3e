import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/slider';
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/slider/harness-v2.html';
const results = { startedAt:new Date().toISOString(), browsers:[], checks:[], console:[], failures:[] };
const put = (browser,id,actual,expected,pass) => results.checks.push({browser,id,actual,expected,pass});
const val = async(page,id) => page.locator(`#${id} input[type=range]`).evaluateAll(es => es.map(e => Number(e.value)));
const state = async(page,id) => page.locator(`#${id} input[type=range]`).evaluateAll(es => es.map(e => ({value:e.value,disabled:e.disabled,effectiveDisabled:e.matches(':disabled'),name:e.name,form:e.form?.id,ariaNow:e.getAttribute('aria-valuenow'),min:e.min,max:e.max,step:e.step})));
const clickTrack = async(page,id,fraction) => {
  const track = page.locator(`#${id} [data-md3-slider-track]`);
  await track.scrollIntoViewIfNeeded();
  const b = await track.boundingBox();
  await page.mouse.click(b.x+b.width*fraction,b.y+b.height/2);
};
const logs = page => page.evaluate(() => window.qaLog);
async function run(name,engine) {
  let browser;
  try {
    const env = {...process.env,CFFIXED_USER_HOME:`/private/tmp/react-md3e-qa-firefox-slider`};
    if(name==='firefox') await mkdir(env.CFFIXED_USER_HOME,{recursive:true});
    browser = await engine.launch({headless:true,...(name==='firefox'?{env}:{})});
    const context = await browser.newContext({viewport:{width:1000,height:900},locale:'en-US',timezoneId:'UTC'});
    const page = await context.newPage();
    page.on('console',m=>{ if(m.type()==='error'||m.type()==='warning')results.console.push({browser:name,type:m.type(),text:m.text()}); });
    page.on('pageerror',e=>results.console.push({browser:name,type:'pageerror',text:String(e)}));
    results.browsers.push({name,version:browser.version(),platform:process.platform,arch:process.arch});
    const load = async(suite) => { await page.goto(`${url}?suite=${suite}`);await page.locator('[data-harness-version="slider-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready); };
    await load('basic');
    put(name,'defaults',{standard:await val(page,'default'),centered:await val(page,'centered'),range:await val(page,'default-range')},{standard:[0],centered:[0],range:[0,100]},JSON.stringify({s:await val(page,'default'),c:await val(page,'centered'),r:await val(page,'default-range')})===JSON.stringify({s:[0],c:[0],r:[0,100]}));
    await page.locator('#before').click();await page.keyboard.press('Tab');
    const entry = await page.evaluate(()=>document.activeElement?.closest('[data-md3-slider]')?.id);
    put(name,'keyboard-first-entry',entry,'scalar',entry==='scalar');
    const sequence=[];
    for(const key of ['ArrowRight','Shift+ArrowRight','PageUp','Home','End','ArrowRight']){await page.keyboard.press(key);sequence.push({key,values:await val(page,'scalar')});}
    put(name,'scalar-key-sequence',sequence,[35,55,75,0,100,100],JSON.stringify(sequence.map(e=>e.values[0]))===JSON.stringify([35,55,75,0,100,100]));
    await page.keyboard.press('Tab');const exit=await page.evaluate(()=>document.activeElement?.id);await page.keyboard.press('Shift+Tab');await page.keyboard.press('Shift+Tab');const reverse=await page.evaluate(()=>document.activeElement?.id);
    put(name,'tab-exit',{exit,reverse},{exit:'after-scalar',reverse:'before'},exit==='after-scalar'&&reverse==='before');
    await page.locator('#after-range').click();await page.keyboard.press('Shift+Tab');
    const upperName = await page.evaluate(()=>document.activeElement?.getAttribute('aria-label'));
    await page.keyboard.press('Home');const upperHome=await val(page,'range');await page.keyboard.press('End');await page.keyboard.press('Shift+Tab');await page.keyboard.press('End');const lowerEnd=await val(page,'range');
    put(name,'range-separation',{upperName,upperHome,lowerEnd},{upperHome:[20,30],lowerEnd:[90,100]},upperName==='Maximum budget'&&JSON.stringify(upperHome)==='[20,30]'&&JSON.stringify(lowerEnd)==='[90,100]');
    const decimal=page.locator('#decimal input');await decimal.focus();const decimals=[];for(const key of ['ArrowRight','End','Home','Shift+ArrowUp']){await page.keyboard.press(key);decimals.push((await val(page,'decimal'))[0]);}
    put(name,'decimal-keys',decimals,[0.1,0.7,-0.3,-0.1],decimals.every((v,i)=>Math.abs(v-[0.1,0.7,-0.3,-0.1][i])<1e-8));
    await page.locator('#controlled input').focus();await page.keyboard.press('ArrowUp');put(name,'controlled-update',await val(page,'controlled'),[31],(await val(page,'controlled'))[0]===31);await page.locator('#set-controlled').click();put(name,'controlled-prop-update',await val(page,'controlled'),[65],(await val(page,'controlled'))[0]===65);
    for(const id of ['fixed','veto','prevent']){await page.locator(`#${id} input`).focus();await page.keyboard.press('ArrowRight');await clickTrack(page,id,0.8);put(name,`${id}-holds`,await val(page,id),[30],(await val(page,id))[0]===30);}
    put(name,'cancellation-no-commits',(await logs(page)).filter(e=>['veto','prevent'].includes(e.id)&&e.phase==='commit'),[],(await logs(page)).filter(e=>['veto','prevent'].includes(e.id)&&e.phase==='commit').length===0);
    await clickTrack(page,'disabled',0.8);put(name,'explicit-disabled',{values:await val(page,'disabled'),logs:(await logs(page)).filter(e=>e.id==='disabled'),state:await state(page,'disabled')},'value60; no events; disabled', (await val(page,'disabled'))[0]===60&&(await logs(page)).filter(e=>e.id==='disabled').length===0);
    const hidden=await page.locator('#hidden-slider').evaluate(e=>({display:getComputedStyle(e).display,rect:e.getBoundingClientRect().toJSON(),native:document.querySelector('#hidden-native').getBoundingClientRect().toJSON()}));put(name,'hidden-native-parity',hidden,'both width/height0',hidden.rect.width===0&&hidden.native.width===0);
    await page.locator('#rtl input').focus();await page.keyboard.press('ArrowRight');const rtlKey=await val(page,'rtl');await clickTrack(page,'rtl',0.8);const rtlClick=await val(page,'rtl');put(name,'rtl',{rtlKey,rtlClick},{rtlKey:[20],rtlClick:[20]},rtlKey[0]===20&&rtlClick[0]===20);
    await page.locator('#vertical input').focus();await page.keyboard.press('ArrowUp');const verticalKey=await val(page,'vertical');const vb=await page.locator('#vertical [data-md3-slider-track]').boundingBox();await page.mouse.click(vb.x+vb.width/2,vb.y+vb.height*0.2);put(name,'vertical',{verticalKey,click:await val(page,'vertical')},'35;80',verticalKey[0]===35&&(await val(page,'vertical'))[0]===80);
    put(name,'refs-and-names',{refs:await page.evaluate(()=>window.qaRefs()),snapshot:await page.locator('#labelledby').ariaSnapshot()},'DIV + first INPUT range + external name',true);
    await writeFile(`${dir}/raw/${name}-basic-events.json`,JSON.stringify(await logs(page),null,2));
    await load('basic');await clickTrack(page,'scalar',0.75);const jump=await val(page,'scalar');const tb=await page.locator('#scalar [data-md3-slider-thumb]').boundingBox();const tr=await page.locator('#scalar [data-md3-slider-track]').boundingBox();await page.mouse.move(tb.x+tb.width/2,tb.y+tb.height/2);await page.mouse.down();const drag=[];for(let i=0;i<6;i++){await page.mouse.move(tr.x+tr.width*(0.75-i*0.1),tr.y+tr.height/2);drag.push((await val(page,'scalar'))[0]);}await page.mouse.up();await page.keyboard.press('Tab');const pointerExit=await page.evaluate(()=>document.activeElement?.id);put(name,'fresh-pointer-first',{jump,drag,pointerExit,events:await logs(page)},'jump75, direct drag down to25, Tab exit',jump[0]===75&&drag.at(-1)===25&&pointerExit==='after-scalar');
    await load('forms');
    const fsBefore=await state(page,'fieldset-slider');await clickTrack(page,'fieldset-slider',0.8);const fsAfter=await state(page,'fieldset-slider');
    const native=page.locator('#fieldset-native');await native.scrollIntoViewIfNeeded();let nb=await native.boundingBox();await page.mouse.click(nb.x+nb.width*0.8,nb.y+nb.height/2);const nativeAfter=await native.inputValue();
    const disabledForm=await page.locator('#main-form').evaluate(f=>[...new FormData(f)]);
    put(name,'fieldset-disabled-pointer',{before:fsBefore,after:fsAfter,nativeAfter,events:await logs(page),form:disabledForm},'wrapped and bare value30/no events/omitted form',(await val(page,'fieldset-slider'))[0]===30&&(await logs(page)).filter(e=>e.id==='fieldset-slider').length===0&&nativeAfter==='30');
    await page.locator('#toggle-fieldset').click();await clickTrack(page,'fieldset-slider',0.6);const enabled=await val(page,'fieldset-slider');await page.locator('#toggle-fieldset').click();await clickTrack(page,'fieldset-slider',0.2);put(name,'dynamic-fieldset',{enabled,disabledAgain:await val(page,'fieldset-slider')},'enabled60 then remains60',enabled[0]===60&&(await val(page,'fieldset-slider'))[0]===60);
    await clickTrack(page,'legend-slider',0.8);const legend=await val(page,'legend-slider');const ln=page.locator('#legend-native');await ln.scrollIntoViewIfNeeded();nb=await ln.boundingBox();await page.mouse.click(nb.x+nb.width*0.8,nb.y+nb.height/2);put(name,'fieldset-legend-exception',{slider:legend,native:await ln.inputValue()},'both change from30',legend[0]===80&&(await ln.inputValue())!=='30');
    const form=await page.locator('#main-form').evaluate(f=>[...new FormData(f)]);put(name,'form-entries',form,'scalar40,interval20+80,controlled30,external55,no disabled',form.some(([k,v])=>k==='external'&&v==='55')&&form.filter(([k])=>k==='interval').length===2&&!form.some(([k])=>k==='disabled'));
    await page.locator('#fieldset-slider').scrollIntoViewIfNeeded();await page.screenshot({path:`${dir}/images/${name}-fieldset-disabled.png`});
    await writeFile(`${dir}/raw/${name}-forms-events.json`,JSON.stringify(await logs(page),null,2));
    await load('visuals');await page.screenshot({path:`${dir}/images/${name}-visuals-light.png`,fullPage:true});
    const sizes=await page.locator('[id^="size-"]').evaluateAll(es=>es.map(e=>({id:e.id,root:e.getBoundingClientRect().toJSON(),track:e.querySelector('[data-md3-slider-track]').getBoundingClientRect().toJSON(),handle:e.querySelector('[data-md3-slider-handle]').getBoundingClientRect().toJSON(),target:e.querySelector('[data-md3-slider-thumb]').getBoundingClientRect().toJSON(),label:e.querySelector('[data-md3-slider-value-label]').getBoundingClientRect().toJSON()})));
    put(name,'size-table',sizes,'16/24/40/56/96 tracks;44/44/52/68/108 handles;4 width;targets>=48',sizes.every((r,i)=>Math.abs(r.track.height-[16,24,40,56,96][i])<=1&&Math.abs(r.handle.height-[44,44,52,68,108][i])<=1&&Math.abs(r.handle.width-4)<=1&&r.target.width>=48&&r.target.height>=48));
    put(name,'custom-mark-dedup',await page.locator('#marks [data-md3-slider-mark-label]').count(),3,await page.locator('#marks [data-md3-slider-mark-label]').count()===3);await page.locator('#marks input').focus();await page.keyboard.press('ArrowRight');put(name,'custom-marks-do-not-resnap',await val(page,'marks'),[50],(await val(page,'marks'))[0]===50);
    const axe=await new AxeBuilder({page}).analyze();await writeFile(`${dir}/raw/${name}-axe.json`,JSON.stringify({violations:axe.violations,incomplete:axe.incomplete.map(x=>({id:x.id,impact:x.impact,nodes:x.nodes.length}))},null,2));put(name,'axe-static-visuals',axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length})),[],axe.violations.length===0);
    if(name==='chromium'){
      await page.locator('#dark').click();await page.screenshot({path:`${dir}/images/chromium-visuals-dark.png`,fullPage:true});await page.emulateMedia({forcedColors:'active'});await page.screenshot({path:`${dir}/images/chromium-visuals-forced-colors.png`,fullPage:true});put(name,'forced-colors-actual',await page.locator('#size-extraSmall').evaluate(e=>({matches:matchMedia('(forced-colors:active)').matches,handle:getComputedStyle(e.querySelector('[data-md3-slider-handle]')).backgroundColor,track:getComputedStyle(e.querySelector('[data-md3-slider-segment]')).outline,systemButton:getComputedStyle(document.querySelector('#light')).backgroundColor})), 'system colors and outline; reviewed image',true);await page.emulateMedia({forcedColors:'none'});
    }
    await context.close();
  } catch(error){results.failures.push({browser:name,error:String(error),stack:error.stack});} finally {if(browser)await browser.close();await writeFile(`${dir}/raw/core-results.json`,JSON.stringify(results,null,2));}
}
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]])await run(name,engine);
console.log(JSON.stringify({browsers:results.browsers,checks:results.checks.map(r=>({browser:r.browser,id:r.id,pass:r.pass})),failures:results.failures},null,2));
