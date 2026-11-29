import {chromium,firefox,webkit} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints,expectSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button-segment/harness.html';
await fs.mkdir(path.join(dir,'images'),{recursive:true});
await fs.mkdir(path.join(dir,'raw'),{recursive:true});
const write=async(name,value)=>fs.writeFile(path.join(dir,name),JSON.stringify(value,null,2));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const results={startedAt:new Date().toISOString(),browsers:[],checks:[],console:[],failures:[],images:[]};
function check(id,pass,data){const entry={id,pass,data};results.checks.push(entry);if(!pass){results.failures.push(entry);}console.log(id,pass?'PASS':'FAIL',JSON.stringify(data).slice(0,700));}
const ss=async(page,selector,name)=>{const file=`images/${name}.png`;await page.locator(selector).screenshot({path:path.join(dir,file),animations:'allow'});results.images.push(file);};
const focus=page=>page.evaluate(()=>({id:document.activeElement?.id,tag:document.activeElement?.tagName,tabStops:[...document.querySelectorAll('#basic button')].map(b=>({id:b.id,tabIndex:b.tabIndex}))}));
const state=(page,id)=>page.locator(`#${id} [data-md3-button-segment]`).evaluateAll(bs=>bs.map(b=>({id:b.id,checked:b.getAttribute('aria-checked'),role:b.getAttribute('role'),type:b.type,disabled:b.disabled,effectiveDisabled:b.matches(':disabled'),tabIndex:b.tabIndex,hidden:b.hidden,display:getComputedStyle(b).display,rect:b.getBoundingClientRect().toJSON()})));
async function load(page){await page.goto(base,{waitUntil:'networkidle'});await page.locator('[data-harness-version="button-segment-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);}
async function geometry(page,id){return page.locator(`#${id}`).evaluate(group=>({group:group.getBoundingClientRect().toJSON(),segments:[...group.querySelectorAll('button')].map(b=>{const visual=b.querySelector('[data-md3-segment-container]');const content=b.querySelector('[data-md3-segment-content]');const label=content.lastElementChild;return {id:b.id,rect:b.getBoundingClientRect().toJSON(),visual:visual.getBoundingClientRect().toJSON(),content:content.getBoundingClientRect().toJSON(),label:label.getBoundingClientRect().toJSON(),labelText:label.textContent,labelScrollWidth:label.scrollWidth,labelClientWidth:label.clientWidth,fontSize:getComputedStyle(b).fontSize,color:getComputedStyle(b).color,bg:getComputedStyle(visual).backgroundColor,borderColor:getComputedStyle(visual).borderTopColor,borderWidth:getComputedStyle(visual).borderTopWidth,radii:[getComputedStyle(b).borderTopLeftRadius,getComputedStyle(b).borderTopRightRadius],check:b.querySelector('[data-md3-segment-check]')&&{opacity:getComputedStyle(b.querySelector('[data-md3-segment-check]')).opacity,rect:b.querySelector('[data-md3-segment-check]').getBoundingClientRect().toJSON()},icon:b.querySelector('[data-md3-segment-icon]')&&{opacity:getComputedStyle(b.querySelector('[data-md3-segment-icon]')).opacity,rect:b.querySelector('[data-md3-segment-icon]').getBoundingClientRect().toJSON()}};})}));}

for(const [engine,type] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 let browser;
 try{
  const env={...process.env};
  if(engine==='firefox'){env.CFFIXED_USER_HOME='/private/tmp/react-md3e-qa-firefox-button-segment';await fs.mkdir(env.CFFIXED_USER_HOME,{recursive:true});}
  browser=await type.launch({headless:true,env});results.browsers.push({engine,version:browser.version()});
  const context=await browser.newContext({viewport:{width:1200,height:950},colorScheme:'light',reducedMotion:'no-preference'});
  const page=await context.newPage();
  page.on('console',message=>{if(message.type()==='error'||message.type()==='warning'){results.console.push({engine,type:message.type(),text:message.text(),url:page.url()});}});
  page.on('pageerror',error=>results.console.push({engine,type:'pageerror',text:error.message,url:page.url()}));
  if(engine==='chromium'){
    results.firstUiCheckAt=new Date().toISOString();await write('first-ui-check.json',{firstUiCheckAt:results.firstUiCheckAt});
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-segmentedbutton--multiple&viewMode=story&globals=brand:forest;colorScheme:dark;a11y.manual:!true',{waitUntil:'networkidle'});
    const story=page.getByRole('group',{name:'Calendar view',exact:true});await story.waitFor();
    const before=await story.getByRole('checkbox',{checked:true}).count();await story.getByRole('checkbox',{name:'Month',exact:true}).press('Enter');
    check('storybook-multiple',before===2&&(await story.getByRole('checkbox',{checked:true}).count())===3,{before,after:await story.getByRole('checkbox',{checked:true}).count()});
    await ss(page,'#storybook-root','storybook-dark');
  }
  await load(page);
  check(`${engine}-fixture-version`,await page.locator('[data-harness-version]').getAttribute('data-harness-version')==='button-segment-v1',{url:page.url()});
  const g=await geometry(page,'basic');await write(`raw/${engine}-baseline-geometry.json`,g);
  check(`${engine}-baseline-target-and-visual`,g.segments.every(s=>s.rect.height>=48&&Math.abs(s.visual.height-40)<=.5&&s.borderWidth==='1px')&&Math.max(...g.segments.map(s=>s.rect.width))-Math.min(...g.segments.map(s=>s.rect.width))<=.5,g);
  // Pointer-first: no prior keyboard input in this fresh harness page.
  await page.locator('#basic-b').click();await page.keyboard.press('Tab');const pointerExit=await focus(page);
  await page.keyboard.press('Shift+Tab');const pointerReturn=await focus(page);
  check(`${engine}-pointer-first-tab-exit`,pointerExit.id==='after'&&pointerReturn.id==='basic-b',{pointerExit,pointerReturn});
  await load(page);await page.locator('#before').click();await page.keyboard.press('Tab');let keyEntry=await focus(page);
  if(engine==='webkit'&&keyEntry.id!=='basic-a'){
    const ordinary=keyEntry;await page.locator('#before').click();await page.keyboard.press('Alt+Tab');keyEntry=await focus(page);
    await write('raw/webkit-tab-platform-control.json',{ordinary,optionTab:keyEntry,nativeButton:await page.locator('#native-tab').evaluate(b=>({tabIndex:b.tabIndex,type:b.type}))});
  }
  await page.keyboard.press('ArrowRight');const right=await focus(page);const selectionAfterArrow=await state(page,'basic');
  await page.keyboard.press(' ');await sleep(450);const afterSpace=await state(page,'basic');
  await page.keyboard.press('ArrowRight');const wrap=await focus(page);await page.keyboard.press('End');const end=await focus(page);await page.keyboard.press('Home');const home=await focus(page);
  await page.keyboard.press('Shift+Tab');let backwardExit=await focus(page);
  if(engine==='webkit'&&backwardExit.id!=='before'){await page.locator('#basic-a').focus();await page.keyboard.press('Alt+Shift+Tab');backwardExit=await focus(page);}
  check(`${engine}-keyboard-entry-arrows-activation`,keyEntry.id==='basic-a'&&right.id==='basic-b'&&selectionAfterArrow[0].checked==='true'&&afterSpace[1].checked==='true'&&wrap.id==='basic-a'&&end.id==='basic-b'&&home.id==='basic-a'&&backwardExit.id==='before',{keyEntry,right,selectionAfterArrow,afterSpace,wrap,end,home,backwardExit});
  const tabData={keyEntry,right,wrap,end,home,backwardExit};await write(`raw/${engine}-keyboard.json`,tabData);
  await page.locator('#basic-b').press('Enter');await sleep(450);
  const b=await page.locator('#basic-a').boundingBox();
  await page.mouse.click(b.x+b.width/2,b.y+1);const top=await state(page,'basic');await page.locator('#basic-b').click();await page.mouse.click(b.x+b.width/2,b.y+b.height-1);const bottom=await state(page,'basic');
  check(`${engine}-48px-hit-height`,top[0].checked==='true'&&bottom[0].checked==='true',{top,bottom});
  await page.locator('#ref-control').click();const ref=await focus(page);
  check(`${engine}-native-ref`,ref.id==='native-a'&&(await page.locator('#native-a').getAttribute('data-native'))==='forwarded'&&(await page.locator('#native-a').getAttribute('title'))==='Native title',ref);
  const hidden=await page.locator('#native-b').evaluate(b=>{const bare=document.querySelector('#bare-hidden');const r=b.getBoundingClientRect();return {hidden:b.hidden,display:getComputedStyle(b).display,rect:r.toJSON(),bareDisplay:getComputedStyle(bare).display,bareRects:bare.getClientRects().length,hit:r.width>0&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')?.id,tabIndex:b.tabIndex};});
  if(hidden.rect.width>0){await page.locator('#native-b').click();}
  const hiddenAfter=await state(page,'native');await write(`raw/${engine}-hidden.json`,{hidden,hiddenAfter,events:await page.evaluate(()=>window.auditEvents)});
  check(`${engine}-native-hidden`,hidden.display==='none'&&hidden.rect.width===0,{hidden,hiddenAfter});
  // Real native disabled/fieldset control: coordinate clicks and native .click() suppress callbacks.
  await page.evaluate(()=>{window.auditEvents=[];for(const id of ['native-c','bare-disabled','fieldset-choice-b','bare-fieldset']){document.getElementById(id).click();}});
  for(const id of ['native-c','fieldset-choice-b','bare-fieldset']){await page.locator(`#${id}`).scrollIntoViewIfNeeded();const box=await page.locator(`#${id}`).boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);}
  await page.locator('#legend-b').click();await page.locator('#bare-legend').click();
  const disabled={native:await state(page,'native'),fieldset:await state(page,'fieldset-choice'),legend:await state(page,'legend-choice'),events:await page.evaluate(()=>window.auditEvents)};
  await write(`raw/${engine}-disabled-fieldset.json`,disabled);
  check(`${engine}-native-disabled-fieldset`,disabled.native[2].checked==='false'&&disabled.fieldset[0].checked==='true'&&disabled.legend[1].checked==='true'&&!disabled.events.some(e=>['disabledClick','bareDisabledClick','fieldsetBareClick'].includes(e.kind))&&disabled.events.some(e=>e.kind==='legendBareClick'),disabled);
  await page.locator('#veto-b').click();await page.locator('#veto-b').press('Enter');await page.locator('#veto-b').press(' ');
  const veto=await state(page,'veto');check(`${engine}-child-click-veto`,veto[0].checked==='true'&&veto[1].checked==='false',veto);
  await page.locator('#controlled-fixed-b').click();await page.locator('#controlled-updating-b').click();await page.locator('#readonly-b').click();await page.locator('#readonly-b').press('Enter');await page.locator('#multi-b').click();await page.locator('#multi-a').press(' ');
  const ownership={fixed:await state(page,'controlled-fixed'),updating:await state(page,'controlled-updating'),readonly:await state(page,'readonly'),multiple:await state(page,'multi')};await write(`raw/${engine}-ownership.json`,ownership);
  check(`${engine}-selection-ownership`,ownership.fixed[0].checked==='true'&&ownership.updating[1].checked==='true'&&ownership.readonly[0].checked==='true'&&ownership.multiple[0].checked==='false'&&ownership.multiple[1].checked==='true',ownership);
  // Ripple enabled and per-child disableRipple/readOnly, actual held mouse.
  const ripples={};for(const id of ['nr-a','nr-b','readonly-b']){await page.locator(`#${id}`).hover();await page.mouse.down();await sleep(30);ripples[id]=await page.locator(`#${id} [data-md3-ripple-ink]`).count();await page.mouse.up();await sleep(500);}
  check(`${engine}-ripple-controls`,ripples['nr-a']===0&&ripples['nr-b']>0&&ripples['readonly-b']===0,ripples);
  // Actual native form reset/cancel; root owner supplies state while child must remain non-submit.
  await page.evaluate(()=>{window.auditEvents=[];const form=document.getElementById('audit-form');form.addEventListener('reset',e=>{window.auditEvents.push({kind:'resetCapture',trusted:e.isTrusted,defaultPrevented:e.defaultPrevented});},{capture:true});form.addEventListener('reset',e=>{setTimeout(()=>window.auditEvents.push({kind:'resetAfter',trusted:e.isTrusted,defaultPrevented:e.defaultPrevented}),0);});});
  await page.locator('#form-choice-b').click();await page.locator('#external-b').click();await page.locator('#bare-b').check();
  const beforeSubmit=await page.evaluate(()=>({entries:[...new FormData(document.getElementById('audit-form'))],submits:window.auditEvents.filter(e=>e.kind==='submit').length}));
  await page.locator('#cancel-reset').check();await page.locator('#reset').click();await sleep(80);const canceled={selection:await state(page,'form-choice'),external:await state(page,'external'),bare:await page.locator('#bare-b').isChecked(),entries:await page.evaluate(()=>[...new FormData(document.getElementById('audit-form'))])};
  await page.locator('#cancel-reset').uncheck();await page.locator('#reset').click();await sleep(80);const reset={selection:await state(page,'form-choice'),external:await state(page,'external'),bare:await page.locator('#bare-a').isChecked(),entries:await page.evaluate(()=>[...new FormData(document.getElementById('audit-form'))]),events:await page.evaluate(()=>window.auditEvents)};
  await write(`raw/${engine}-forms.json`,{beforeSubmit,canceled,reset});
  check(`${engine}-form-nonsubmit-reset-cancel`,beforeSubmit.submits===0&&canceled.selection[1].checked==='true'&&canceled.external[1].checked==='true'&&canceled.bare&&reset.selection[0].checked==='true'&&reset.external[0].checked==='true'&&reset.bare&&reset.events.filter(e=>e.kind==='change').length===2,{beforeSubmit,canceled,reset});
  await page.locator('#rtl-a').focus();await page.keyboard.press('ArrowLeft');const rtlFocus=await focus(page);await page.keyboard.press('Enter');await sleep(450);const rtlGeometry=await geometry(page,'rtl');check(`${engine}-rtl-navigation`,rtlFocus.id==='rtl-b'&&rtlGeometry.segments[0].radii[1]==='9999px',{rtlFocus,rtlGeometry});
  const long=await geometry(page,'long');const large=await geometry(page,'large');await write(`raw/${engine}-stress.json`,{long,large,parent:await page.locator('#scroll-parent').evaluate(p=>({client:p.clientWidth,scroll:p.scrollWidth,scrollLeft:p.scrollLeft})),hiddenParent:await page.locator('#hidden-parent').evaluate(p=>({rects:p.getClientRects().length})),transformed:await geometry(page,'transformed')});
  check(`${engine}-large-type-row`,new Set(large.segments.map(s=>s.rect.y)).size===1&&large.segments.every(s=>s.rect.height>=48),large);
  await page.locator('#long-b').click();await page.setViewportSize({width:600,height:900});await sleep(450);const resize=await geometry(page,'long');await write(`raw/${engine}-resize.json`,resize);await page.setViewportSize({width:1200,height:950});
  // Focus visible image: use actual keyboard entry to force focus-visible.
  await page.locator('#before').click();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');await ss(page,'#keyboard-pane',`${engine}-focus-target`);
  await ss(page,'#visual-pane',`${engine}-content-native`);await ss(page,'#stress-pane',`${engine}-stress`);await ss(page,'#themes-pane',`${engine}-themes`);
  const colors={light:await geometry(page,'icons'),dark:await geometry(page,'dark'),forest:await geometry(page,'forest')};await write(`raw/${engine}-colors.json`,colors);
  const axe=await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();await write(`raw/${engine}-axe.json`,{violations:axe.violations,incomplete:axe.incomplete});check(`${engine}-axe`,axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
  await page.emulateMedia({forcedColors:'active'});await sleep(300);
  const forced=await page.evaluate(()=>({matches:matchMedia('(forced-colors:active)').matches,supported:CSS.supports('forced-color-adjust','none'),auto:{color:getComputedStyle(document.getElementById('forced-auto')).color,bg:getComputedStyle(document.getElementById('forced-auto')).backgroundColor},none:{color:getComputedStyle(document.getElementById('forced-none')).color,bg:getComputedStyle(document.getElementById('forced-none')).backgroundColor}}));await write(`raw/${engine}-forced-colors.json`,{forced,geometry:await geometry(page,'icons')});await ss(page,'#visual-pane',`${engine}-forced-colors`);await page.emulateMedia({forcedColors:'none'});
  await page.locator('#open-dialog').click();await page.locator('#open-popover').click();await page.locator('#nested-b').click();await sleep(450);const nested=await state(page,'nested');await ss(page,'[role="dialog"][aria-label="Nested choice panel"]',`${engine}-nested`);await page.keyboard.press('Escape');await page.keyboard.press('Escape');await sleep(550);const finalFocus=await focus(page);check(`${engine}-nested-integration`,nested[1].checked==='true'&&finalFocus.id==='open-dialog',{nested,finalFocus});
  // Desktop and reduced motion use independent contexts. Native video is captured with no concurrent screenshot.
  if(engine==='chromium'){
    for(const reduced of ['no-preference','reduce']){
      const videoContext=await browser.newContext({viewport:{width:900,height:700},reducedMotion:reduced,recordVideo:{dir:path.join(dir,'raw','video'),size:{width:900,height:700}}});
      const mp=await videoContext.newPage();await load(mp);await mp.locator('#basic').scrollIntoViewIfNeeded();await sleep(450);
      const targets={group:'#basic',a:'#basic-a',b:'#basic-b',ac:'#basic-a [data-md3-segment-content]',bc:'#basic-b [data-md3-segment-content]',ak:'#basic-a [data-md3-segment-check]',bk:'#basic-b [data-md3-segment-check]'};
      const initial=await geometry(mp,'basic');
      const rules=[...['group','a','b'].flatMap((target,index)=>['x','y','width','height'].map(metric=>({id:`fixed-${target}-${metric}`,kind:'range',target,metric,min:(index===0?initial.group:initial.segments[index-1].rect)[metric],max:(index===0?initial.group:initial.segments[index-1].rect)[metric]}))),{id:'neighbor-gap',kind:'gap',target:'a',other:'b',axis:'x',min:0,max:0},{id:'a-content-contained',kind:'containment',target:'ac',boundary:'a'},{id:'b-content-contained',kind:'containment',target:'bc',boundary:'b'},{id:'a-check-contained',kind:'containment',target:'ak',boundary:'a'},{id:'b-check-contained',kind:'containment',target:'bk',boundary:'b'}];
      const motions=[];
      for(const name of ['select','deselect','interrupt']){
        const rec=await recordMotion(mp,targets);const t=Date.now();
        if(name==='select'){await mp.locator('#basic-b').click();}else if(name==='deselect'){await mp.locator('#basic-a').click();}else{await mp.locator('#basic-b').click();await sleep(70);await mp.locator('#basic-a').click();await sleep(70);await mp.locator('#basic-b').click();}
        await sleep(650);
        const adapter={outputDir:dir,outputPath:name=>path.join(dir,'raw',`${reduced}-${name}`),attach:async()=>{}};
        const recording=await rec.stop(adapter,`${name}-motion`);const spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:reduced==='reduce'?2:12});
        let assertion;try{expectSpatialConstraints(recording,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:reduced==='reduce'?2:12});assertion='PASS';}catch(e){assertion=e.message;}
        const poses=[...new Set(recording.frames.map(f=>f.elements.bc?.x).filter(v=>Number.isFinite(v)).map(v=>Math.round(v*100)/100))];
        motions.push({name,startedClock:t,frames:recording.frames.length,spatial,assertion,poses,normalIntermediate:poses.length>2});
      }
      await write(`raw/${reduced}-motion-analysis.json`,motions);check(`chromium-${reduced}-sampled-spatial`,motions.every(m=>m.spatial.samplingAdequate&&m.spatial.violations.length===0&&(reduced==='reduce'||m.normalIntermediate)),motions);
      await videoContext.close();await write(`raw/${reduced}-video.json`,{path:await mp.video().path()});
    }
  }
  await context.close();
  // Production SSR/RSC server composition on each engine (not bare Node react-server imports).
  const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:800}});const serverPage=await noJs.newPage();const resp=await serverPage.goto('http://127.0.0.1:3100/segmented-buttons');const html=await resp.text();const serverGroup=serverPage.locator('[data-testid="server-segments"]');const ssr=await serverGroup.locator('[data-md3-button-segment]').count();const selected=await serverGroup.locator('[aria-checked="true"]').innerText();await write(`raw/${engine}-ssr.json`,{status:resp.status(),count:ssr,selected,css:[...html.matchAll(/href="([^"]+\.css[^\"]*)"/g)].map(m=>m[1]),rscReferences:html.includes('self.__next_f.push'),geometry:await serverGroup.boundingBox()});if(engine==='chromium'){await fs.writeFile(path.join(dir,'raw','production-response.html'),html);}check(`${engine}-ssr`,ssr===3&&selected==='Week',{ssr,selected,status:resp.status()});await noJs.close();
  const hydrated=await browser.newContext({viewport:{width:1000,height:800}});const hp=await hydrated.newPage();const errors=[];hp.on('pageerror',e=>errors.push(e.message));await hp.goto('http://127.0.0.1:3100/segmented-buttons',{waitUntil:'networkidle'});await hp.locator('[data-testid="server-segments"]').getByRole('radio',{name:'Day',exact:true}).click();check(`${engine}-hydrate-selection`,await hp.locator('[data-testid="server-segments"] [aria-checked="true"]').innerText()==='Day'&&errors.length===0,{errors});if(engine==='chromium'){const flight=await hp.request.get('http://127.0.0.1:3100/segmented-buttons',{headers:{RSC:'1'}});await fs.writeFile(path.join(dir,'raw','production-rsc.txt'),await flight.text());await write('raw/rsc-metadata.json',{status:flight.status(),headers:flight.headers()});}await hydrated.close();
  if(engine!=='firefox'){
    const touch=await browser.newContext({viewport:{width:320,height:780},isMobile:true,hasTouch:true,reducedMotion:'reduce'});const tp=await touch.newPage();await load(tp);const viewport=await tp.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,screenWidth:screen.width}));await tp.locator('#basic-b').tap();const ts=await state(tp,'basic');await ss(tp,'#keyboard-pane',`${engine}-touch-320`);await write(`raw/${engine}-touch.json`,{viewport,state:ts});check(`${engine}-touch-cssviewport`,viewport.innerWidth===320&&viewport.clientWidth===320&&ts[1].checked==='true',{viewport,state:ts});await touch.close();
  }
 } catch(error){results.failures.push({engine,uncaught:error.stack});console.error(engine,error);}
 finally{if(browser){await browser.close();}await write('raw/audit-results.json',results);}
}
results.finishedAt=new Date().toISOString();await write('raw/audit-results.json',results);console.log('COMPLETE',results.browsers,'failures',results.failures.length,'console',results.console.length);
