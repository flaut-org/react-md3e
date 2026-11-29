import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('.', import.meta.url);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-item/harness-v1.html';
const output = { startedAt: new Date().toISOString(), runs: [] };
const focused = page => page.evaluate(() => ({ id: document.activeElement?.getAttribute('data-testid'), text: document.activeElement?.textContent }));
const geometry = page => page.getByTestId('menu').evaluate(menu => {
  const rect = n => n.getBoundingClientRect().toJSON();
  return { viewport: { innerWidth, innerHeight, clientWidth: document.documentElement.clientWidth }, popup: rect(menu), scrollHeight: menu.scrollHeight, clientHeight: menu.clientHeight,
    rows: [...menu.querySelectorAll('[data-md3-menu-item]:not([hidden])')].map(n => { const primary=n.querySelector('[data-md3-list-primary]'); const leading=n.querySelector('[data-leading-kind]'); const trailing=n.querySelector('[data-trailing-kind]'); const r=n.getBoundingClientRect(); return { id: n.dataset.testid, rect: rect(n), primary: primary && rect(primary), leading: leading && rect(leading), trailing: trailing && rect(trailing), fontSize: primary && getComputedStyle(primary).fontSize, direction: getComputedStyle(n).direction, hit: n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)) }; }) };
});
await mkdir(new URL('images/', dir), { recursive: true });
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const run = { browser: name, checks: [], scenarios: {}, console: [] }; output.runs.push(run);
  const browser = await engine.launch({ headless: true, ...(name==='firefox'? {env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-radio-item'}}:{}) });
  run.version = browser.version();
  try {
    const context=await browser.newContext({viewport:{width:1000,height:800}}); const page=await context.newPage(); page.setDefaultTimeout(6000);
    page.on('pageerror',error=>run.console.push(error.message));
    const check=(id,pass,actual)=>run.checks.push({id,status:pass?'PASS':'FAIL',actual});
    const goto=async q=>{await page.goto(base+q);await page.locator('[data-harness-version="MRI-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);};
    const open=async()=>{await page.getByTestId('trigger').click();await page.waitForTimeout(500);};
    const shot=async slug=>{await page.screenshot({path:new URL(`images/${name}-${slug}.png`,dir).pathname,animations:'allow'});};
    await goto('');await page.getByTestId('trigger').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(500);await page.keyboard.press('End');await page.keyboard.press('a');
    const immediate=await focused(page);await page.waitForTimeout(80);const after80=await focused(page);await page.waitForTimeout(500);const after580=await focused(page);
    run.scenarios.typeahead={immediate,after80,after580};check('MRI-05-typeahead-settled',after80.id==='a',run.scenarios.typeahead);
    await page.keyboard.press('ArrowDown');await page.waitForTimeout(50); const beforeSpace=await focused(page);await page.keyboard.press('Space');await page.waitForTimeout(500);
    check('MRI-02-space-isolated',beforeSpace.id==='b' && !(await page.getByTestId('menu').isVisible()) && (await page.evaluate(()=>window.qaEvents)).filter(x=>x.type==='change'&&x.value==='b').length===1,{beforeSpace,afterSpace:await focused(page),log:await page.evaluate(()=>window.qaEvents)});
    // Isolated actual Tab exit from both fresh pointer and keyboard entry.
    for(const entry of ['pointer','keyboard']) { await goto('');if(entry==='pointer')await open();else {await page.getByTestId('trigger').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(500);} await page.keyboard.press('Tab');await page.waitForTimeout(100);run.scenarios[`${entry}TabExit`]={focus:await focused(page),visible:await page.getByTestId('menu').isVisible()};check(`MRI-05-${entry}-Tab`,!run.scenarios[`${entry}TabExit`].visible,run.scenarios[`${entry}TabExit`]); }

    await page.setViewportSize({width:320,height:560});await goto('?case=long&font=large');await open();
    run.scenarios.narrow=await geometry(page);await shot('narrow-large-text');
    check('MRI-07-long-containment',run.scenarios.narrow.viewport.innerWidth===320&&run.scenarios.narrow.popup.x>=7.25&&run.scenarios.narrow.popup.x+run.scenarios.narrow.popup.width<=312.75,run.scenarios.narrow);
    const overlap=run.scenarios.narrow.rows.filter(x=>x.primary&&x.trailing && (x.direction==='rtl'?x.trailing.x+x.trailing.width>x.primary.x+0.75:x.primary.x+x.primary.width>x.trailing.x+0.75));
    check('MRI-07-label-trailing-nonoverlap',overlap.length===0,overlap);
    await page.keyboard.press('End');await page.waitForTimeout(200);run.scenarios.longEnd={focus:await focused(page),geometry:await geometry(page)};check('MRI-07-scroll-end-reachable',run.scenarios.longEnd.focus.id==='extra-9'&&run.scenarios.longEnd.geometry.rows.find(x=>x.id==='extra-9').hit,run.scenarios.longEnd);
    await page.setViewportSize({width:500,height:320});await page.waitForTimeout(300);run.scenarios.resize=await geometry(page);await shot('resized-short');
    check('MRI-09-resize',run.scenarios.resize.popup.x>=-0.75&&run.scenarios.resize.popup.y>=-0.75&&run.scenarios.resize.popup.x+run.scenarios.resize.popup.width<=500.75&&run.scenarios.resize.popup.y+run.scenarios.resize.popup.height<=320.75,run.scenarios.resize);
    await page.getByTestId('extra-9').click();run.scenarios.resizeAction=await page.getByTestId('extra-9').getAttribute('aria-checked');

    await page.setViewportSize({width:1000,height:800});await goto('?dir=rtl');await page.getByTestId('sub-trigger').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(300);await page.keyboard.press('ArrowLeft');await page.waitForTimeout(500);run.scenarios.nestedRtl={focus:await focused(page),menus:await page.getByRole('menu').count()};await page.getByTestId('nested-two').click();await page.waitForTimeout(300);check('MRI-09-nested-rtl-radio',!(await page.getByTestId('sub-root').isVisible()),run.scenarios.nestedRtl);

    await goto('?modal=0');const triggerBox=await page.getByTestId('trigger').boundingBox();const clickTrigger=()=>page.mouse.click(triggerBox.x+triggerBox.width/2,triggerBox.y+triggerBox.height/2);
    const rapid=[];for(let i=0;i<3;i++){await clickTrigger();await page.waitForTimeout(35);const entering=await page.getByTestId('menu').evaluate(n=>n.getAnimations().some(a=>a.playState==='running'));await clickTrigger();await page.waitForTimeout(40);rapid.push({entering,closed:!(await page.getByTestId('menu').isVisible())});}
    await open();await page.getByTestId('b').click();await page.waitForTimeout(300);run.scenarios.rapid={cycles:rapid,log:await page.evaluate(()=>window.qaEvents)};check('MRI-09-rapid-recovery',rapid.every(x=>x.entering&&x.closed)&&run.scenarios.rapid.log.some(e=>e.type==='change'&&e.value==='b'),run.scenarios.rapid);

    await goto('');await page.emulateMedia({forcedColors:'active'});await open();run.scenarios.forced={media:await page.evaluate(()=>matchMedia('(forced-colors:active)').matches),supports:await page.evaluate(()=>CSS.supports('forced-color-adjust','auto')),colors:await page.locator('[data-testid^="color-"]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.testid,background:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,adjust:getComputedStyle(n).forcedColorAdjust}))),ax:await page.getByTestId('menu').ariaSnapshot()};await page.keyboard.press('ArrowDown');await shot('forced-colors');
    await context.close();
    if(name==='chromium') {
      const touch=await browser.newContext({viewport:{width:390,height:640},isMobile:true,hasTouch:true,deviceScaleFactor:1});const tp=await touch.newPage();await tp.goto(base+'?density=-3');await tp.locator('[data-harness-version="MRI-v1"]').waitFor();await tp.getByTestId('trigger').tap();await tp.waitForTimeout(500);run.scenarios.touch={geometry:await geometry(tp),coarse:await tp.evaluate(()=>matchMedia('(pointer:coarse)').matches)};await tp.getByTestId('b').tap();await tp.waitForTimeout(300);check('MRI-02-touch',!(await tp.getByTestId('menu').isVisible())&&(await tp.evaluate(()=>window.qaEvents)).filter(e=>e.type==='change'&&e.value==='b').length===1,await tp.evaluate(()=>window.qaEvents));check('MRI-07-coarse-density',run.scenarios.touch.geometry.viewport.innerWidth===390&&run.scenarios.touch.coarse&&run.scenarios.touch.geometry.rows.find(x=>x.id==='b').rect.height>=47.25,run.scenarios.touch);await tp.getByTestId('trigger').tap();await tp.waitForTimeout(500);await tp.screenshot({path:new URL('images/chromium-touch.png',dir).pathname});await touch.close();
      const next=await browser.newContext({viewport:{width:1100,height:900}});const np=await next.newPage();const messages=[];np.on('pageerror',e=>messages.push(e.message));np.on('console',m=>{if(['error','warning'].includes(m.type()))messages.push(m.text());});const response=await np.goto('http://127.0.0.1:3100/menus');const html=await response.text();await np.getByRole('button',{name:'Uncontrolled radio menu',exact:true}).click();await np.getByRole('menuitemradio',{name:'Second',exact:true}).click();await np.getByRole('button',{name:'Uncontrolled radio menu',exact:true}).click();await np.waitForTimeout(500);run.scenarios.next={httpStatus:response.status(),serverTriggerPresent:html.includes('Uncontrolled radio menu'),checked:await np.getByRole('menuitemradio',{name:'Second',exact:true}).getAttribute('aria-checked'),console:messages,limit:'MenuRadioItems here originate in a client demo; no direct server-authored item RSC proof.'};await np.screenshot({path:new URL('images/chromium-production-next.png',dir).pathname});await next.close();
    }
  } catch(error) {run.error={message:error.message,stack:error.stack};}
  finally {await browser.close();await writeFile(new URL('boundary-results-v1.json',dir),JSON.stringify(output,null,2));}
}
output.completedAt=new Date().toISOString();await writeFile(new URL('boundary-results-v1.json',dir),JSON.stringify(output,null,2));console.log(JSON.stringify(output.runs.map(r=>({browser:r.browser,failed:r.checks.filter(c=>c.status==='FAIL').map(c=>c.id),error:r.error?.message}))));
