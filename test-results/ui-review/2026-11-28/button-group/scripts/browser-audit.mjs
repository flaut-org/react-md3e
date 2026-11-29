import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('../', import.meta.url).pathname;
const rootUrl = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button-group/harness.html';
const results = { startedAt: new Date().toISOString(), browsers: [], checks: [], console: [], images: [], cases: [] };
const engines = process.argv.slice(2).length ? process.argv.slice(2) : ['chromium', 'firefox', 'webkit'];
const check = (browser, name, actual, expected, pass) => {
  results.checks.push({ browser, name, actual, expected, pass });
  if (!pass) console.log(JSON.stringify({ browser, name, actual, expected, pass }));
};
const buttons = p => p.locator('#subject > button');
const snapshot = async p => p.locator('#subject').evaluate(n => ({root:{role:n.getAttribute('role'),tabIndex:n.tabIndex},buttons:[...n.querySelectorAll('button')].map(b=>({id:b.id,pressed:b.getAttribute('aria-pressed'),tabIndex:b.tabIndex,disabled:b.disabled,ariaDisabled:b.getAttribute('aria-disabled')}))}));
const focus = p => p.evaluate(() => document.activeElement?.id);
const selected = p => p.locator('#subject > button[aria-pressed="true"]').evaluateAll(ns => ns.map(n => n.id.split('-').at(-1)));
const logs = p => p.evaluate(() => window.__qa.logs);

for (const engine of engines) {
  if (engine === 'firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-button-group', { recursive: true });
  const browser = await ({ chromium, firefox, webkit })[engine].launch({ headless: true, ...(engine === 'firefox' ? {env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button-group'}} : {}) });
  const context = await browser.newContext({viewport:{width:1280,height:1100},deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC'});
  const p = await context.newPage();
  p.on('console', m => { if (['warning','error'].includes(m.type())) results.console.push({engine,type:m.type(),text:m.text(),url:p.url()}); });
  p.on('pageerror', e => results.console.push({engine,type:'pageerror',text:e.message,url:p.url()}));
  results.browsers.push({engine,version:browser.version()});
  const load = async (params = {}) => {
    const url = rootUrl + '?' + new URLSearchParams(params);
    await p.goto(url, {waitUntil:'domcontentloaded'});
    await p.locator('[data-harness-version="button-group-v1"]').waitFor();
    await p.evaluate(async () => { await Promise.all([400,500,600,700].map(w => document.fonts.load(`${w} 16px Roboto`))); await document.fonts.ready; });
    results.cases.push({engine,url,at:new Date().toISOString(),version:await p.evaluate(()=>window.__qa.version),innerWidth:await p.evaluate(()=>innerWidth)});
  };
  const image = async name => {const path=`artifacts/${engine}-${name}.png`;await p.screenshot({path:dir+path,animations:'allow',fullPage:true});results.images.push(path);};
  try {
    if (engine === 'chromium') {
      const firstUiCheckAt = new Date().toISOString();
      await writeFile(dir+'execution-timestamps.json',JSON.stringify({firstUiCheckAt},null,2));
      await p.goto('http://127.0.0.1:6106/iframe.html?id=components-buttongroup--playground&viewMode=story');
      await p.locator('[data-md3-button-group]').waitFor();
      await p.evaluate(()=>document.fonts.ready);
      results.cases.push({engine,scenario:'built Storybook connected',at:firstUiCheckAt});
      await image('storybook-connected');
      await p.getByRole('button',{name:'Dark',exact:true}).click();
      check(engine,'Storybook connected selection',await p.getByRole('button',{name:'Dark',exact:true}).getAttribute('aria-pressed'),'true',(await p.getByRole('button',{name:'Dark',exact:true}).getAttribute('aria-pressed'))==='true');
      await p.goto('http://127.0.0.1:6106/iframe.html?id=components-buttongroup--standard&viewMode=story');
      await p.locator('[data-md3-button-group]').waitFor();
      await image('storybook-standard');
    }
    await load();
    const baseline=await snapshot(p);
    check(engine,'Initial controlled contract',baseline.buttons.map(b=>b.pressed),['true','false','false'],JSON.stringify(baseline.buttons.map(b=>b.pressed))===JSON.stringify(['true','false','false']));
    check(engine,'Native div ref',await p.evaluate(()=>window.__qa.refTag),'DIV',(await p.evaluate(()=>window.__qa.refTag))==='DIV');
    await p.locator('#subject-b').click();
    check(engine,'Single accepts one',await selected(p),['b'],JSON.stringify(await selected(p))==='["b"]');
    await p.locator('#subject-b').click();
    check(engine,'Mandatory single retains selected',await selected(p),['b'],JSON.stringify(await selected(p))==='["b"]');
    check(engine,'Mandatory single no-op callback count',(await logs(p)).filter(l=>l.name==='subject-change').length,1,(await logs(p)).filter(l=>l.name==='subject-change').length===1);
    await load({allowEmpty:'true'});await p.locator('#subject-a').click();
    check(engine,'Optional single becomes empty',await selected(p),[],(await selected(p)).length===0);
    check(engine,'Optional callback null',(await logs(p)).find(l=>l.name==='subject-change')?.value,null,(await logs(p)).find(l=>l.name==='subject-change')?.value===null);
    await load({mode:'multiple'});await p.locator('#subject-b').click();await p.locator('#subject-a').click();await p.locator('#subject-b').click();
    check(engine,'Multiple independent toggles to empty',await selected(p),[],(await selected(p)).length===0);
    check(engine,'Multiple payload arrays',(await logs(p)).filter(l=>l.name==='subject-change').map(l=>l.value),[['a','b'],['b'],[]],JSON.stringify((await logs(p)).filter(l=>l.name==='subject-change').map(l=>l.value))==='[["a","b"],["b"],[]]');
    await load({controlled:'locked'});await p.locator('#subject-b').click();
    check(engine,'Controlled unchanged authority',await selected(p),['a'],JSON.stringify(await selected(p))==='["a"]');
    await load({controlled:'accept'});await p.locator('#subject-b').click();
    check(engine,'Controlled accepted authority',await selected(p),['b'],JSON.stringify(await selected(p))==='["b"]');
    for(const cancel of ['false','prevent']){
      await load({cancel});await p.locator('#subject-b').click();await p.locator('#subject-c').focus();await p.keyboard.press('Space');
      check(engine,`Cancel ${cancel} pointer and keyboard`,{selected:await selected(p),attempts:(await logs(p)).filter(l=>l.name==='subject-change').length},{selected:['a'],attempts:2},JSON.stringify(await selected(p))==='["a"]'&&(await logs(p)).filter(l=>l.name==='subject-change').length===2);
    }
    await load({disabled:'true'});
    const disabledSnapshot=await snapshot(p);const db=await p.locator('#subject-b').boundingBox();await p.mouse.click(db.x+db.width/2,db.y+db.height/2);
    check(engine,'Disabled group inhibits activation',{disabled:disabledSnapshot.buttons.map(b=>b.disabled),changes:(await logs(p)).filter(l=>l.name==='subject-change').length},{disabled:[true,true,true],changes:0},disabledSnapshot.buttons.every(b=>b.disabled)&&(await logs(p)).filter(l=>l.name==='subject-change').length===0);
    await load({disabledChild:'b'});await p.locator('#before').focus();await p.keyboard.press('Tab');
    check(engine,'Keyboard-first entry',await focus(p),'subject-a',(await focus(p))==='subject-a');
    await p.keyboard.press('ArrowRight');check(engine,'Arrows skip disabled',await focus(p),'subject-c',(await focus(p))==='subject-c');
    await p.keyboard.press('Tab');check(engine,'Tab exits composite',await focus(p),'after',(await focus(p))==='after');
    await p.keyboard.press('Shift+Tab');check(engine,'ShiftTab reentry',await focus(p),'subject-c',(await focus(p))==='subject-c');
    await p.keyboard.press('Shift+Tab');check(engine,'ShiftTab exits composite',await focus(p),'before',(await focus(p))==='before');
    await load({initial:'b'});await p.locator('#before').focus();await p.keyboard.press('Tab');
    check(engine,'Fresh selected-b entry first item',await focus(p),'subject-a',(await focus(p))==='subject-a');
    await load();await p.locator('#subject-b').click();await p.keyboard.press('Tab');
    check(engine,'Pointer-first Tab exit',await focus(p),'after',(await focus(p))==='after');await p.keyboard.press('Shift+Tab');
    check(engine,'Pointer-first ShiftTab reentry',await focus(p),'subject-b',(await focus(p))==='subject-b');
    for(const direction of ['ltr','rtl']){
      await load({dir:direction});await p.locator('#before').focus();await p.keyboard.press('Tab');await p.keyboard.press(direction==='rtl'?'ArrowLeft':'ArrowRight');
      check(engine,`${direction} visual arrows`,await focus(p),'subject-b',(await focus(p))==='subject-b');
      check(engine,`${direction} arrows no selection`,await selected(p),['a'],JSON.stringify(await selected(p))==='["a"]');
      await p.keyboard.press('Enter');await p.keyboard.press('Space');
      check(engine,`${direction} EnterSpace selection once`,{selected:await selected(p),changes:(await logs(p)).filter(l=>l.name==='subject-change').length},{selected:['b'],changes:1},JSON.stringify(await selected(p))==='["b"]'&&(await logs(p)).filter(l=>l.name==='subject-change').length===1);
    }
    await load({orientation:'vertical'});await p.locator('#before').focus();await p.keyboard.press('Tab');await p.keyboard.press('ArrowDown');
    check(engine,'Vertical keyboard direction',await focus(p),'subject-b',(await focus(p))==='subject-b');await image('vertical-focused');
    await load({mode:'none',variant:'standard'});await p.locator('#before').focus();await p.keyboard.press('Tab');await p.keyboard.press('ArrowRight');
    check(engine,'None mode arrow navigation',await focus(p),'subject-b',(await focus(p))==='subject-b');
    await p.locator('#subject-b').click();await p.keyboard.press('Tab');
    check(engine,'None mode pointer-first Tab exit',await focus(p),'after',(await focus(p))==='after');
    check(engine,'None mode has ordinary button semantics',(await snapshot(p)).buttons.map(b=>b.pressed),[null,null,null],(await snapshot(p)).buttons.every(b=>b.pressed===null));
    await image('none-mode-focus');
    await load({scenario:'geometry'});
    const geometry=await p.locator('#geometry-grid [data-md3-button-group]').evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {id:n.id,root:{x:r.x,y:r.y,width:r.width,height:r.height},gap:getComputedStyle(n).gap,buttons:[...n.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect(),s=getComputedStyle(b);return {id:b.id,rect:{x:r.x,y:r.y,width:r.width,height:r.height},tl:s.borderTopLeftRadius,tr:s.borderTopRightRadius,br:s.borderBottomRightRadius,bl:s.borderBottomLeftRadius,fontSize:s.fontSize};})};}));
    await writeFile(dir+`artifacts/${engine}-geometry.json`,JSON.stringify(geometry,null,2));
    for(const row of geometry){const bs=row.buttons;const gap=bs[1].rect.x-(bs[0].rect.x+bs[0].rect.width);const size=row.id.replace(/^(connected|standard)-/,'');const con=row.id.startsWith('connected');const expected=con?2:12;
      check(engine,`${row.id} public gap`,gap,expected,Math.abs(gap-expected)<=.5);
      if(con){const corner={extraSmall:4,small:8,medium:8,large:16,extraLarge:20}[size];check(engine,`${row.id} official inner corners`,parseFloat(bs[1].tl),corner,Math.abs(parseFloat(bs[1].tl)-corner)<=.5);}
      else {const official={extraSmall:18,small:12,medium:8,large:8,extraLarge:8}[size];check(engine,`${row.id} official spacing`,gap,official,Math.abs(gap-official)<=.5);}
    }
    await image('geometry-light');
    await load({scenario:'native'});
    const hidden=await p.locator('#hidden-group').evaluate(n=>({hidden:n.hidden,display:getComputedStyle(n).display,rects:n.getClientRects().length}));
    const bareHidden=await p.locator('#bare-hidden').evaluate(n=>({hidden:n.hidden,display:getComputedStyle(n).display,rects:n.getClientRects().length}));
    check(engine,'Native hidden div semantics',{group:hidden,bare:bareHidden},'both unrendered',hidden.rects===0&&bareHidden.rects===0);await image('native-hidden-form');
    const inert=await p.locator('#inert-child').boundingBox();await p.mouse.click(inert.x+inert.width/2,inert.y+inert.height/2);
    check(engine,'Native inert semantics',(await logs(p)).filter(l=>l.name==='inert-activation').length,0,(await logs(p)).filter(l=>l.name==='inert-activation').length===0);
    const fs=await p.locator('#fieldset-a').boundingBox();await p.mouse.click(fs.x+fs.width/2,fs.y+fs.height/2);
    await p.locator('#legend-a').click();await p.locator('#bare-legend').click();
    check(engine,'Native fieldset disable and first legend',{changes:(await logs(p)).filter(l=>l.name==='fieldset-change').length,legend:(await logs(p)).filter(l=>l.name==='legend-activation').length,bare:(await logs(p)).filter(l=>l.name==='bare-legend-activation').length},{changes:0,legend:1,bare:1},(await logs(p)).filter(l=>l.name==='fieldset-change').length===0&&(await logs(p)).filter(l=>l.name==='legend-activation').length===1&&(await logs(p)).filter(l=>l.name==='bare-legend-activation').length===1);
    await p.locator('#ordinary').click();check(engine,'Ordinary grouped button does not submit',(await logs(p)).filter(l=>l.name==='submit').length,0,(await logs(p)).filter(l=>l.name==='submit').length===0);
    await p.locator('#submit').click();await p.locator('#bare-submit').click();check(engine,'Explicit grouped native submit',(await logs(p)).filter(l=>l.name==='submit').map(l=>l.submitter),['submit','bare-submit'],JSON.stringify((await logs(p)).filter(l=>l.name==='submit').map(l=>l.submitter))==='["submit","bare-submit"]');
    await p.locator('#editable').fill('edited');await p.locator('#reset').click();check(engine,'Grouped native reset',await p.locator('#editable').inputValue(),'initial',(await p.locator('#editable').inputValue())==='initial');
    await p.locator('#editable').fill('cancelled');await p.locator('#cancel-reset').check();await p.locator('#reset').click();check(engine,'Cancelled grouped native reset',await p.locator('#editable').inputValue(),'cancelled',(await p.locator('#editable').inputValue())==='cancelled');
    await p.locator('#bare-reset').click();check(engine,'Cancelled bare reset control',await p.locator('#editable').inputValue(),'cancelled',(await p.locator('#editable').inputValue())==='cancelled');
    const formdata=await p.locator('#selection-form').evaluate(n=>[...new FormData(n)]);check(engine,'Selection no native form field',formdata,[],formdata.length===0);
    await writeFile(dir+`artifacts/${engine}-native-logs.json`,JSON.stringify(await logs(p),null,2));
    await load({scenario:'integration'});await p.locator('#open-dialog').click();await p.locator('#open-popover').click();await p.locator('#nested-b').click();
    check(engine,'Nested overlay group selection',await p.locator('#nested-b').getAttribute('aria-pressed'),'true',(await p.locator('#nested-b').getAttribute('aria-pressed'))==='true');
    check(engine,'Independent constrained group state',await p.locator('#constrained-a').getAttribute('aria-pressed'),'true',(await p.locator('#constrained-a').getAttribute('aria-pressed'))==='true');
    await p.setViewportSize({width:640,height:650});await image('nested-overlay-resized');await p.keyboard.press('Escape');await p.keyboard.press('Escape');
    check(engine,'Nested dismissal focus restore',await focus(p),'open-dialog',(await focus(p))==='open-dialog');
    await p.setViewportSize({width:1280,height:1100});await load();
    const axe=await new AxeBuilder({page:p}).include('main').analyze();await writeFile(dir+`artifacts/${engine}-axe.json`,JSON.stringify(axe.violations,null,2));check(engine,'Axe main group',axe.violations.map(v=>v.id),[],axe.violations.length===0);
    await load({scheme:'dark',theme:'forest',dir:'rtl',buttonVariant:'outlined'});await p.locator('#before').focus();await p.keyboard.press('Tab');await p.keyboard.press('ArrowLeft');await image('dark-forest-rtl-outline-focus');
    await load({theme:'enlarged',width:'320'});
    const font=await p.locator('#subject-a').evaluate(n=>getComputedStyle(n).fontSize);check(engine,'Enlarged theme actually doubles font',font,'28px',font==='28px');
    await image('enlarged-320');
    await load({width:'640',long:'true'});await image('long-label-640');
    await p.setViewportSize({width:320,height:700});await load({width:'320'});await image('viewport-320');
    const fit=await p.locator('#subject').evaluate(n=>{const r=n.getBoundingClientRect();const p=n.parentElement.getBoundingClientRect();return {width:r.width,parentWidth:p.width,right:r.right,parentRight:p.right,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth}});
    check(engine,'Compact fullWidth fits parent',fit,'root width equals parent',Math.abs(fit.width-fit.parentWidth)<=.5&&fit.scrollWidth<=fit.clientWidth+.5);
    await p.setViewportSize({width:640,height:900});await p.setViewportSize({width:320,height:700});await p.setViewportSize({width:1280,height:1100});
    await p.emulateMedia({forcedColors:'active'});await load();
    const fc=await p.evaluate(()=>({media:matchMedia('(forced-colors: active)').matches,supported:CSS.supports('forced-color-adjust','auto'),group:getComputedStyle(document.querySelector('#subject-a')).backgroundColor,auto:getComputedStyle(document.querySelector('#bare-auto')).backgroundColor,none:getComputedStyle(document.querySelector('#bare-none')).backgroundColor}));
    results.checks.push({browser:engine,name:'Forced-colors platform control',actual:fc,expected:'native auto substituted and none preserved to establish platform support',pass:fc.auto!==fc.none});await image('forced-colors');
    await p.emulateMedia({forcedColors:'none'});
    if(engine==='webkit'){
      await load();await p.locator('#native-before').focus();await p.keyboard.press('Tab');const nativeTab=await focus(p);await p.locator('#before').focus();await p.keyboard.press('Alt+Tab');const optionTab=await focus(p);
      results.checks.push({browser:engine,name:'macOS keyboard preference control',actual:{nativeTab,optionTab},expected:'native comparison retained; no product attribution from ordinary Tab alone',pass:true});
    }
  } catch(error){results.checks.push({browser:engine,name:'Run exception',actual:error.stack,pass:false});console.log(error.stack);}
  await context.close();await browser.close();
  await writeFile(dir+'browser-results.json',JSON.stringify({...results,completedAt:new Date().toISOString()},null,2));
}
console.log(JSON.stringify({checks:results.checks.length,failures:results.checks.filter(r=>!r.pass).length,browsers:results.browsers}));
