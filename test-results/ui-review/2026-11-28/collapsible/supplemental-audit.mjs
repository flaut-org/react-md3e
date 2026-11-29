import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.resolve('test-results/ui-review/2026-11-28/collapsible');const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/collapsible/';
const out={startedAt:new Date().toISOString(),investigations:[],production:[],errors:[]};
for(const [engine,launcher] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
  const browser=await launcher.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-collapsible'}}:{})});
  const context=await browser.newContext({viewport:{width:1000,height:900},deviceScaleFactor:1});const page=await context.newPage();
  const logs=[];page.on('console',(m)=>{if(m.type()==='error'||m.type()==='warning')logs.push({type:m.type(),text:m.text()});});page.on('pageerror',(e)=>out.errors.push({engine,error:String(e)}));
  try{
    await page.goto(url+'investigation.html');await page.locator('[data-harness-version="collapsible-investigation-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
    const activation=[];
    for(const id of ['generated','custom','custom-explicit','span','div','function-native','base-span','base-div']){
      const trigger=page.locator(`#${id} > [aria-expanded]`);await trigger.focus();
      const before=await trigger.getAttribute('aria-expanded');await page.keyboard.press('Enter');await page.waitForTimeout(800);const enter=await trigger.getAttribute('aria-expanded');await page.keyboard.press('Space');await page.waitForTimeout(800);const space=await trigger.getAttribute('aria-expanded');
      await trigger.click();await page.waitForTimeout(800);
      const dom=await page.locator(`#${id}`).evaluate((n)=>{const t=n.querySelector('[aria-expanded]'),p=n.querySelector('[data-md3-collapsible-panel], [data-open]:not([aria-expanded])');return {tag:t.tagName,role:t.getAttribute('role'),tabIndex:t.tabIndex,id:t.id,panelLabelledby:p?.getAttribute('aria-labelledby'),labelTargetExists:!!document.getElementById(p?.getAttribute('aria-labelledby')),expanded:t.getAttribute('aria-expanded')};});
      activation.push({id,before,enter,space,dom,ariaSnapshot:await page.locator(`#${id}`).ariaSnapshot()});
    }
    const axe=await new AxeBuilder({page}).include('main').analyze();await writeFile(path.join(dir,'raw',`${engine}-axe-trigger-controls.json`),JSON.stringify(axe,null,2));
    const result={engine,kind:'trigger-controls',activation,refs:await page.evaluate(()=>window.__control.refs),events:await page.evaluate(()=>window.__control.events),console:logs.splice(0),axe:axe.violations.map((v)=>({id:v.id,impact:v.impact,targets:v.nodes.map((n)=>n.target)}))};out.investigations.push(result);console.log(JSON.stringify(result));
    await page.locator('#custom-case').screenshot({path:path.join(dir,'images',`${engine}-custom-id-linkage.png`)});await page.locator('#span-case').screenshot({path:path.join(dir,'images',`${engine}-span-keyboard-control.png`)});
    await page.goto(url+'harness.html?dark=1&rtl=1&large=1');await page.locator('[data-harness-version="collapsible-v1"]').waitFor();await page.setViewportSize({width:390,height:700});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(800);await page.locator('#narrow-parent').scrollIntoViewIfNeeded();
    const geom=await page.evaluate(()=>{const rect=(s)=>document.querySelector(s).getBoundingClientRect().toJSON();return {parent:rect('#narrow-parent'),root:rect('#narrow-parent > [data-md3-collapsible]'),panel:rect('#narrow-parent [data-md3-collapsible-panel]'),inner:rect('#narrow-parent [data-md3-collapsible-panel] > div'),button:rect('#narrow-action'),next:rect('#scroll-parent'),scrollY};});
    await page.locator('#narrow-parent').screenshot({path:path.join(dir,'images',`${engine}-narrow-recheck.png`),animations:'allow'});out.investigations.push({engine,kind:'narrow-locator-screenshot-boundary',geometry:geom});
    await page.setViewportSize({width:1000,height:800});await page.goto(url+'harness.html');await page.locator('[data-harness-version="collapsible-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
    await page.getByTestId('main-trigger').click();await page.waitForTimeout(800);await page.locator('#add-extra').click();await page.waitForTimeout(800);await page.locator('#add-extra').click();await page.waitForTimeout(800);
    const removed=await page.locator('#main-panel').evaluate((n)=>({height:n.getBoundingClientRect().height,inner:n.firstElementChild.getBoundingClientRect().height,scrollHeight:n.scrollHeight,clientHeight:n.clientHeight}));
    await page.getByTestId('main-trigger').click();await page.waitForTimeout(800);await page.getByTestId('main-trigger').click();await page.waitForTimeout(80);await page.setViewportSize({width:320,height:600});await page.waitForTimeout(800);
    const resized=await page.locator('#main-panel').evaluate((n)=>({height:n.getBoundingClientRect().height,inner:n.firstElementChild.getBoundingClientRect().height,scrollHeight:n.scrollHeight,clientHeight:n.clientHeight,width:n.getBoundingClientRect().width,innerWidth}));await page.locator('#main-action').click();
    out.investigations.push({engine,kind:'dynamic-removal-and-midmotion-resize',removed,resized,clicks:await page.evaluate(()=>window.__qa.clicks)});
    await page.locator('#main-root > button').focus();await page.keyboard.press('Shift+Tab');const backward=await page.evaluate(()=>document.activeElement.id);
    await page.locator('#bare-button').focus();await page.keyboard.press('Tab');const nativeTab=await page.evaluate(()=>({id:document.activeElement.id,tag:document.activeElement.tagName}));await page.locator('#bare-button').focus();await page.keyboard.press('Alt+Tab');const optionTab=await page.evaluate(()=>({id:document.activeElement.id,tag:document.activeElement.tagName}));
    out.investigations.push({engine,kind:'tab-platform-control',backward,nativeTab,optionTab});
    const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:800}});const np=await nojs.newPage();const response=await np.goto('http://127.0.0.1:3100/essentials');const nojsRoot=np.locator('[data-md3-collapsible]').first();
    const server={status:response.status(),rootMarkup:await nojsRoot.evaluate((n)=>n.outerHTML),triggerCss:await nojsRoot.locator('button').evaluate((n)=>({height:n.getBoundingClientRect().height,font:getComputedStyle(n).fontFamily,background:getComputedStyle(n).backgroundColor})),expanded:await nojsRoot.locator('button').getAttribute('aria-expanded')};await nojs.close();
    await page.goto('http://127.0.0.1:3100/essentials');await page.getByRole('button',{name:'Travel details',exact:true}).click();await page.getByLabel('Retained travel note',{exact:true}).fill('Production hydration note');await page.getByRole('button',{name:'Travel details',exact:true}).click();await page.waitForTimeout(800);await page.getByRole('button',{name:'Travel details',exact:true}).click();await page.waitForTimeout(800);
    const hydratedValue=await page.getByLabel('Retained travel note',{exact:true}).inputValue();
    await page.goto('http://127.0.0.1:3100/streaming');await page.getByRole('button',{name:'Streamed disclosure',exact:true}).click();await page.waitForTimeout(800);const streamed=await page.getByRole('region',{name:'Streamed disclosure',exact:true}).isVisible();
    const rsc=await context.request.get('http://127.0.0.1:3100/streaming',{headers:{RSC:'1'}});const body=await rsc.text();await writeFile(path.join(dir,'raw',`${engine}-production-rsc.txt`),body);
    out.production.push({engine,server,hydratedValue,streamed,rsc:{status:rsc.status(),contentType:rsc.headers()['content-type'],characters:body.length,mentionsCollapsible:body.includes('Collapsible'),mentionsClientChunks:/static\/chunks/.test(body)},console:logs.splice(0)});
  }catch(error){out.errors.push({engine,error:String(error),stack:error.stack});}
  await context.close();
  const tc=await browser.newContext({viewport:{width:390,height:700},hasTouch:true,...(engine==='firefox'?{}:{isMobile:true}),reducedMotion:'reduce'});const tp=await tc.newPage();
  await tp.goto(url+'harness.html');await tp.locator('[data-harness-version="collapsible-v1"]').waitFor();await tp.evaluate(()=>{window.__touch=[];for(const type of ['pointerdown','pointerup','touchstart','touchend','click'])document.querySelector('#main-root > button').addEventListener(type,(e)=>window.__touch.push({type:e.type,pointerType:e.pointerType,isTrusted:e.isTrusted,touches:e.touches?.length}));});await tp.getByTestId('main-trigger').tap();await tp.waitForTimeout(220);out.investigations.push({engine,kind:'touch-native-event-control',events:await tp.evaluate(()=>window.__touch),maxTouchPoints:await tp.evaluate(()=>navigator.maxTouchPoints)});await tc.close();await browser.close();await writeFile(path.join(dir,'raw','supplemental-results.json'),JSON.stringify(out,null,2));
}
out.finishedAt=new Date().toISOString();await writeFile(path.join(dir,'raw','supplemental-results.json'),JSON.stringify(out,null,2));console.log(JSON.stringify({finishedAt:out.finishedAt,errors:out.errors}));
