import { chromium,firefox,webkit,expect } from '@playwright/test';
import { mkdir,writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const out=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v2.html';
const result={startedAt:new Date().toISOString(),ids:[],console:[],selection:[],boundaries:[],nested:null,artifacts:[],errors:[]};
const adapter={outputDir:`${out}/motion`,outputPath:n=>`${out}/motion/${n}`,attach:async()=>{}};
async function load(page,query){await page.goto(`${base}?${query}`,{waitUntil:'networkidle'});await expect(page.locator('[data-harness-version="tab-panel-v2"]')).toBeVisible();}
const semantics=page=>page.evaluate(()=>({tabs:[...document.querySelectorAll('[role="tab"]')].map(x=>({id:x.id,selected:x.getAttribute('aria-selected'),controls:x.getAttribute('aria-controls'),targetExists:x.getAttribute('aria-controls')?!!document.getElementById(x.getAttribute('aria-controls')):null})),panels:[...document.querySelectorAll('[role="tabpanel"]')].filter(x=>x.getClientRects().length).map(x=>({id:x.id,labelledby:x.getAttribute('aria-labelledby'),labelExists:x.getAttribute('aria-labelledby')?!!document.getElementById(x.getAttribute('aria-labelledby')):null}))}));
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
 let browser;
 try{
  browser=await type.launch(name==='firefox'?{headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab-panel'}}:{headless:true});
  const context=await browser.newContext({viewport:{width:1000,height:900}}),page=await context.newPage();
  const logs=[];
  page.on('pageerror',e=>logs.push({kind:'pageerror',message:e.message}));page.on('console',m=>{if(['error','warning'].includes(m.type()))logs.push({kind:m.type(),message:m.text()});});
  for(const owner of ['public','base'])for(const ids of ['omit','tab','panel','both','panel-undefined']){
   await load(page,`mode=${owner==='public'?'static':'base'}&ids=${ids}`);
   const initial=await semantics(page);
   await page.getByRole('tab').nth(1).click();
   await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected','true');
   await page.waitForTimeout(100);
   const switched=await semantics(page);
   const valid=s=>s.tabs.filter(t=>t.selected==='true').every(t=>t.targetExists&&s.panels.some(p=>p.id===t.controls&&p.labelledby===t.id&&p.labelExists));
   result.ids.push({browser:name,owner,ids,initial,switched,pass:valid(initial)&&valid(switched)});
  }
  await load(page,'mode=basic');await page.getByRole('tab',{name:'Details',exact:true}).click();await page.keyboard.press('Tab');await page.getByRole('textbox',{name:'Details input',exact:true}).fill('ordinary clean');
  result.console.push({browser:name,logs});
  await load(page,'mode=static');
  await page.getByRole('textbox',{name:'Before sentinel',exact:true}).click();await page.keyboard.press('Tab');await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');await page.keyboard.press('Tab');await page.waitForTimeout(550);
  await page.screenshot({path:`${out}/artifacts/${name}-static-focus-settled.png`});
  // Native CSS margin control uses an ordinary div with identical leading paragraph and font.
  const margin=await page.evaluate(()=>{
   const panel=document.querySelector('[data-testid="panel-b"]'),list=document.querySelector('#public-list');
   const probe=document.createElement('section');probe.style.cssText='font-size:16px;line-height:1.6;width:400px';
   const row=document.createElement('div');row.style.height='48px';const bare=document.createElement('div');const p=document.createElement('p');p.textContent='Details static reading content.';bare.append(p);probe.append(row,bare);document.querySelector('#parent').append(probe);
   const observed={panelGap:panel.getBoundingClientRect().y-list.getBoundingClientRect().bottom,childMargin:getComputedStyle(panel.firstElementChild).marginTop,bareGap:bare.getBoundingClientRect().y-row.getBoundingClientRect().bottom,bareChildMargin:getComputedStyle(p).marginTop};probe.remove();return observed;
  });
  const boundary=[];
  for(const mode of ['clipped','hidden']){
   await load(page,`mode=${mode}`);
   await page.setViewportSize({width:360,height:700});
   const parent=page.locator('#parent');
   if(mode==='clipped'){
    await parent.hover();await page.mouse.wheel(0,2000);await page.waitForTimeout(100);
    await page.getByRole('button',{name:'Read details',exact:true}).click();
   }else{await page.getByRole('textbox',{name:'Overview input',exact:true}).fill('hidden parent usable');}
   const geometry=await page.evaluate(()=>{
    const parent=document.querySelector('#parent'),p=document.querySelector('[data-testid="panel-a"]'),input=p.querySelector('input'),b=input.getBoundingClientRect(),hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);
    return {mode:window.qa.mode,parent:parent.getBoundingClientRect().toJSON(),panel:p.getBoundingClientRect().toJSON(),scrollTop:parent.scrollTop,scrollHeight:parent.scrollHeight,clientHeight:parent.clientHeight,overflow:getComputedStyle(parent).overflow,transform:getComputedStyle(parent).transform,inputHit:hit===input,events:window.qa.events};
   });boundary.push(geometry);
  }
  result.boundaries.push({browser:name,margin,boundary});
  if(name==='chromium'){
   await page.setViewportSize({width:1000,height:900});
   for(const reduced of ['no-preference','reduce']){
    await page.emulateMedia({reducedMotion:reduced});await load(page,'mode=static');await page.waitForTimeout(550);
    const initialGap=await page.evaluate(()=>{const p=document.querySelector('[data-testid="panel-a"]').getBoundingClientRect(),l=document.querySelector('#public-list').getBoundingClientRect();return p.y-l.bottom;});
    const rec=await recordMotion(page,{root:'#public-tabs',list:'#public-list',panel:'#public-tabs [role="tabpanel"]:not([hidden]):not([inert])'});
    await page.getByRole('tab',{name:'Details',exact:true}).click();await page.getByRole('tab',{name:'Overview',exact:true}).click();await page.waitForTimeout(550);
    const recording=await rec.stop(adapter,`selection-corrected-${reduced}`);
    const spatial=analyzeSpatialConstraints(recording,[{id:'TP-07-relative-x',kind:'relative',target:'panel',other:'root',metric:'x',min:0,max:0},{id:'TP-07-relative-width',kind:'relative',target:'panel',other:'root',metric:'width',min:0,max:0},{id:'TP-07-preserved-native-margin-gap',kind:'gap',target:'list',other:'panel',axis:'y',min:initialGap,max:initialGap}],{tolerancePx:.5,minSamples:2,maxFrameGapMs:100});
    result.selection.push({reduced,initialRestingGap:initialGap,spatial});
   }
   await load(page,'mode=dialog');await page.locator('#open-dialog').click();await page.getByRole('button',{name:'Panel help',exact:true}).click();
   await page.getByRole('textbox',{name:'Nested help input',exact:true}).fill('nested editable');
   const nestedVisible=await page.getByRole('dialog',{name:'Nested panel help',exact:true}).isVisible();
   await page.keyboard.press('Escape');
   const outerVisible=await page.getByRole('dialog',{name:'Panel integration',exact:true}).isVisible();
   await page.getByRole('textbox',{name:'Dialog panel input',exact:true}).fill('outer usable');
   await page.screenshot({path:`${out}/artifacts/nested-overlay-return.png`});
   await page.keyboard.press('Escape');
   result.nested={nestedVisible,outerVisible,allClosed:await page.getByRole('dialog').count()===0};
  }
  await context.close();
 }catch(error){result.errors.push({browser:name,error:String(error),stack:error.stack});}
 finally{if(browser)await browser.close();await writeFile(`${out}/controls-v2-results.json`,JSON.stringify(result,null,2));}
}
result.finishedAt=new Date().toISOString();await writeFile(`${out}/controls-v2-results.json`,JSON.stringify(result,null,2));
console.log(JSON.stringify({ids:result.ids.map(x=>({browser:x.browser,owner:x.owner,ids:x.ids,pass:x.pass})),console:result.console,selection:result.selection,nested:result.nested,errors:result.errors},null,2));
