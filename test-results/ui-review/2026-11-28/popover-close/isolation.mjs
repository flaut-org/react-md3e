import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile,mkdir} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/popover-close',base='http://127.0.0.1:6206/'+dir+'/isolation-v2.html';
const results=[];
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 const env=engine==='firefox'?{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover-close'}:process.env;if(engine==='firefox')await mkdir(env.CFFIXED_USER_HOME,{recursive:true});
 const browser=await type.launch({env});const context=await browser.newContext({viewport:{width:1280,height:900},locale:'en-US',timezoneId:'UTC'});const page=await context.newPage();
 const load=async(query)=>{await page.goto(base+'?'+query);await page.locator('[data-harness-version="popover-close-isolation-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.locator('#opener').click();await page.locator('#popup').waitFor();await page.waitForTimeout(650);await page.evaluate(()=>{window.qaEvents=[]});};
 await load('mode=hidden');
 const hidden=await page.evaluate(()=>['hidden-close','hidden-button','hidden-bare'].map(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect();return{id,hidden:e.hidden,display:getComputedStyle(e).display,rendered:e.getClientRects().length>0,rect:r.toJSON(),hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};}));
 await page.locator('#hidden-close').click();await page.locator('#hidden-close').focus();
 const hiddenAction=await page.evaluate(()=>({events:window.qaEvents,focus:document.activeElement?.id}));await page.screenshot({path:`${dir}/${engine}-isolated-hidden.png`});
 results.push({engine,version:browser.version(),scenario:'isolated-native-hidden',hidden,hiddenAction,confirmed:hidden[0].rendered&&hiddenAction.events.some(e=>e.stage==='onClose')&&!hidden[2].rendered});
 await load('mode=cancel-click');await page.screenshot({path:`${dir}/${engine}-isolated-cancel-before.png`});await page.locator('#close').click();await page.waitForTimeout(1200);
 const cancellation=await page.evaluate(()=>({events:window.qaEvents,popupExists:!!document.querySelector('#popup'),focus:document.activeElement?.id}));await page.screenshot({path:`${dir}/${engine}-isolated-cancel-after.png`});
 results.push({engine,version:browser.version(),scenario:'isolated-consumer-preventDefault',cancellation,confirmed:!cancellation.popupExists&&cancellation.events.some(e=>e.stage==='afterPreventDefault'&&e.prevented)});
 await page.setViewportSize({width:320,height:568});
 for(const font of [100,200]){
  await load('mode=layout&long=1&font='+font+'&dir=rtl&scheme=dark&brand=forest');
  await page.locator('#close').scrollIntoViewIfNeeded();
  const layout=await page.evaluate(()=>{
   const popup=document.getElementById('popup'),p=popup.getBoundingClientRect();
   return {font:document.documentElement.style.fontSize||getComputedStyle(document.documentElement).fontSize,viewport:innerWidth,pageScroll:document.documentElement.scrollWidth,popup:p.toJSON(),popupScroll:{left:popup.scrollLeft,width:popup.scrollWidth,client:popup.clientWidth},buttons:['close','paired-button'].map(id=>{const e=document.getElementById(id),label=e.querySelector('span:not([aria-hidden])'),r=e.getBoundingClientRect();const range=document.createRange();range.selectNodeContents(label);return{id,box:r.toJSON(),label:range.getBoundingClientRect().toJSON(),scrollWidth:e.scrollWidth,clientWidth:e.clientWidth,overflow:getComputedStyle(e).overflow,hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};})};
  });
  await page.screenshot({path:`${dir}/${engine}-isolated-label-${font}.png`});
  const edgeChecks=[];
  for(const scroll of [0,10000,-10000]){
   await page.locator('#popup').evaluate((e,amount)=>{e.scrollLeft=amount;},scroll);
   edgeChecks.push(await page.evaluate(()=>{const p=document.getElementById('popup'),e=document.querySelector('#close span:not([aria-hidden])');const r=e.getBoundingClientRect(),b=p.getBoundingClientRect();return{scroll:p.scrollLeft,left:r.left,right:r.right,popupLeft:b.left,popupRight:b.right};}));
  }
  results.push({engine,version:browser.version(),scenario:'isolated-resize-text',font,layout,edgeChecks});
 }
 await browser.close();await writeFile(`${dir}/isolated-results.json`,JSON.stringify(results,null,2));
 console.log(engine+' isolated controls completed');
}
