import { chromium,firefox,webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const result:any={startedAt:new Date().toISOString(),cases:[],console:[]};
for(const [name,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-search-bar'}}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1100,height:1000}});page.on('pageerror',e=>result.console.push({name,error:e.message}));
  for(const id of ['react','native','capture','program','ordinary']){
   await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/reset.html');await page.locator('[data-harness-version="search-bar-reset-v1"]').waitFor();
   for(const selector of [`#${id}-bar input`,`#${id}-bare`,`#${id}-base`,`#${id}-controlled input`]){await page.locator(selector).click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('Edited');}
   await page.evaluate((id)=>{
    (window as any).resetLog=[];
    const form=document.getElementById(id)!;
    if(id==='native'||id==='program'||id==='capture'){
      form.addEventListener('reset',(e)=>{(window as any).resetLog.push({kind:'native listener before prevent',defaultPrevented:e.defaultPrevented});e.preventDefault();(window as any).resetLog.push({kind:'native listener prevented',defaultPrevented:e.defaultPrevented});},{once:true,capture:id==='capture'});
    }
    form.addEventListener('reset',e=>queueMicrotask(()=>(window as any).resetLog.push({kind:'after reset dispatch microtask',defaultPrevented:e.defaultPrevented})),{once:true});
   },id);
   const before=await page.locator(`#${id}-bar input`).inputValue();
   if(id==='program'){await page.evaluate((id)=>(document.getElementById(id)as HTMLFormElement).reset(),id);}else{await page.locator(`#${id}-reset`).click();}
   await page.waitForTimeout(80);
   const states=await page.evaluate((id)=>{const ids=[`${id}-bar input`,`${id}-bare`,`${id}-base`,`${id}-controlled input`];return{states:ids.map(q=>{const n=document.querySelector(`#${q}`)as HTMLInputElement;return{selector:q,value:n.value,defaultValue:n.defaultValue};}),formData:Array.from(new FormData(document.getElementById(id)as HTMLFormElement)),logs:(window as any).resetLog};},id);
   const expected=id==='ordinary'?'Initial':'Edited';
   const pass=states.states[0].value===expected&&states.states[1].value===expected;
   const row={browser:name,id,before,expected,status:pass?'PASS':'FAIL',...states};result.cases.push(row);console.log(name,id,JSON.stringify(row));
   if(id==='react'||id==='native'){await page.locator(`#${id}`).screenshot({path:new URL(`./artifacts/${name}-cancelled-reset-${id}.png`,import.meta.url).pathname});}
  }
 }finally{await browser.close();}
}
result.finishedAt=new Date().toISOString();await writeFile(new URL('./artifacts/reset-investigation-v1.json',import.meta.url),JSON.stringify(result,null,2));
