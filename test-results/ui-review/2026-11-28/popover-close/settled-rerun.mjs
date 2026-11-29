import {chromium,firefox,webkit} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/popover-close',url='http://127.0.0.1:6206/'+dir+'/harness-v2.html';
const results=[];
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 const env=engine==='firefox'?{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover-close'}:process.env;
 if(engine==='firefox')await mkdir(env.CFFIXED_USER_HOME,{recursive:true});
 const browser=await type.launch({env});const page=await browser.newPage({viewport:{width:1280,height:900},locale:'en-US',timezoneId:'UTC'});page.setDefaultTimeout(7000);
 const load=async(q='')=>{await page.goto(url+'?'+q);await page.locator('[data-harness-version="popover-close-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);};
 const open=async()=>{await page.locator('#opener').click();await page.locator('#main-popup').waitFor();await page.waitForTimeout(600);await page.evaluate(()=>{window.qaEvents=[]});};
 const state=()=>page.evaluate(()=>({focus:document.activeElement?.id,events:window.qaEvents,visible:!!document.querySelector('#main-popup')&&getComputedStyle(document.querySelector('#main-popup')).visibility!=='hidden',html:document.querySelector('#main-popup')?.outerHTML?.slice(0,250)}));
 const add=(name,pass,data)=>{results.push({engine,version:browser.version(),name,pass,data,at:new Date().toISOString()});console.log(JSON.stringify({engine,name,pass}));};
 const run=async(name,fn)=>{try{await fn();}catch(e){add(name,false,{error:String(e),stack:e.stack});}await writeFile(`${dir}/settled-results.json`,JSON.stringify(results,null,2));};
 for(const mode of ['basic','controlled','cancel-click'])for(const action of (mode==='basic'?['pointer','Enter','Space']:['pointer']))await run(mode+'-'+action,async()=>{
  await load('mode='+mode);await open();if(action==='pointer')await page.locator('#main-close').click();else{await page.locator('#main-close').focus();await page.keyboard.press(action);}
  await page.waitForTimeout(1200);const data=await state();
  add(mode+'-'+action,mode==='cancel-click'?data.visible:!data.visible&&data.focus==='opener',data);
  if(mode==='cancel-click')await page.screenshot({path:`${dir}/${engine}-prevented-click-after-settle.png`});
 });
 await run('repeat-finalfocus',async()=>{
  await load('final=1');const rounds=[];for(let i=0;i<3;i++){await open();await page.locator('#main-close').click();await page.waitForTimeout(1200);rounds.push(await state());}
  add('repeat-finalfocus',rounds.every(s=>!s.visible&&s.focus==='after'),{rounds});
 });
 await run('nested-owner',async()=>{
  await load('mode=nested');await open();await page.locator('#inner-trigger').click();await page.locator('#inner-popup').waitFor();await page.waitForTimeout(600);await page.evaluate(()=>{window.qaEvents=[]});await page.locator('#inner-close').click();await page.waitForTimeout(1200);
  const a=await state();a.innerVisible=await page.locator('#inner-popup').isVisible();await page.locator('#note').fill('Outer usable');await page.locator('#main-close').click();await page.waitForTimeout(1200);const b=await state();
  add('nested-owner',a.visible&&!a.innerVisible&&a.focus==='inner-trigger'&&!b.visible,{afterInner:a,afterOuter:b});
 });
 await run('dialog',async()=>{
  await load('mode=dialog');await page.locator('#dialog-trigger').click();await page.locator('#opener').waitFor();await open();await page.locator('#main-close').click();await page.waitForTimeout(1200);const s=await state();s.host=await page.getByRole('alertdialog',{name:'Dialog host'}).isVisible();
  add('dialog',!s.visible&&s.focus==='opener'&&s.host,s);
 });
 await run('modal',async()=>{
  await load('modal=1');await open();await page.locator('#panel-last').focus();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');const tabFocus=await page.evaluate(()=>({id:document.activeElement?.id,inPopup:!!document.activeElement?.closest('#main-popup')}));await page.locator('#main-close').focus();await page.keyboard.press('Enter');await page.waitForTimeout(1200);const s=await state();
  add('modal',tabFocus.inPopup&&!s.visible&&s.focus==='opener',{tabFocus,...s});
 });
 await browser.close();
}
