import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const base = new URL('./',import.meta.url);const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-checkbox-item/followup.html';
const all:any[]=[];const imagePath=name=>new URL(`artifacts/${name}`,base).pathname;
for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-checkbox-item'}}:{});const page=await browser.newPage({viewport:{width:1000,height:900}});page.setDefaultTimeout(6000);const out:any={engine,version:browser.version(),cases:[]};all.push(out);
 const load=async query=>{await page.goto(`${url}?${query}`);await page.locator('[data-harness-version="menu-checkbox-v2"]').waitFor();await page.locator('#opener').click();await page.waitForTimeout(550);};
 try{
  for(const cancel of ['change-false','change-prevent','click-false','click-prevent','none'])for(const close of [false,true]){
   await load(`mode=cancel&cancel=${cancel}&close=${close}`);await page.locator('#candidate').click();await page.waitForTimeout(550);
   out.cases.push({cancel,close,actual:await page.evaluate(()=>({events:window.qaEvents,checked:document.querySelector('#candidate')?.getAttribute('aria-checked'),popupVisible:document.querySelector('#audit-menu')?.getBoundingClientRect().height>0,focus:document.activeElement?.id}))});
  }
  await load('mode=state');const r:any={};await page.locator('#basic').click();r.basic={checked:await page.locator('#basic').getAttribute('aria-checked'),open:await page.locator('#audit-menu').isVisible()};await page.locator('#frozen').click();r.frozen=await page.locator('#frozen').getAttribute('aria-checked');await page.locator('#live').click();r.live=await page.locator('#live').getAttribute('aria-checked');r.ref=await page.evaluate(()=>({same:window.qaRef===document.querySelector('#basic'),tag:window.qaRef?.tagName,events:window.qaEvents}));out.state=r;
  if(engine==='chromium'){
   await page.goto('http://127.0.0.1:3100/menus');const response=await page.request.get('http://127.0.0.1:3100/menus',{headers:{RSC:'1'}});const text=await response.text();out.rsc={status:response.status(),contentType:response.headers()['content-type'],hasClientRefs:/:I\[/.test(text),hasServerLabel:text.includes('Server menu'),hasCheckbox:text.includes('Show details'),length:text.length};await writeFile(imagePath('production-rsc-metadata.json'),JSON.stringify(out.rsc,null,2));
   await page.getByRole('button',{name:'Vibrant menu with gap',exact:true}).click();await page.waitForTimeout(550);const item=page.getByRole('menuitemcheckbox',{name:'Show details',exact:true});out.serverAuthoredCheckbox={before:await item.getAttribute('aria-checked')};await item.click();out.serverAuthoredCheckbox.after=await item.getAttribute('aria-checked');await page.screenshot({path:imagePath('production-server-authored-checkbox.png')});
  }
 }catch(error){out.error=String(error);}finally{await browser.close();await writeFile(new URL('followup-results.json',base),JSON.stringify(all,null,2));console.log(JSON.stringify(out,null,2));}
}
