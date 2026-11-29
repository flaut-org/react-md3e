import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness-v2.html';
const rows:any[]=[];
const focus=(page:any)=>page.evaluate(()=>({id:document.activeElement?.id,tag:document.activeElement?.tagName,name:document.activeElement?.getAttribute('aria-label')}));
for(const[engine,launcher]of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-popover',{recursive:true});
 const browser=await launcher.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover'}}:{});
 const context=await browser.newContext({viewport:{width:1000,height:800}});
 for(const keyboard of [false,true]){
  const page=await context.newPage(); await page.goto(`${base}?mode=dialog`,{waitUntil:'networkidle'});
  await page.locator('#outer-opener').focus();
  if(keyboard){await page.keyboard.press('Enter');}else{await page.locator('#outer-opener').click();}
  await page.waitForTimeout(550); await page.locator('#options-trigger').click(); await page.waitForTimeout(450);
  await page.keyboard.press('Escape'); await page.waitForTimeout(450); const mid=await focus(page);
  await page.keyboard.press('Escape'); await page.waitForTimeout(450);
  const at450=await page.getByRole('dialog',{name:'Parent dialog',exact:true}).evaluate((el:HTMLElement)=>({rect:el.getBoundingClientRect().toJSON(),animations:el.getAnimations({subtree:true}).filter(a=>a.playState==='running').map(a=>({time:a.currentTime,timing:a.effect?.getComputedTiming()})),opacity:getComputedStyle(el).opacity,ending:el.hasAttribute('data-ending-style')})).catch(()=>({unmounted:true}));
  await page.waitForTimeout(250); const at700={visible:await page.getByRole('dialog',{name:'Parent dialog',exact:true}).isVisible(),focus:await focus(page),events:await page.evaluate(()=>(window as any).qa.events)};
  rows.push({engine,name:'dialog-settlement-control',keyboard,mid,at450,at700}); await page.close();
 }
 if(engine==='webkit'){
  for(const mode of ['public-grow','bare-native-grow']){
   const page=await context.newPage(); const errors:any[]=[];page.on('pageerror',e=>errors.push({message:e.message,at:Date.now()}));
   await page.goto(base,{waitUntil:'networkidle'});await page.locator('#options-trigger').click();await page.waitForTimeout(450);
   if(mode==='bare-native-grow'){
    await page.keyboard.press('Escape');await page.waitForTimeout(450);
    await page.evaluate(()=>{const native=document.createElement('div');native.id='native-grow';native.style.cssText='position:fixed;left:176px;top:295px;width:320px;max-height:497px;overflow:auto;background:#ece6f0;padding:16px;box-sizing:border-box';const b=document.createElement('button');b.type='button';b.textContent='Native grow';b.onclick=()=>{const old=native.querySelector('[data-long]');if(old){old.remove();}else{const content=document.createElement('div');content.dataset.long='';for(let i=0;i<18;i++){const p=document.createElement('p');p.textContent=`Long localized preference ${i+1}: transportation and accessibility requirements without truncated instructions.`;content.append(p);}native.append(content);}};native.append(b);document.body.append(native);});
   }
   const measures=[];
   for(let i=0;i<6;i++){
    await page.getByRole('button',{name:mode==='public-grow'?'Grow content':'Native grow',exact:true}).click();await page.waitForTimeout(200);
    measures.push(await page.locator(mode==='public-grow'?'[data-testid="popup"]':'#native-grow').evaluate((el:HTMLElement)=>({rect:el.getBoundingClientRect().toJSON(),scrollHeight:el.scrollHeight,clientHeight:el.clientHeight,focus:document.activeElement?.textContent,children:el.querySelectorAll('p').length})));
   }
   rows.push({engine,name:mode,errors,measures});await page.screenshot({path:`${dir}/images/webkit-${mode}-repeat.png`});await page.close();
  }
 }
 await context.close();await browser.close();
}
await writeFile(`${dir}/raw/final-discrimination.json`,JSON.stringify(rows,null,2));
console.log(rows.map(r=>({engine:r.engine,name:r.name,keyboard:r.keyboard,visibleAt700:r.at700?.visible,focusAt700:r.at700?.focus,errors:r.errors?.length})));
