import { chromium,firefox,webkit } from 'playwright';
import { mkdir,writeFile } from 'node:fs/promises';
const root='test-results/ui-review/2026-11-28/card-actions';const result=[];
for(const [name,type]of Object.entries({chromium,firefox,webkit})){
 if(name==='firefox')await mkdir('/private/tmp/react-md3e-qa-firefox-card-actions',{recursive:true});
 const browser=await type.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-card-actions'}}:{});
 const page=await browser.newPage({viewport:{width:900,height:550}});await page.goto('http://127.0.0.1:6206/'+root+'/hidden-repro.html');await page.locator('[data-harness-version="card-actions-hidden-v1"]').waitFor();
 const read=()=>page.evaluate(()=>['component','bare'].map(id=>{const e=document.getElementById(id)!,s=getComputedStyle(e),b=e.getBoundingClientRect();return{id,tag:e.tagName,hidden:e.hidden,className:e.className,display:s.display,clientRects:e.getClientRects().length,rect:{x:b.x,y:b.y,width:b.width,height:b.height}};}));
 const initial=await read();await page.locator('#before').focus();await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');const firstTab=await page.evaluate(()=>document.activeElement?.id);await page.locator('#component-action').click();const realClickCount=await page.evaluate(()=>(window as any).count);const aria=await page.locator('main').ariaSnapshot();await page.screenshot({path:root+`/images/${name}-hidden-minimal.png`});
 const control=await page.evaluate(()=>{const e=document.getElementById('component')!,saved=e.className; e.className='';const withoutLibraryClass={display:getComputedStyle(e).display,clientRects:e.getClientRects().length};e.className=saved;return{withoutLibraryClass,restored:{display:getComputedStyle(e).display,clientRects:e.getClientRects().length}};});
 const bareControl=await browser.newPage();await bareControl.setContent('<input id="before"><div><button id="a">Save</button><a id="b" href="#x">Details</a><button id="c">Reserve</button></div><input id="after">');await bareControl.locator('#before').focus();const nativeTabs=[];for(let i=0;i<4;i++){await bareControl.keyboard.press('Tab');nativeTabs.push(await bareControl.evaluate(()=>document.activeElement?.id));}let optionTabs=null;if(name==='webkit'){await bareControl.locator('#before').focus();optionTabs=[];for(let i=0;i<4;i++){await bareControl.keyboard.press('Alt+Tab');optionTabs.push(await bareControl.evaluate(()=>document.activeElement?.id));}}
 result.push({engine:name,version:browser.version(),initial,firstTab,realClickCount,aria,control,nativeTabs,optionTabs});await browser.close();
}
await writeFile(root+'/raw/hidden-discrimination.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
