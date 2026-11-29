import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = path.resolve('test-results/ui-review/2026-11-28/calendar-day');
const results = { startedAt:new Date().toISOString(), discoverySavedAt:(await fs.stat(path.join(root,'initial-inventory.md'))).birthtime.toISOString(), checks:[], errors:[] };
const harness = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/calendar-day/harness.html';
await fs.mkdir(path.join(root,'video'),{recursive:true});
const save = async (file, object) => fs.writeFile(path.join(root,file),JSON.stringify(object,null,2));
const check = (name, outcome, detail={}) => { results.checks.push({name,outcome,...detail}); console.log(JSON.stringify({name,outcome,...detail})); };
const adapter = { outputDir:root, outputPath:(name)=>path.join(root,name),attach:async()=>{} };
const getDay = async (locator) => locator.evaluate((node)=>{
  const box = (r)=>({x:r.x,y:r.y,width:r.width,height:r.height});
  const style = getComputedStyle(node);
  const before = getComputedStyle(node,'::before');
  const after = getComputedStyle(node,'::after');
  const r = node.getBoundingClientRect();
  const textRange = document.createRange(); textRange.selectNodeContents(node);
  return {tag:node.tagName,type:node.type,disabled:node.disabled,attrs:Object.fromEntries([...node.attributes].map(a=>[a.name,a.value])),rect:box(r),text:node.textContent,textRect:box(textRange.getBoundingClientRect()),style:{color:style.color,fontSize:style.fontSize,lineHeight:style.lineHeight,outline:style.outline,outlineOffset:style.outlineOffset,background:style.backgroundColor,direction:style.direction},before:{width:before.width,height:before.height,left:before.left,top:before.top,border:before.border,borderRadius:before.borderRadius,background:before.backgroundColor,transition:before.transition,boxSizing:before.boxSizing},after:{opacity:after.opacity,background:after.backgroundColor,transition:after.transition},hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===node||node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
});
let firstUi = true;
for (const [engine, browserType] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]) {
  let browser;
  try {
    const firefoxDir = `/private/tmp/react-md3e-qa-firefox-calendar-day`;
    if(engine==='firefox'){await fs.mkdir(firefoxDir,{recursive:true});}
    browser=await browserType.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:firefoxDir}}:{})});
    results[engine]={version:browser.version(),runtime:null};
    const context=await browser.newContext({viewport:{width:1280,height:1000},locale:'en-US',timezoneId:'UTC',colorScheme:'light',reducedMotion:'no-preference',recordVideo:{dir:path.join(root,'video'),size:{width:1280,height:1000}}});
    const page=await context.newPage();
    const consoleEvents=[]; page.on('console',(msg)=>{if(msg.type()==='error'||msg.type()==='warning'){consoleEvents.push({type:msg.type(),text:msg.text()});}}); page.on('pageerror',(err)=>consoleEvents.push({type:'pageerror',text:err.message}));
    if(firstUi){results.firstUiCheckAt=new Date().toISOString();await save('execution-start.json',results);firstUi=false;}
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-calendar--playground&viewMode=story');
    await page.waitForTimeout(1200);
    results[engine].runtime=await page.evaluate(()=>({Temporal:typeof Temporal,IntlTemporal:typeof Temporal!=='undefined'?(()=>{try{return new Intl.DateTimeFormat('en-US',{dateStyle:'full'}).format(Temporal.PlainDate.from('2024-02-29'));}catch(e){return String(e);}})():null}));
    await page.screenshot({path:path.join(root,`${engine}-storybook.png`),fullPage:true,animations:'allow'});
    check(`${engine} Storybook day rendered`,await page.locator('[data-date]').count()>0,{runtime:results[engine].runtime});
    await page.goto(harness);
    await page.locator('[data-harness-version="calendar-day-v1"]').waitFor();
    if(await page.locator('[data-runtime-unavailable]').count()){check(`${engine} native Temporal prerequisite`,false,{limit:'Native Temporal unavailable; component contract requires consumer polyfill'});results[engine].console=consoleEvents;await context.close();await browser.close();continue;}
    await page.locator('#ordinary').waitFor();await page.evaluate(()=>document.fonts.ready);
    results[engine].states={};
    for (const id of ['ordinary','today','selected','selected-today','outside','disabled','disabled-selected','range-start','range-interior','range-end','range-single','preview','custom-children','controlled','default-type','submit-type','reset-type','large-text']) {
      results[engine].states[id]=await getDay(page.locator(`#${id}`));
    }
    results[engine].ref=await page.evaluate(()=>({refActual:window.__qaRef===document.querySelector('#ordinary'),version:document.querySelector('[data-harness-version]').getAttribute('data-harness-version')}));
    check(`${engine} nominal target geometry`,Object.entries(results[engine].states).filter(([id])=>id!=='large-text').every(([,d])=>Math.abs(d.rect.width-48)<=0.5&&Math.abs(d.rect.height-48)<=0.5));
    await page.screenshot({path:path.join(root,`${engine}-light-states.png`),fullPage:true,animations:'allow'});
    await page.evaluate(()=>window.__qaEvents=[]);
    await page.locator('#ordinary').click();
    await page.locator('#ordinary').focus();await page.keyboard.press('Enter');await page.keyboard.press('Space');
    const disabledR=await page.locator('#disabled').boundingBox(); await page.mouse.click(disabledR.x+disabledR.width/2,disabledR.y+disabledR.height/2);
    results[engine].nativeEvents=await page.evaluate(()=>window.__qaEvents);
    check(`${engine} native click+Enter+Space count`,results[engine].nativeEvents.filter(x=>x.kind==='click'&&x.id==='ordinary').length===3&&results[engine].nativeEvents.every(x=>x.id!=='disabled'),{events:results[engine].nativeEvents});
    await page.locator('#ordinary').focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
    await page.screenshot({path:path.join(root,`${engine}-focus.png`),clip:{x:0,y:0,width:420,height:350},animations:'allow'});
    results[engine].focus=await getDay(page.locator('#ordinary'));
    await page.evaluate(()=>window.__qaEvents=[]);
    for(const id of ['default-type','submit-type','reset-type','native-submit','native-reset']){await page.locator(`#${id}`).click();}
    results[engine].forms=await page.evaluate(()=>window.__qaEvents);
    check(`${engine} explicit form native types`,results[engine].forms.some(x=>x.kind==='submit'&&x.submitter==='submit-type')&&results[engine].forms.filter(x=>x.kind==='reset').length===2,{events:results[engine].forms,types:{default:results[engine].states['default-type'].type,submit:results[engine].states['submit-type'].type,reset:results[engine].states['reset-type'].type}});
    await page.locator('#controlled').click();results[engine].controlledAfterClick=await getDay(page.locator('#controlled'));
    check(`${engine} flag controlled`,results[engine].controlledAfterClick.attrs['data-selected']==='false');
    await page.locator('#toggle').scrollIntoViewIfNeeded();
    for(const reduced of [false,true]){
      await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
      if((await page.locator('#controlled').getAttribute('data-selected'))==='true'){await page.locator('#toggle').click();await page.waitForTimeout(600);}
      const name=`${engine}-${reduced?'reduced':'normal'}`;
      const record=await recordMotion(page,{day:'#controlled',cell:'#controlled-cell',ordinary:'#ordinary',ordinaryCell:'#ordinary-cell'});
      await page.evaluate(()=>{window.__qaPaint=[];window.__qaPaintRun=true;const frame=()=>{const e=document.getElementById('controlled'),s=getComputedStyle(e),b=getComputedStyle(e,'::before');window.__qaPaint.push({t:performance.now(),selected:e.dataset.selected,color:s.color,fill:b.backgroundColor,border:b.borderColor});if(window.__qaPaintRun){requestAnimationFrame(frame);}};frame();});
      await page.locator('#toggle').click();
      const shots=[];for(let i=0;i<4;i++){const file=`${name}-pose-${i}.png`;await page.screenshot({path:path.join(root,file),clip:{x:0,y:0,width:420,height:350},animations:'allow'});shots.push(file);}
      await page.waitForTimeout(600);
      await page.evaluate(()=>window.__qaPaintRun=false);
      await save(`${name}-paint.json`,await page.evaluate(()=>window.__qaPaint));
      const recording=await record.stop(adapter,`${name}-motion`);
      const spatial=analyzeSpatialConstraints(recording,[
        {id:'CD-M1-day-cell',kind:'containment',target:'day',boundary:'cell'},
        {id:'CD-M1-x',kind:'relative',target:'day',other:'cell',metric:'x',min:0,max:0},
        {id:'CD-M1-y',kind:'relative',target:'day',other:'cell',metric:'y',min:0,max:0},
        {id:'CD-M1-width',kind:'range',target:'day',metric:'width',min:48,max:48},
        {id:'CD-M1-height',kind:'range',target:'day',metric:'height',min:48,max:48}
      ],{tolerancePx:0.5,minSamples:2,maxFrameGapMs:100});
      results[engine][reduced?'reducedMotion':'normalMotion']={...spatial,frames:recording.frames.length,shots};
      check(`${name} local spatial contract`,spatial.samplingAdequate&&spatial.violations.length===0,{frames:recording.frames.length,maxFrameGapMs:spatial.maxFrameGapMs,truncated:recording.truncated});
    }
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.locator('#slot-calendar').scrollIntoViewIfNeeded();
    await page.evaluate(()=>window.__qaEvents=[]);
    await page.locator('#slot-calendar [data-date="2024-02-15"]').click();
    const invalid=page.locator('#slot-calendar [data-date="2024-02-16"]');
    results[engine].slotDisabled=await getDay(invalid);
    const invalidBox=await invalid.boundingBox();await page.mouse.click(invalidBox.x+24,invalidBox.y+24);
    results[engine].vetoEvents=await page.evaluate(()=>window.__qaEvents);
    check(`${engine} slot veto and validation`,results[engine].vetoEvents.every(x=>x.kind!=='calendar-change')&&results[engine].slotDisabled.disabled,{events:results[engine].vetoEvents});
    const day14=page.locator('#slot-calendar [data-date="2024-02-14"]');await day14.focus();await page.keyboard.press('ArrowRight');results[engine].slotFocus=await page.evaluate(()=>({date:document.activeElement.dataset.date,tabStops:[...document.querySelectorAll('#slot-calendar [data-date]')].filter(x=>x.tabIndex===0).length}));await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');results[engine].slotNavigationEvents=await page.evaluate(()=>window.__qaEvents);
    results[engine].todayInSlot=await getDay(page.locator('#slot-calendar [data-date="2024-02-29"]'));
    await page.locator('#readonly-calendar [data-date="2024-02-20"]').click();results[engine].readonlyEvents=await page.evaluate(()=>window.__qaEvents.filter(x=>x.kind==='readonly-change'));
    await page.locator('#slot-range [data-date="2024-02-22"]').hover();
    await page.screenshot({path:path.join(root,`${engine}-range-preview.png`),fullPage:true,animations:'allow'});
    results[engine].range=await page.locator('#slot-range [data-date="2024-02-15"]').evaluate(node=>({day:node.outerHTML,cell:node.parentElement.outerHTML,cellStyle:{before:getComputedStyle(node.parentElement,'::before').cssText,bg:getComputedStyle(node.parentElement,'::before').backgroundColor,height:getComputedStyle(node.parentElement,'::before').height},row:node.closest('tr').outerHTML}));
    const axe=await new AxeBuilder({page}).analyze();results[engine].axe=axe.violations.map(x=>({id:x.id,impact:x.impact,description:x.description,nodes:x.nodes.map(n=>({html:n.html,failureSummary:n.failureSummary}))}));check(`${engine} axe`,axe.violations.length===0,{violations:results[engine].axe.map(x=>x.id)});
    await page.locator('#open-dialog').click();await page.locator('#open-popover').click();await page.locator('#overlay-day').click();results[engine].overlay={day:await getDay(page.locator('#overlay-day')),events:await page.evaluate(()=>window.__qaEvents.filter(x=>x.id==='overlay-day'))};await page.screenshot({path:path.join(root,`${engine}-nested-overlay.png`),animations:'allow'});await page.keyboard.press('Escape');await page.keyboard.press('Escape');
    await page.goto(`${harness}?scheme=dark&dir=rtl`);await page.locator('#ordinary').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(600);await page.screenshot({path:path.join(root,`${engine}-dark-rtl.png`),fullPage:true,animations:'allow'});results[engine].darkRTL={today:await getDay(page.locator('#today')),selected:await getDay(page.locator('#selected')),localizedName:await page.locator('#slot-calendar [data-date="2024-02-29"]').getAttribute('aria-label')};
    await page.setViewportSize({width:320,height:640});await page.waitForTimeout(150);results[engine].narrow={day:await getDay(page.locator('#slot-calendar [data-date="2024-02-14"]')),overflow:await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}))};await page.locator('#slot-calendar').screenshot({path:path.join(root,`${engine}-narrow-rtl.png`),animations:'allow'});
    await page.setViewportSize({width:1280,height:1000});await page.goto(harness);await page.locator('#ordinary').waitFor();await page.emulateMedia({forcedColors:'active'});await page.locator('#ordinary').focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');await page.screenshot({path:path.join(root,`${engine}-forced-colors.png`),clip:{x:0,y:0,width:440,height:350},animations:'allow'});results[engine].forcedColors={ordinary:await getDay(page.locator('#ordinary')),selected:await getDay(page.locator('#selected')),today:await getDay(page.locator('#today'))};
    results[engine].console=consoleEvents;
    await context.close();
    const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:engine!=='firefox',locale:'en-US',timezoneId:'UTC'});const touchPage=await touch.newPage();await touchPage.goto(harness);await touchPage.locator('#ordinary').waitFor();await touchPage.locator('#ordinary').tap();results[engine].touch=await touchPage.evaluate(()=>window.__qaEvents);check(`${engine} emulated touch`,results[engine].touch.filter(x=>x.kind==='click'&&x.id==='ordinary').length===1);await touch.close();
    await browser.close();
  } catch(error) {results.errors.push({engine,error:String(error),stack:error.stack});console.log(`${engine} ERROR ${error.stack}`);if(browser){await browser.close();}}
  await save('raw-results-v1.json',results);
}
results.finishedAt=new Date().toISOString();await save('raw-results-v1.json',results);
console.log(`Saved ${path.join(root,'raw-results-v1.json')}`);
