import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const out = resolve('test-results/ui-review/2026-11-28/checkbox');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/harness.html';
const results: any = { startedAt:new Date().toISOString(), browsers:{}, checks:[], screenshots:[], anomalies:[], console:[] };
const check = (name:string, pass:boolean, actual:unknown, expected:unknown) => results.checks.push({ name, status:pass?'PASS':'FAIL', actual, expected });
const shot = async (page:any, name:string, locator?:any) => { const p=resolve(out,name+'.png'); await (locator??page).screenshot({path:p,animations:'allow',fullPage:!locator}); results.screenshots.push(name+'.png'); };
const state = async (locator:any) => locator.evaluate((node:HTMLElement) => {
  const input = node.parentElement?.querySelector('input');
  return { aria:node.getAttribute('aria-checked'),disabled:node.getAttribute('aria-disabled'),readonly:node.getAttribute('aria-readonly'),tabIndex:node.tabIndex, checked:input?.checked, indeterminate:input?.indeterminate, outer:node.outerHTML };
});
const save = async () => writeFile(resolve(out,'audit-v3-results.json'),JSON.stringify(results,null,2));

for (const [name, engine] of Object.entries({chromium,firefox,webkit})) {
  const firefoxDir = '/private/tmp/react-md3e-qa-firefox-checkbox';
  await mkdir(firefoxDir,{recursive:true});
  const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:firefoxDir}}:{})});
  results.browsers[name]=browser.version();
  const context=await browser.newContext({viewport:{width:1280,height:1000},locale:'en-US',deviceScaleFactor:1});
  const page=await context.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror',(e:Error)=>results.console.push({browser:name,type:'pageerror',message:e.message}));
  page.on('console',(m:any)=>{ if(['warning','error'].includes(m.type())) results.console.push({browser:name,type:m.type(),message:m.text()}); });
  try {
    if(name==='chromium') {
      const meta=JSON.parse(await readFile(resolve(out,'discovery-timestamps.json'),'utf8'));
      meta.firstUiCheckAt ??= new Date().toISOString();
      await writeFile(resolve(out,'discovery-timestamps.json'),JSON.stringify(meta,null,2));
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-checkbox--playground&viewMode=story');
      await page.getByRole('checkbox').waitFor();
      await page.screenshot({path:resolve(out,'storybook-default.png'),animations:'allow'});
      results.storybook={url:page.url(),state:await state(page.getByRole('checkbox')),body:await page.locator('body').innerText()};
      await page.getByRole('checkbox').click();
      check('storybook real activation',(await page.getByRole('checkbox').getAttribute('aria-checked'))==='true',await page.getByRole('checkbox').getAttribute('aria-checked'),'true');
    }
    await page.goto(base);
    await page.locator('[data-harness-version="checkbox-v1"]').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(250);
    check(name+' immutable fixture marker',await page.locator('[data-harness-version]').getAttribute('data-harness-version')==='checkbox-v1',await page.locator('[data-harness-version]').getAttribute('data-harness-version'),'checkbox-v1');
    const cb=(id:string)=>page.getByTestId(id);
    results[name]={initial:await page.locator('[data-md3-checkbox]').evaluateAll((nodes:HTMLElement[])=>nodes.map(node=>{const r=node.getBoundingClientRect(),s=getComputedStyle(node),i=node.querySelector('[data-indicator]') as HTMLElement,b=i?.getBoundingClientRect(); return {testid:node.getAttribute('data-testid'),aria:node.getAttribute('aria-checked'),role:node.getAttribute('role'),tabIndex:node.tabIndex,rect:{x:r.x,y:r.y,width:r.width,height:r.height},display:s.display,hidden:node.hidden,indicator:b&&{x:b.x,y:b.y,width:b.width,height:b.height},fill:i&&getComputedStyle(i).backgroundColor};}))};
    await shot(page,name+'-states',page.locator('#states'));
    const r=await cb('uncontrolled').boundingBox(),i=await cb('uncontrolled').locator('[data-indicator]').boundingBox();
    check(name+' 48/18 geometry',Math.abs(r.width-48)<=.5&&Math.abs(r.height-48)<=.5&&Math.abs(i.width-18)<=.5&&Math.abs(i.height-18)<=.5&&Math.abs(i.x-r.x-15)<=.5,{r,i},'48px root,18px centered box');
    await page.evaluate(()=>window.qa.resetLog());
    await cb('uncontrolled').click();
    await cb('uncontrolled').focus();
    await page.keyboard.press('Space');
    let events=await page.evaluate(()=>window.qa.events);
    check(name+' uncontrolled mouse+Space',(await cb('uncontrolled').getAttribute('aria-checked'))==='false'&&events.filter((e:any)=>e.id==='uncontrolled').length===2,{state:await state(cb('uncontrolled')),events},'false after2activations;2native next-value events');
    await page.locator('#u-label > span:last-child').click();
    check(name+' wrapping label',(await cb('uncontrolled').getAttribute('aria-checked'))==='true',await state(cb('uncontrolled')),'checked');
    await page.locator('label[for="for-input"]').click();
    check(name+' for/id label',(await cb('for-label').getAttribute('aria-checked'))==='true',await state(cb('for-label')),'checked');
    await cb('controlled').click();
    await cb('fixed-false').click();
    await cb('fixed-true').click();
    await cb('veto').click();
    check(name+' controlled+veto',(await cb('controlled').getAttribute('aria-checked'))==='true'&&(await cb('fixed-false').getAttribute('aria-checked'))==='false'&&(await cb('fixed-true').getAttribute('aria-checked'))==='true'&&(await cb('veto').getAttribute('aria-checked'))==='false',await Promise.all(['controlled','fixed-false','fixed-true','veto'].map(id=>state(cb(id)))),'updating true,fixed false/true,veto false');
    await cb('mixed-false').click();await cb('mixed-true').click();await cb('mixed-clear').click();
    check(name+' mixed ownership',(await cb('mixed-false').getAttribute('aria-checked'))==='mixed'&&(await cb('mixed-true').getAttribute('aria-checked'))==='mixed'&&(await cb('mixed-clear').getAttribute('aria-checked'))==='true',await Promise.all(['mixed-false','mixed-true','mixed-clear'].map(id=>state(cb(id)))),'retained mixed,mixed,cleared true');
    await page.evaluate(()=>window.qa.resetLog());
    const disabledTextRect=await page.getByText('Disabled unchecked',{exact:true}).boundingBox(); await page.mouse.click(disabledTextRect.x+5,disabledTextRect.y+5);
    await cb('readonly').click();await cb('readonly').focus();await page.keyboard.press('Space');
    check(name+' disabled and readonly block',(await cb('disabled').getAttribute('aria-checked'))==='false'&&(await cb('readonly').getAttribute('aria-checked'))==='true'&&(await page.evaluate(()=>window.qa.events)).length===0,{events:await page.evaluate(()=>window.qa.events),states:await Promise.all(['disabled','readonly'].map(id=>state(cb(id))))},'unchanged,no callbacks');
    await cb('initial-true').focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
    results[name].focus=await cb('initial-true').evaluate((n:HTMLElement)=>({active:document.activeElement===n,outline:getComputedStyle(n).outline,offset:getComputedStyle(n).outlineOffset,before:getComputedStyle(n,'::before').cssText}));
    check(name+' visible keyboard focus',results[name].focus.active&&results[name].focus.outline.includes('solid'),results[name].focus,'visible solid focus ring');
    await shot(page,name+'-focus',page.locator('#states'));
    const tabStops=[];await page.locator('#before').focus();
    for(let j=0;j<27;j++){await page.keyboard.press('Tab');tabStops.push(await page.evaluate(()=>({tag:document.activeElement?.tagName,testid:document.activeElement?.getAttribute('data-testid'),id:document.activeElement?.id,role:document.activeElement?.getAttribute('role')})));}
    results[name].tabStops=tabStops;
    check(name+' tab order skips disabled+native+hidden',!tabStops.some(x=>x.testid==='disabled'||x.testid==='disabled-checked'||x.testid==='disabled-mixed'||x.testid==='tab-minus'||x.testid==='hidden-checkbox'||x.tag==='INPUT'),tabStops,'one visible stop per enabled control;readonly included;hidden skipped');
    await page.locator('#refs').click();
    check(name+' refs',JSON.stringify(await page.evaluate(()=>window.qa.refs)).includes('"root":"SPAN"')&&JSON.stringify(await page.evaluate(()=>window.qa.refs)).includes('"type":"checkbox"'),await page.evaluate(()=>window.qa.refs),'SPAN/root and native checkbox/inputRef');
    results[name].names=await page.locator('#labels').ariaSnapshot();
    results[name].hidden=await cb('hidden-checkbox').evaluate((n:HTMLElement)=>({hidden:n.hidden,display:getComputedStyle(n).display,rect:n.getBoundingClientRect().toJSON(),hit:document.elementFromPoint(n.getBoundingClientRect().x+24,n.getBoundingClientRect().y+24)?.outerHTML,html:n.outerHTML,bareDisplay:getComputedStyle(document.querySelector('[data-testid="hidden-span"]')!).display}));
    check(name+' hidden native presentation',results[name].hidden.rect.width===0&&results[name].hidden.display==='none',results[name].hidden,'hidden custom matches bare hidden span: display none;zero target');
    const values=await page.locator('#qa-form').evaluate((n:HTMLFormElement)=>[...new FormData(n)]);
    check(name+' FormData',JSON.stringify(values)===JSON.stringify([['choice','a'],['choice','b'],['mixed-on','on'],['external','yes']]),values,'A/B+mixed-on+external; unchecked/disabled omitted');
    await page.locator('#submit').click();
    results[name].validation={focus:await page.evaluate(()=>({tag:document.activeElement?.tagName,testid:document.activeElement?.getAttribute('data-testid'),id:document.activeElement?.id,html:document.activeElement?.outerHTML})),input:await page.locator('#required-input').evaluate((n:HTMLInputElement)=>({missing:n.validity.valueMissing,checked:n.checked,rect:n.getBoundingClientRect().toJSON()}))};
    check(name+' required validation usable focus',results[name].validation.input.missing&&results[name].validation.focus.testid==='required',results[name].validation,'invalid required visible root focused');
    await cb('required').click();await page.locator('#submit').click();
    check(name+' successful submit',(await page.locator('#submitted').innerText()).includes('accepted'),await page.locator('#submitted').innerText(),'required accepted submitted');
    await page.locator('#reset').click();
    results[name].reset=await state(cb('required'));
    const fieldsetRect=await cb('fieldset-checkbox').boundingBox();await page.mouse.click(fieldsetRect.x+24,fieldsetRect.y+24);
    results[name].fieldset={custom:await state(cb('fieldset-checkbox')),native:await page.locator('#fieldset-native').evaluate((n:HTMLInputElement)=>({checked:n.checked,matchesDisabled:n.matches(':disabled')})),events:await page.evaluate(()=>window.qa.events)};
    check(name+' disabled fieldset changes blocked',results[name].fieldset.custom.aria==='false',results[name].fieldset,'no state change beneath disabled fieldset');
    await page.evaluate(()=>window.qa.resetLog());
    const initial=await cb('uncontrolled').getAttribute('aria-checked');
    for(let j=0;j<10;j++) await cb('uncontrolled').click({delay:0});
    const rapid=await page.evaluate(()=>window.qa.events);
    check(name+' rapid repeated clicks',(await cb('uncontrolled').getAttribute('aria-checked'))===initial&&rapid.length===10,{initial,final:await cb('uncontrolled').getAttribute('aria-checked'),events:rapid},'10events;original parity');
    await cb('narrow-checkbox').scrollIntoViewIfNeeded();
    const narrow=await cb('narrow-checkbox').boundingBox();
    check(name+' constrained target fixed',Math.abs(narrow.width-48)<=.5,narrow,'48px despite96px wrapping row');
    await cb('scroll-checkbox').click();
    await cb('hidden-parent').click();await cb('rtl-checkbox').click();
    await shot(page,name+'-constraints',page.locator('#constraints'));
    const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    results[name].axe={violations:axe.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({html:n.html,target:n.target,summary:n.failureSummary}))}))};
    check(name+' axe',axe.violations.length===0,results[name].axe,'no axe violations');
    await page.locator('#open-dialog').click();await cb('dialog-checkbox').click();
    await page.getByRole('button',{name:'More preferences',exact:true}).click();await cb('popover-checkbox').click();
    check(name+' nested overlay toggle',(await cb('popover-checkbox').getAttribute('aria-checked'))==='true'&&await page.getByRole('button',{name:'Next popover action'}).isVisible(),{state:await state(cb('popover-checkbox')),dialogs:await page.getByRole('dialog').count()},'nested toggle checked;popover stays usable');
    await shot(page,name+'-nested');await page.keyboard.press('Escape');await page.getByRole('button',{name:'Close dialog',exact:true}).click();
    await page.setViewportSize({width:320,height:640});
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    await cb('narrow-checkbox').scrollIntoViewIfNeeded();
    results[name].compact={width:await page.evaluate(()=>window.innerWidth),scrollWidth:await page.evaluate(()=>document.documentElement.scrollWidth),rect:await cb('narrow-checkbox').boundingBox()};
    await shot(page,name+'-compact',page.locator('#constraints'));
    await page.setViewportSize({width:640,height:320});
    await cb('uncontrolled').click();
    results[name].landscape=await cb('uncontrolled').boundingBox();
    if(name==='chromium') {
      for(const query of ['?scheme=dark','?brand=forest&scheme=dark','?brand=expressive&dir=rtl']){
        await page.setViewportSize({width:1280,height:1000});await page.goto(base+query);await page.locator('[data-harness-version="checkbox-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
        await shot(page,'theme-'+query.replace(/\W+/g,'-'),page.locator('#states'));
        results.themes??=[];results.themes.push({query,indicator:await cb('initial-true').locator('[data-indicator]').evaluate((n:HTMLElement)=>{const s=getComputedStyle(n),root=getComputedStyle(n.closest('[data-harness-version]')!);return {bg:s.backgroundColor,mark:s.color,primary:root.getPropertyValue('--md-sys-color-primary'),surface:root.getPropertyValue('--md-sys-color-surface'),onSurface:root.getPropertyValue('--md-sys-color-on-surface')};})});
      }
      await page.emulateMedia({forcedColors:'active'});await shot(page,'forced-colors',page.locator('#states'));results.forced=await cb('initial-true').locator('[data-indicator]').evaluate((n:HTMLElement)=>({bg:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,forced:getComputedStyle(n).forcedColorAdjust}));
      await page.emulateMedia({forcedColors:'none'});
      const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1280,height:900}});const server=await nojs.newPage();
      const response=await server.goto('http://127.0.0.1:3100/selection-controls');await writeFile(resolve(out,'production-server.html'),await response!.text());
      results.ssr={status:response!.status(),checkbox:await state(server.getByRole('checkbox',{name:'Server checkbox',exact:true})),width:await server.getByRole('checkbox',{name:'Server checkbox',exact:true}).evaluate((n:HTMLElement)=>getComputedStyle(n).width)};
      await shot(server,'production-no-js');await nojs.close();
      await page.goto('http://127.0.0.1:3100/selection-controls');await page.getByRole('checkbox',{name:'Travel updates',exact:true}).click();check('production hydration interaction',await page.getByRole('checkbox',{name:'Travel updates',exact:true}).getAttribute('aria-checked')==='true',await state(page.getByRole('checkbox',{name:'Travel updates',exact:true})),'checked');
      await page.goto('http://127.0.0.1:3100/streaming');results.streaming={checked:await page.getByRole('checkbox',{name:'Streamed checkbox',exact:true}).getAttribute('aria-checked')};
      const touchContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});const touch=await touchContext.newPage();await touch.goto(base);await touch.locator('[data-harness-version="checkbox-v1"]').waitFor();
      results.touchViewport=await touch.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth}));await touch.getByTestId('uncontrolled').tap();await touch.getByTestId('readonly').tap();
      results.touch={uncontrolled:await state(touch.getByTestId('uncontrolled')),readonly:await state(touch.getByTestId('readonly')),viewport:results.touchViewport};
      check('emulated touch toggles enabled',results.touch.uncontrolled.aria==='true'&&results.touch.readonly.aria==='true'&&results.touchViewport.innerWidth===390,results.touch,'enabled toggled;readonly unchanged;CSSviewport390');await shot(touch,'touch-states',touch.locator('#states'));await touchContext.close();
    }
  } catch(e:any) { results.anomalies.push({browser:name,error:e.stack}); }
  await save();await context.close();await browser.close();
}
results.finishedAt=new Date().toISOString();await save();
console.log(JSON.stringify({browsers:results.browsers,checks:results.checks.map((x:any)=>({name:x.name,status:x.status})),anomalies:results.anomalies,console:results.console},null,2));
