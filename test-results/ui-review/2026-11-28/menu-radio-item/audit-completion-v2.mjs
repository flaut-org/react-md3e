import { chromium, firefox, webkit } from 'playwright';
import { expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir=new URL('.',import.meta.url);const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-item/harness-v2.html';
const output={startedAt:new Date().toISOString(),runs:[]};
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
  const run={browser:name,checks:[],scenarios:{}};output.runs.push(run);const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-radio-item'}}:{})});run.version=browser.version();
  const check=(id,pass,actual)=>run.checks.push({id,status:pass?'PASS':'FAIL',actual});
  try{
    const context=await browser.newContext({viewport:{width:1000,height:800}});const page=await context.newPage();page.setDefaultTimeout(6000);
    const goto=async q=>{await page.goto(base+q);await page.locator('[data-harness-version="MRI-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);};
    const open=async()=>{await page.getByTestId('trigger').click();await page.waitForTimeout(500);};
    const active=()=>page.evaluate(()=>({id:document.activeElement?.getAttribute('data-testid'),role:document.activeElement?.getAttribute('role'),text:document.activeElement?.textContent}));
    for(const entry of ['pointer','keyboard'])for(const key of ['Tab','Shift+Tab']){
      await goto('');if(entry==='pointer')await open();else{await page.getByTestId('before').click();await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');await page.getByTestId('trigger').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(500);}
      await page.keyboard.press(key);const during={active:await active(),expanded:await page.getByTestId('trigger').getAttribute('aria-expanded')};await page.getByTestId('menu').waitFor({state:'hidden'});const final={active:await active(),visible:await page.getByTestId('menu').isVisible()};check(`MRI-05-${entry}-${key}-completed`,during.expanded==='false'&&!final.visible,{during,final});
    }
    await goto('');await open();await expect(page.getByTestId('a')).toHaveAccessibleName('Alpha');await expect(page.getByTestId('a')).toHaveAccessibleDescription('Recommended order');
    run.scenarios.semantics=await page.getByTestId('a').evaluate(n=>({role:n.getAttribute('role'),labelledby:n.getAttribute('aria-labelledby'),describedby:n.getAttribute('aria-describedby'),outer:n.outerHTML,refMatches:window.qaGetRef()===n,refTag:window.qaGetRef()?.tagName}));check('MRI-06-name-description-ref',run.scenarios.semantics.refMatches,run.scenarios.semantics);
    const b=await page.getByTestId('disabled').boundingBox();await page.mouse.click(b.x+b.width/2,b.y+b.height/2);check('MRI-04-item-disabled-pointer',(await page.evaluate(()=>window.qaEvents)).filter(e=>['click','change'].includes(e.type)).length===0&&await page.getByTestId('menu').isVisible(),await page.evaluate(()=>window.qaEvents));
    await goto('?dir=rtl');await page.getByTestId('sub-trigger').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(250);await page.keyboard.press('ArrowLeft');await page.waitForTimeout(500);await page.getByTestId('nested-two').click();await page.getByTestId('sub-root').waitFor({state:'hidden'});check('MRI-09-nested-completed',!(await page.getByTestId('sub-root').isVisible()),{focus:await active()});
    await goto('?modal=0');const tb=await page.getByTestId('trigger').boundingBox();const click=()=>page.mouse.click(tb.x+tb.width/2,tb.y+tb.height/2);const cycles=[];
    for(let i=0;i<3;i++){await click();await expect.poll(()=>page.getByTestId('menu').evaluate(n=>n.getAnimations().some(a=>a.playState==='running')),{intervals:[10]}).toBe(true);await click();cycles.push({expanded:await page.getByTestId('trigger').getAttribute('aria-expanded')});await page.waitForTimeout(25);}
    await page.getByTestId('menu').waitFor({state:'hidden'});await open();await page.getByTestId('b').click();await page.getByTestId('menu').waitFor({state:'hidden'});check('MRI-09-rapid-completed',cycles.every(x=>x.expanded==='false')&&(await page.evaluate(()=>window.qaEvents)).some(e=>e.type==='change'&&e.value==='b'),{cycles,focus:await active(),log:await page.evaluate(()=>window.qaEvents)});
    await goto('?case=long&font=large');await page.setViewportSize({width:320,height:560});await page.getByTestId('trigger').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(500);await page.keyboard.press('ArrowDown');await page.waitForTimeout(150);const longFocus=await active();await page.keyboard.press('Enter');await page.getByTestId('menu').waitFor({state:'hidden'});check('MRI-07-oversize-row-activates',longFocus.id==='b'&&(await page.evaluate(()=>window.qaEvents)).some(e=>e.type==='change'&&e.value==='b'),{longFocus,log:await page.evaluate(()=>window.qaEvents)});
    // Ordinary WebKit Tab native-control comparison, with input sentinels.
    await goto('');await page.getByTestId('after').click();const trace=[];for(let i=0;i<5;i++){await page.keyboard.press('Tab');trace.push(await active());}run.scenarios.nativeTabTrace=trace;
    await context.close();
    if(name==='chromium'){
      const context=await browser.newContext({viewport:{width:390,height:640},isMobile:true,hasTouch:true});const page=await context.newPage();await page.goto(base+'?density=-3');await page.locator('[data-harness-version="MRI-v2"]').waitFor();await page.getByTestId('trigger').tap();await page.waitForTimeout(500);await page.getByTestId('b').tap();const expanded=await page.getByTestId('trigger').getAttribute('aria-expanded');await page.getByTestId('menu').waitFor({state:'hidden'});check('MRI-02-touch-completed',expanded==='false'&&(await page.evaluate(()=>window.qaEvents)).filter(e=>e.type==='change'&&e.value==='b').length===1,{expanded,log:await page.evaluate(()=>window.qaEvents)});await context.close();
    }
  }catch(error){run.error={message:error.message,stack:error.stack};}finally{await browser.close();await writeFile(new URL('completion-results-v2.json',dir),JSON.stringify(output,null,2));}
}
output.completedAt=new Date().toISOString();await writeFile(new URL('completion-results-v2.json',dir),JSON.stringify(output,null,2));console.log(JSON.stringify(output.runs.map(r=>({browser:r.browser,failed:r.checks.filter(x=>x.status==='FAIL').map(x=>x.id),error:r.error?.message}))));
