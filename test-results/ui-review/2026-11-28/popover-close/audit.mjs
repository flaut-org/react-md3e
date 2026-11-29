import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/popover-close';
const root='http://127.0.0.1:6206/'+dir+'/harness-v2.html';
const results=[]; const consoles=[];
const save=async()=>writeFile(`${dir}/browser-results.json`,JSON.stringify({results,consoles},null,2));
function record(browser,scenario,pass,details){results.push({browser,scenario,pass,details,at:new Date().toISOString()});console.log(JSON.stringify({browser,scenario,pass}));}
const engines={chromium,firefox,webkit};
for(const [engine,type] of Object.entries(engines)){
 let browser;
 try{
  const env=engine==='firefox'?{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover-close'}:process.env;
  if(engine==='firefox')await mkdir(env.CFFIXED_USER_HOME,{recursive:true});
  browser=await type.launch({env});
  const version=browser.version();
  const context=await browser.newContext({viewport:{width:1280,height:900},locale:'en-US',timezoneId:'UTC',deviceScaleFactor:1});
  const page=await context.newPage();page.setDefaultTimeout(7000);
  let current='';page.on('console',m=>{if(['error','warning'].includes(m.type()))consoles.push({engine,current,type:m.type(),text:m.text()});});page.on('pageerror',e=>consoles.push({engine,current,type:'pageerror',text:String(e)}));
  const load=async(query='')=>{await page.goto(root+'?'+query);await page.locator('[data-harness-version="popover-close-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);};
  const open=async()=>{await page.locator('#opener').click();await page.locator('#main-popup').waitFor();await page.waitForTimeout(380);await page.evaluate(()=>{window.qaEvents=[]});};
  const events=()=>page.evaluate(()=>window.qaEvents||[]);
  const shown=()=>page.locator('#main-popup').isVisible();
  const active=()=>page.evaluate(()=>document.activeElement?.id);
  const mouseClick=async(selector)=>{const b=await page.locator(selector).boundingBox();if(!b)throw Error('missing hit box '+selector);await page.mouse.click(b.x+b.width/2,b.y+b.height/2);};
  const run=async(name,fn)=>{current=name;try{await fn();}catch(error){record(engine,name,false,{error:String(error),stack:error.stack});}await save();};
  record(engine,'environment',true,{version,os:process.platform,arch:process.arch});
  for(const action of ['pointer','Enter','Space'])await run('activation-'+action,async()=>{
   await load();await open();
   const before=await page.locator('#main-close').evaluate(e=>({tag:e.tagName,type:e.type,role:e.getAttribute('role'),nested:e.querySelectorAll('button').length,id:e.id,title:e.title,custom:e.dataset.custom,desc:e.getAttribute('aria-describedby'),ref:window.qaCloseRef===e,connected:e.dataset.refConnected,rect:e.getBoundingClientRect().toJSON(),hit:e.contains(document.elementFromPoint(e.getBoundingClientRect().x+e.getBoundingClientRect().width/2,e.getBoundingClientRect().y+e.getBoundingClientRect().height/2))}));
   if(action==='pointer')await page.locator('#main-close').click();else{await page.locator('#main-close').focus();await page.keyboard.press(action);}
   await page.waitForTimeout(300);const ev=await events();const focus=await active();const visible=await shown();
   record(engine,current,!visible&&focus==='opener'&&ev.map(e=>e.stage).join(',')==='consumerClick,onClose,onOpenChange'&&ev[1]?.reason==='closeButtonClick'&&ev[2]?.next===false&&before.ref&&before.tag==='BUTTON'&&before.type==='button'&&before.nested===0&&before.hit,{before,events:ev,focus,visible});
  });
  await run('fresh-keyboard-entry-and-exit',async()=>{
   await load();await page.locator('#before').focus();await page.keyboard.press('Tab');const firstTab=await active();
   const focusTrace=[{step:'firstTab',focus:firstTab}];
   if(firstTab!=='opener'){await page.locator('#before').focus();await page.keyboard.press('Alt+Tab');focusTrace.push({step:'optionTab',focus:await active()});}
   if(await active()!=='opener')await page.locator('#opener').focus();
   await page.keyboard.press('Enter');await page.locator('#main-popup').waitFor();await page.waitForTimeout(300);focusTrace.push({step:'afterOpen',focus:await active()});
   await page.locator('#note').focus();await page.keyboard.press('Tab');focusTrace.push({step:'tabFromNote',focus:await active()});
   if(await active()!=='main-close'){await page.locator('#note').focus();await page.keyboard.press('Alt+Tab');focusTrace.push({step:'optionFromNote',focus:await active()});}
   await page.screenshot({path:`${dir}/${engine}-keyboard-focus.png`});
   const reached=await active()==='main-close';await page.keyboard.press('Shift+Tab');focusTrace.push({step:'shiftTabFromClose',focus:await active()});
   await page.locator('#panel-last').focus();await page.keyboard.press('Tab');await page.waitForTimeout(150);focusTrace.push({step:'exit',focus:await active(),popup:await shown()});
   // Native preference control: same keyboard path immediately before a bare native button.
   await page.locator('#external-form input').focus();await page.keyboard.press('Tab');const bareTab=await active();
   await page.locator('#external-form input').focus();await page.keyboard.press('Alt+Tab');const bareOptionTab=await active();
   record(engine,current,reached&&focusTrace.find(x=>x.step==='afterOpen')?.focus==='note',{firstTab,bareTab,bareOptionTab,focusTrace,platformException:firstTab!=='opener'&&bareTab!=='native-focus-control'});
  });
  for(const mode of ['cancel-click','cancel-close','cancel-change','prevent-close','prevent-change','retain','controlled'])await run(mode,async()=>{
   await load('mode='+mode);await open();await page.locator('#main-close').click();await page.waitForTimeout(250);const ev=await events();const visible=await shown();
   if(visible)await page.locator('#note').fill('Still usable');
   const expected=mode==='cancel-click'?['consumerClick']:mode==='cancel-close'||mode==='prevent-close'?['consumerClick','onClose']:['consumerClick','onClose','onOpenChange'];
   record(engine,current,visible===(mode!=='controlled')&&ev.map(e=>e.stage).join(',')===expected.join(','),{events:ev,visible,focus:await active()});
  });
  for(const mode of ['disabled','loading'])await run(mode,async()=>{
   await load('mode='+mode);await open();await page.locator('#note').focus();const prior=await active();await mouseClick('#main-close');await page.waitForTimeout(120);
   await page.locator('#main-close').focus();const focused=await active();await page.keyboard.press('Enter');
   const attrs=await page.locator('#main-close').evaluate(e=>({disabled:e.disabled,busy:e.getAttribute('aria-busy'),name:e.textContent,rect:e.getBoundingClientRect().toJSON()}));
   record(engine,current,(await events()).length===0&&await shown()&&attrs.disabled&&focused!=='main-close',{prior,focused,attrs,events:await events()});
   await page.screenshot({path:`${dir}/${engine}-${mode}.png`});
  });
  await run('repeat-and-final-focus',async()=>{
   await load('final=1');const rounds=[];
   for(let i=0;i<3;i++){await open();await page.locator('#main-close').click();await page.waitForTimeout(220);rounds.push({visible:await shown(),focus:await active(),events:await events()});}
   record(engine,current,rounds.every(r=>!r.visible&&r.focus==='after'&&r.events.filter(e=>e.stage==='consumerClick').length===1),{rounds});
  });
  await run('native-form-fieldset-hidden',async()=>{
   await load('mode=native');await open();const samples=[];
   for(const id of ['form-default','form-submit','bare-submit','form-reset','bare-reset','fieldset-close','fieldset-bare','legend-close','legend-bare','external-submit']){
    await page.locator('#form-input').fill('Edited');await page.evaluate(()=>{window.qaEvents=[]});
    await page.locator('#'+id).scrollIntoViewIfNeeded();await mouseClick('#'+id);await page.waitForTimeout(90);
    samples.push({id,input:await page.locator('#form-input').inputValue(),events:await events(),visible:await shown(),disabled:await page.locator('#'+id).evaluate(e=>e.matches(':disabled'))});
   }
   const hidden=[];
   for(const id of ['hidden-close','hidden-bare']){
    hidden.push(await page.locator('#'+id).evaluate(e=>({id:e.id,hidden:e.hidden,display:getComputedStyle(e).display,rect:e.getBoundingClientRect().toJSON(),rendered:e.getClientRects().length>0,ariaHidden:e.getAttribute('aria-hidden')})));
   }
   await page.evaluate(()=>{window.qaEvents=[]});
   const hiddenVisible=await page.locator('#hidden-close').isVisible();
   if(hiddenVisible){await page.locator('#hidden-close').scrollIntoViewIfNeeded();await page.locator('#hidden-close').click();await page.locator('#hidden-close').focus();}
   const hiddenEvents=await events();const hiddenFocus=await active();
   await page.screenshot({path:`${dir}/${engine}-native-hidden.png`,fullPage:true});
   const get=id=>samples.find(x=>x.id===id);
   const formsPass=!get('form-default').events.some(e=>e.stage==='submit')&&get('form-submit').events.some(e=>e.stage==='submit'&&e.data.some(([k,v])=>k==='action'&&v==='close'))&&get('bare-submit').events.some(e=>e.stage==='submit')&&get('form-reset').input==='Default'&&get('bare-reset').input==='Default'&&get('fieldset-close').events.length===0&&get('fieldset-bare').events.length===0&&get('legend-close').events.some(e=>e.stage==='onClose')&&get('legend-bare').events.some(e=>e.stage==='legendBare')&&get('external-submit').events.some(e=>e.stage==='externalSubmit');
   record(engine,current,formsPass&&!hiddenVisible,{formsPass,samples,hidden,hiddenVisible,hiddenEvents,hiddenFocus});
  });
  await run('nested-owner',async()=>{
   await load('mode=nested');await open();await page.locator('#inner-trigger').click();await page.locator('#inner-popup').waitFor();await page.waitForTimeout(320);await page.evaluate(()=>{window.qaEvents=[]});
   await page.locator('#inner-close').click();await page.waitForTimeout(220);const intermediate={inner:await page.locator('#inner-popup').isVisible(),outer:await shown(),focus:await active(),events:await events()};
   await page.locator('#note').fill('Outer still usable');await page.locator('#main-close').click();await page.waitForTimeout(220);
   record(engine,current,!intermediate.inner&&intermediate.outer&&intermediate.focus==='inner-trigger'&&intermediate.events.map(e=>e.stage).join(',')==='innerConsumer,innerClose'&&!await shown(),{intermediate,finalEvents:await events(),finalFocus:await active()});
  });
  await run('dialog-composition',async()=>{
   await load('mode=dialog');await page.locator('#dialog-trigger').click();await page.locator('#opener').waitFor();await open();await page.locator('#main-close').click();await page.waitForTimeout(250);
   const host=await page.getByRole('alertdialog',{name:'Dialog host'}).isVisible();const focus=await active();
   record(engine,current,!await shown()&&host&&focus==='opener',{host,focus,events:await events()});
  });
  await run('modal-close-and-tab-containment',async()=>{
   await load('modal=1');await open();await page.locator('#panel-last').focus();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');const after=await active();
   await page.locator('#main-close').focus();await page.keyboard.press('Enter');await page.waitForTimeout(250);
   record(engine,current,after!=='after'&&!await shown()&&await active()==='opener',{after,finalFocus:await active(),events:await events()});
  });
  await run('appearance-pairs',async()=>{
   const pairs=[];
   for(const variant of ['filled','tonal','outlined','text','elevated']){
    await load('mode=layout&variant='+variant+'&icons=1');await open();
    pairs.push(await page.evaluate(()=>{const a=document.querySelector('#main-close'),b=document.querySelector('#paired-button');return{variant:a.dataset.variant,close:a.getBoundingClientRect().toJSON(),button:b.getBoundingClientRect().toJSON(),closeText:a.textContent,buttonText:b.textContent,role:a.getAttribute('role'),name:a.getAttribute('aria-label')};}));
   }
   for(const size of ['extraSmall','small','medium','large','extraLarge']){
    await load('mode=layout&size='+size);await open();
    pairs.push(await page.evaluate(()=>{const a=document.querySelector('#main-close'),b=document.querySelector('#paired-button');return{size:a.dataset.size,close:a.getBoundingClientRect().toJSON(),button:b.getBoundingClientRect().toJSON()};}));
   }
   record(engine,current,pairs.every(p=>Math.abs(p.close.width-p.button.width)<=1&&Math.abs(p.close.height-p.button.height)<=1)&&pairs.find(p=>p.size==='small')?.close.height===40,{pairs});
  });
  await run('compact-rtl-enlarged-resize',async()=>{
   await page.setViewportSize({width:320,height:568});await load('mode=layout&scheme=dark&brand=forest&dir=rtl&font=200&long=1&full=1&constrain=1');await open();
   const measure=()=>page.evaluate(()=>{const e=document.querySelector('#main-close'),p=document.querySelector('#main-popup'),r=e.getBoundingClientRect(),label=e.querySelector('span:not([aria-hidden])');return{innerWidth,clientWidth:document.documentElement.clientWidth,pageScrollWidth:document.documentElement.scrollWidth,popup:p.getBoundingClientRect().toJSON(),close:r.toJSON(),scrollWidth:e.scrollWidth,clientWidthButton:e.clientWidth,scrollHeight:e.scrollHeight,clientHeight:e.clientHeight,hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),dir:getComputedStyle(e).direction,text:e.textContent,font:getComputedStyle(e).fontSize};});
   await page.locator('#main-close').scrollIntoViewIfNeeded();const compact=await measure();await page.screenshot({path:`${dir}/${engine}-compact-rtl-200.png`});
   await page.setViewportSize({width:568,height:320});await page.waitForTimeout(350);await page.locator('#main-close').scrollIntoViewIfNeeded();const short=await measure();await page.screenshot({path:`${dir}/${engine}-short-rtl-200.png`});
   await page.locator('#main-close').click();const ev=await events();
   record(engine,current,compact.hit&&short.hit&&compact.pageScrollWidth<=compact.innerWidth+1&&short.pageScrollWidth<=short.innerWidth+1&&compact.scrollWidth<=compact.clientWidthButton+1&&short.scrollWidth<=short.clientWidthButton+1&&ev.some(e=>e.stage==='consumerClick'),{compact,short,events:ev});
   await page.setViewportSize({width:1280,height:900});
  });
  await run('themes-accessibility-forced-colors',async()=>{
   const scans=[];
   for(const scheme of ['light','dark']){
    await load('scheme='+scheme+'&brand=expressive&icons=1');await open();await page.locator('#main-close').focus();
    const styles=await page.locator('#main-close').evaluate(e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor,font:getComputedStyle(e).fontFamily,name:e.textContent,busy:e.getAttribute('aria-busy'),focusVisible:e.matches(':focus-visible'),pseudoOutline:getComputedStyle(e,'::after').outline}));
    const scan=await new AxeBuilder({page}).include('#main-popup').analyze();
    scans.push({scheme,styles,violations:scan.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,failureSummary:n.failureSummary}))}))});
    await page.screenshot({path:`${dir}/${engine}-${scheme}-expressive-focus.png`});
   }
   await page.emulateMedia({forcedColors:'active'});await load();await open();await page.locator('#main-close').focus();
   const forced=await page.evaluate(()=>({matches:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','auto'),close:{color:getComputedStyle(document.querySelector('#main-close')).color,bg:getComputedStyle(document.querySelector('#main-close')).backgroundColor,outline:getComputedStyle(document.querySelector('#main-close')).outline},native:{color:getComputedStyle(document.querySelector('#native-focus-control')).color,bg:getComputedStyle(document.querySelector('#native-focus-control')).backgroundColor}}));
   await page.screenshot({path:`${dir}/${engine}-forced-colors.png`});await page.emulateMedia({forcedColors:'none'});
   record(engine,current,scans.every(s=>s.violations.length===0),{scans,forced});
  });
  await context.close();
 }catch(error){record(engine,'engine-run',false,{error:String(error),stack:error.stack});}
 if(browser)await browser.close();await save();
}
