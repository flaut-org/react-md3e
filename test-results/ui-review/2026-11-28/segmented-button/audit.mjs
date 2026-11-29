import { chromium,firefox,webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints,expectSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=fileURLToPath(new URL('./',import.meta.url));
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/segmented-button/harness.html';
const report={startedAt:new Date().toISOString(),firstUiCheckAt:null,versions:{},checks:[],errors:[],console:[],images:[],motion:[]};
const save=async()=>writeFile(dir+'raw-audit.json',JSON.stringify(report,null,2));
const add=(engine,name,actual,expected)=>{const pass=JSON.stringify(actual)===JSON.stringify(expected);report.checks.push({engine,name,pass,actual,expected});if(!pass){console.log('MISMATCH',engine,name,JSON.stringify({actual,expected}));}};
const snap=async(page,path,fullPage=false)=>{await page.screenshot({path:dir+path,fullPage,animations:'allow'});report.images.push(path);};
const state=async(page,id)=>page.locator('#'+id+' [data-md3-button-segment]').evaluateAll(nodes=>nodes.map(n=>({text:n.textContent,value:n.querySelector('input')?.value,checked:n.getAttribute('aria-checked'),tabIndex:n.tabIndex,disabled:n.matches(':disabled'),readOnly:n.getAttribute('aria-readonly')})));
const checked=async(page,id)=>page.locator('#'+id+' [aria-checked="true"]').evaluateAll(ns=>ns.map(n=>n.textContent.trim()));
const click=async(page,id,label)=>page.locator('#'+id).getByRole(/multiple/.test(id)?'checkbox':'radio',{name:label,exact:true}).click();
async function ready(page,query=''){
 await page.goto(base+'?'+query,{waitUntil:'networkidle'});
 await page.locator('[data-harness-version="segmented-button-v1"]').waitFor();
 await page.evaluate(()=>document.fonts.ready);
}
const active=page=>page.evaluate(()=>document.activeElement.id||document.activeElement.textContent?.trim());
const datum=page=>page.locator('#form-main').evaluate(f=>[...new FormData(f)]);
const consoleFor=(page,engine)=>{page.on('pageerror',e=>report.errors.push({engine,message:String(e)}));page.on('console',m=>{if(['error','warning'].includes(m.type()))report.console.push({engine,type:m.type(),text:m.text()});});};

for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 console.log('START',engine);
 const ff='/private/tmp/react-md3e-qa-firefox-segmented-button';await mkdir(ff,{recursive:true});
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ff}}:{})});
 report.versions[engine]=browser.version();
 const context=await browser.newContext({viewport:{width:1000,height:850},locale:'en-US',timezoneId:'UTC',deviceScaleFactor:1});
 const page=await context.newPage();consoleFor(page,engine);
 if(!report.firstUiCheckAt){
  report.firstUiCheckAt=new Date().toISOString();await save();
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-segmentedbutton--playground&viewMode=story',{waitUntil:'networkidle'});
  await page.getByRole('radiogroup',{name:'Calendar view'}).waitFor();
  add(engine,'built Storybook default roles',await page.getByRole('radio',{checked:true}).textContent(),'Week');
  await snap(page,'storybook-playground.png');
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-segmentedbutton--multiple&viewMode=story',{waitUntil:'networkidle'});
  add(engine,'built Storybook multiple',await page.getByRole('checkbox',{checked:true}).count(),2);
 }
 await ready(page);add(engine,'root ref and div props',await page.evaluate(()=>[window.__rootRef,document.querySelector('#ref-props').title,document.querySelector('#ref-props').dataset.probe]),['DIV','Native title','forwarded']);
 await click(page,'single','Day');add(engine,'single select',await checked(page,'single'),['Day']);
 await click(page,'single','Day');add(engine,'single no empty',await checked(page,'single'),['Day']);
 await page.locator('#multiple').getByRole('checkbox',{name:'Week',exact:true}).click();
 await page.locator('#multiple').getByRole('checkbox',{name:'Day',exact:true}).click();
 add(engine,'multi independent toggles',await checked(page,'multiple'),['Week']);
 await page.locator('#multiple').getByRole('checkbox',{name:'Week',exact:true}).click();add(engine,'multi permits none',await checked(page,'multiple'),[]);
 await click(page,'allow-empty','Day');add(engine,'allowEmpty deselect',await checked(page,'allow-empty'),[]);
 add(engine,'initial empty permitted',await checked(page,'no-default'),[]);await click(page,'no-default','Month');
 for(const id of ['frozen','veto','prevent','read-only']){await click(page,id,'Week');add(engine,id+' prevents state mutation',await checked(page,id),['Day']);}
 await click(page,'controlled','Week');add(engine,'controlled accepting update',await checked(page,'controlled'),['Week']);
 await page.locator('#disabled').getByRole('radio',{name:'Week'}).evaluate(n=>n.click());add(engine,'disabled no change',await checked(page,'disabled'),['Day']);
 add(engine,'readOnly callbacks suppressed',await page.evaluate(()=>window.__audit.filter(e=>e.id==='read-only').length),0);
 add(engine,'single callback once for one changed choice',await page.evaluate(()=>window.__audit.filter(e=>e.id==='single').length),1);
 add(engine,'aria roles',await page.locator('#multiple').getAttribute('role'),'group');
 add(engine,'no aria-pressed',await page.locator('[data-md3-button-segment][aria-pressed]').count(),0);
 report.checks.push({engine,name:'hidden native div comparison',actual:await page.evaluate(()=>['hidden','bare-hidden'].map(id=>{const n=document.getElementById(id);return {id,hidden:n.hidden,rect:n.getBoundingClientRect().toJSON(),display:getComputedStyle(n).display,buttonRects:n.querySelector('button').getClientRects().length};}))});
 await page.locator('#reorder').click();add(engine,'reorder preserves identity',await checked(page,'dynamic'),['week']);
 await page.locator('#remove').click();add(engine,'remove selected safe',await checked(page,'dynamic'),[]);
 await page.locator('#clear').click();add(engine,'empty dynamic no controls',await page.locator('#dynamic button').count(),0);await page.locator('#clear').click();
 report.checks.push({engine,name:'all disabled states',actual:await state(page,'all-disabled')});
 const axe=await new AxeBuilder({page}).include('main').analyze();report.checks.push({engine,name:'axe main',actual:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});
 if(engine==='chromium')await snap(page,'main-state.png',true);
 // Fresh keyboard-first and pointer-first entry, then actual Tab exit.
 for(const pointerFirst of [false,true]){
  await ready(page,'case=keyboard');
  if(pointerFirst){await page.locator('#keyboard').getByRole('radio',{name:'Week'}).click();}
  await page.locator('#before').click();await page.keyboard.press('Tab');
  const entry=await active(page);report.checks.push({engine,name:`${pointerFirst?'pointer':'keyboard'}-first Tab entry`,actual:entry,expected:'Day',pass:entry==='Day'});
  // On WebKit ordinary Tab preferences may bypass native buttons; retain actual and run Option+Tab control.
  if(entry==='after'&&engine==='webkit'){
   await page.locator('#before').click();await page.keyboard.press('Alt+Tab');report.checks.push({engine,name:'WebKit Option+Tab entry control',actual:await active(page)});
  }
  const route=[];
  for(const key of ['ArrowRight','End','Home','ArrowLeft']){await page.keyboard.press(key);route.push([key,await active(page),await checked(page,'keyboard')]);}
  report.checks.push({engine,name:'arrow/Home/End route '+pointerFirst,actual:route});
  await page.keyboard.press('Space');report.checks.push({engine,name:'Space committed',actual:await checked(page,'keyboard')});
  await page.keyboard.press('Tab');report.checks.push({engine,name:'Tab exit '+pointerFirst,actual:await active(page),tabs:await state(page,'keyboard')});
  await page.keyboard.press('Shift+Tab');report.checks.push({engine,name:'reverse entry '+pointerFirst,actual:await active(page)});
  await page.keyboard.press('Shift+Tab');report.checks.push({engine,name:'reverse exit '+pointerFirst,actual:await active(page)});
 }
 await ready(page,'case=keyboard&disabledFirst=1');await page.locator('#before').click();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
 report.checks.push({engine,name:'first disabled entry',actual:await active(page)});await page.keyboard.press('ArrowLeft');report.checks.push({engine,name:'disabled skip wrap',actual:await active(page)});
 await page.keyboard.press('Enter');report.checks.push({engine,name:'Enter committed',actual:await checked(page,'keyboard')});
 await ready(page,'case=keyboard&rtl=1');await page.locator('#keyboard').getByRole('radio',{name:'Day'}).click();await page.keyboard.press('ArrowLeft');add(engine,'RTL left advances logical option',await active(page),'Week');
 // Form ownership, fields, reset. Each cancellation uses fresh page and trusted native reset button.
 for(const cancel of ['', 'react','native']){
  await ready(page,'case=forms&cancel='+cancel);
  const initial=await datum(page);
  await click(page,'form-single','Week');await page.locator('input[name="native"][value="week"]').check();await click(page,'external','Month');await page.locator('#form-multi').getByRole('checkbox',{name:'Week',exact:true}).click();
  const beforeReset=await datum(page);const countBefore=await page.evaluate(()=>window.__audit.filter(e=>e.kind==='change').length);
  await page.locator('#reset').click();await page.waitForTimeout(80);
  const after=await datum(page),events=await page.evaluate(()=>window.__audit);
  add(engine,'reset form '+(cancel||'normal'),after,cancel?beforeReset:initial);
  add(engine,'reset never invokes onChange '+cancel,events.filter(e=>e.kind==='change').length,countBefore);
  report.checks.push({engine,name:'reset '+(cancel||'normal')+' outcomes',initial,beforeReset,after,events,single:await state(page,'form-single'),native:await page.locator('[name="native"]').evaluateAll(ns=>ns.map(n=>({value:n.value,checked:n.checked,defaultChecked:n.defaultChecked}))),external:await checked(page,'external')});
  if(!cancel){
   add(engine,'segment activation does not submit',events.filter(e=>e.kind==='submit').length,0);
   const fieldBefore=await checked(page,'fieldset');await page.locator('#fieldset [data-md3-button-segment]').nth(1).evaluate(n=>n.click());add(engine,'fieldset disabled activation',await checked(page,'fieldset'),fieldBefore);
   await click(page,'legend','Week');add(engine,'first legend native exception',await checked(page,'legend'),['Week']);
   if(engine==='chromium')await snap(page,'forms-reset.png',true);
  }
 }
 // Resize, constrained/localized/large text and RTL geometry.
 await ready(page,'case=stress');await page.setViewportSize({width:320,height:850});await page.waitForTimeout(80);
 const stress=await page.locator('[data-md3-segmented-button]').evaluateAll(ns=>ns.map(n=>({id:n.id,rect:n.getBoundingClientRect().toJSON(),scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,buttons:[...n.querySelectorAll('button')].map(b=>({text:b.textContent,rect:b.getBoundingClientRect().toJSON(),font:getComputedStyle(b).fontSize,visual:b.querySelector('[data-md3-segment-container]').getBoundingClientRect().toJSON(),label:b.querySelector('[data-md3-segment-content]').lastElementChild.getBoundingClientRect().toJSON()}))})));
 report.checks.push({engine,name:'stress narrow measured',actual:stress});
 for(const id of ['full','five','two','rtl','large','long','scroll','clip']){
  await page.locator('#'+id+' button').last().click();
  report.checks.push({engine,name:'stress last action '+id,actual:await checked(page,id)});
 }
 if(engine==='chromium')await snap(page,'stress-320.png',true);
 await page.setViewportSize({width:900,height:700});await page.waitForTimeout(80);await page.locator('#full button').first().click();
 report.checks.push({engine,name:'resized full group',actual:await page.locator('#full').evaluate(n=>({width:n.getBoundingClientRect().width,parentWidth:n.parentElement.clientWidth,buttons:[...n.querySelectorAll('button')].map(b=>b.getBoundingClientRect().width)}))});
 if(engine==='chromium')await snap(page,'stress-900.png',true);
 for(const query of ['dark=1','theme=forest']){await ready(page,query);await page.locator('#single button').first().focus();if(engine==='chromium')await snap(page,query.startsWith('dark')?'theme-dark.png':'theme-forest.png',true);report.checks.push({engine,name:'theme '+query,actual:await page.locator('#single').evaluate(n=>{const b=n.querySelector('[aria-checked="true"]');const c=b.querySelector('[data-md3-segment-container]');return{color:getComputedStyle(b).color,fill:getComputedStyle(c).backgroundColor,border:getComputedStyle(c).borderTopColor,surface:getComputedStyle(n.closest('[data-md3-theme]')).backgroundColor};})});}
 await page.emulateMedia({forcedColors:'active'});await ready(page,'case=motion');
 report.checks.push({engine,name:'forced colors/native support',actual:await page.evaluate(()=>({media:matchMedia('(forced-colors: active)').matches,support:CSS.supports('forced-color-adjust','none'),auto:getComputedStyle(document.querySelector('#forced-auto')).color,none:getComputedStyle(document.querySelector('#forced-none')).color,segment:getComputedStyle(document.querySelector('#motion button')).color,outline:getComputedStyle(document.querySelector('#motion [data-md3-segment-container]')).borderTopColor}))});
 if(engine==='chromium')await snap(page,'forced-colors.png');await page.emulateMedia({forcedColors:'none'});
 await ready(page,'case=overlay');await page.locator('#open-dialog').click();await page.locator('#dialog-group').waitFor();await click(page,'dialog-group','Day');await page.locator('#open-popover').click();await page.locator('#popover-group').waitFor();await click(page,'popover-group','Month');
 await page.setViewportSize({width:420,height:650});await page.waitForTimeout(500);if(engine==='chromium')await snap(page,'nested-overlay.png');
 report.checks.push({engine,name:'nested independent state',actual:[await checked(page,'dialog-group'),await checked(page,'popover-group')]});
 await page.keyboard.press('Escape');await page.waitForTimeout(400);report.checks.push({engine,name:'nested Escape focus restoration',actual:await active(page)});await page.locator('#close-dialog').click();await page.waitForTimeout(500);report.checks.push({engine,name:'Dialog close focus restoration',actual:await active(page)});
 await context.close();
 // Native real-clock recordings, screenshot-free during action.
 for(const motion of engine==='chromium'?['expressive','standard','reduced']:['expressive','reduced']){
  const videoDir=dir+'videos/'+engine+'-'+motion;await mkdir(videoDir,{recursive:true});
  const mc=await browser.newContext({viewport:{width:650,height:360},reducedMotion:motion==='reduced'?'reduce':'no-preference',recordVideo:{dir:videoDir,size:{width:650,height:360}}});
  const mp=await mc.newPage();consoleFor(mp,engine);await ready(mp,'case=motion&motion='+(motion==='standard'?'standard':'expressive'));
  const targets={root:'#motion',button:'#motion button:nth-of-type(2)',surface:'#motion button:nth-of-type(2) [data-md3-segment-container]',content:'#motion button:nth-of-type(2) [data-md3-segment-content]',label:'#motion button:nth-of-type(2) [data-md3-segment-content]>span:last-child',check:'#motion button:nth-of-type(2) [data-md3-segment-check]',sentinel:'#sentinel'};
  const origin=await mp.evaluate(selectors=>Object.fromEntries(Object.entries(selectors).map(([key,selector])=>{const r=document.querySelector(selector).getBoundingClientRect();return[key,{x:r.x,y:r.y,width:r.width,height:r.height}];})),targets);
  const rec=await recordMotion(mp,targets,360);const actionStart=await mp.evaluate(()=>performance.now());
  await mp.locator('#motion').getByRole('radio',{name:'Week'}).click();await mp.waitForTimeout(500);await mp.locator('#motion').getByRole('radio',{name:'Day'}).click();await mp.waitForTimeout(65);await mp.locator('#motion').getByRole('radio',{name:'Week'}).click();await mp.waitForTimeout(850);
  const adapter={outputDir:dir,outputPath:n=>dir+n,attach:async()=>{}};
  const recording=await rec.stop(adapter,`motion-${engine}-${motion}`);
  const rules=[];for(const id of ['root','button','sentinel'])for(const metric of ['x','y','width','height'])rules.push({id:id+'-'+metric,kind:'range',target:id,metric,min:origin[id][metric],max:origin[id][metric]});
  for(const id of ['content','label','check'])rules.push({id:id+'-inside',kind:'containment',target:id,boundary:'surface'});
  const options={tolerancePx:0.5,minSamples:2,maxFrameGapMs:100};const analysis=analyzeSpatialConstraints(recording,rules,options);let assertion='PASS';try{expectSpatialConstraints(recording,rules,options);}catch(e){assertion=String(e);}
  const poses={};for(const id of ['content','check'])poses[id]=[...new Set(recording.frames.map(f=>f.elements[id]).filter(Boolean).map(n=>JSON.stringify({x:Math.round(n.x*100)/100,width:Math.round(n.width*100)/100,opacity:Math.round(n.opacity*100)/100})))];
  report.motion.push({engine,motion,actionStart,rules,options,analysis,assertion,frameCount:recording.frames.length,poses,animations:Math.max(...recording.frames.map(f=>f.elements.root?.animations||0)),final:await checked(mp,'motion'),file:`motion-${engine}-${motion}.json`});
  await mp.close();await mc.close();
 }
 // Production server-authored component, styles and hydration.
 const nc=await browser.newContext({viewport:{width:900,height:850}});const np=await nc.newPage();consoleFor(np,engine);await np.goto('http://127.0.0.1:3100/segmented-buttons',{waitUntil:'networkidle'});await np.getByTestId('server-segments').getByRole('radio',{name:'Day',exact:true}).click();add(engine,'Next server-authored hydration interaction',await np.getByTestId('server-segments').getByRole('radio',{checked:true}).textContent(),'Day');if(engine==='chromium')await snap(np,'production-next.png',true);await nc.close();
 if(engine==='chromium'){
 const touch=await browser.newContext({viewport:{width:320,height:640},isMobile:true,hasTouch:true});const tp=await touch.newPage();consoleFor(tp,engine);await ready(tp,'case=stress');add(engine,'touch actual CSS viewport',await tp.evaluate(()=>[innerWidth,document.documentElement.clientWidth]),[320,320]);await tp.locator('#full').getByRole('radio',{name:'Month'}).tap();add(engine,'emulated touch selection',await checked(tp,'full'),['Month']);await snap(tp,'touch-320.png',true);await touch.close();
 }
 await browser.close();await save();console.log('DONE',engine);
}
report.finishedAt=new Date().toISOString();await save();console.log(JSON.stringify({versions:report.versions,firstUiCheckAt:report.firstUiCheckAt,checks:report.checks.length,mismatches:report.checks.filter(c=>c.pass===false),errors:report.errors,console:report.console,motion:report.motion.map(m=>({engine:m.engine,motion:m.motion,samplingAdequate:m.analysis.samplingAdequate,violations:m.analysis.violations.length,poses:Object.fromEntries(Object.entries(m.poses).map(([k,v])=>[k,v.length]))}))},null,2));
