import { chromium,firefox,webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/harness.html';
const file=new URL('./artifacts/followup-v1.json',import.meta.url);
const results:any={startedAt:new Date().toISOString(),amendments:[],checks:[]};
results.amendments.push({at:new Date().toISOString(),id:'SB-A1',timing:'after observation',affected:['SB-I3'],reason:'motion-native-v1 used End then asserted an exact appended string; macOS End did not put caret after final character, so all3 reproduction helper assertions failed despite observed editing. Preserve failures; use actual value change under pointer/key input as evidence. This changes the helper, not the hidden invariant.',source:'native key/caret behavior and observed actual values in motion-native-v1.json',rerun:'same hidden=true root with actual pointer and typing, plus focus/role evidence'});
const check=(browser:string,name:string,pass:boolean,detail:any)=>{results.checks.push({browser,name,status:pass?'PASS':'FAIL',detail});console.log(browser,pass?'PASS':'FAIL',name);};
for(const [name,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-search-bar'}}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1000,height:850}});
  await page.goto(`${base}?case=hidden`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();
  const field=page.locator('#hidden-root input'),before=await field.inputValue();await field.click();await page.keyboard.type(' EDIT');
  const after=await field.inputValue(),focused=await field.evaluate(n=>n===document.activeElement);
  check(name,'hidden defect reproduction: real pointer key input changes hidden root',before!==after&&focused&&await page.locator('#hidden-root').getAttribute('hidden')==='',{before,after,focused,componentVisible:await page.locator('#hidden-root').isVisible(),nativeVisible:await page.locator('#native-hidden-div').isVisible(),computedDisplay:await page.locator('#hidden-root').evaluate(n=>getComputedStyle(n).display),roleCount:await page.getByRole('searchbox',{name:'Hidden root query',exact:true}).count(),expectedCorrectness:'FAIL SB-I3; successful reproduction PASS is not component correctness.'});
  await page.screenshot({path:new URL(`./artifacts/${name}-hidden-confirmed.png`,import.meta.url).pathname,fullPage:true});
  await page.goto(`${base}?case=native`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();
  await page.locator('#after').focus();await page.locator('#disabled').click({position:{x:6,y:28},force:true});await page.locator('#disabled [data-md3-search-clear]').click({force:true});await page.keyboard.type('Z');
  const disabled=await page.locator('#disabled input').evaluate((n:any)=>({value:n.value,disabled:n.disabled,focused:n===document.activeElement}));
  const disabledData=await page.evaluate(()=>Array.from(new FormData(document.querySelector('#native-form')as HTMLFormElement)));
  check(name,'explicit disabled blocks surface focus and clear and FormData',disabled.value==='Disabled'&&disabled.disabled&&!disabled.focused&&!disabledData.some(([k])=>k==='disabled'),{disabled,disabledData,logs:await page.evaluate(()=>(window as any).qaLog)});
  await page.locator('#ordinary input').fill('Edited');await page.locator('#bare').fill('Edited');
  await page.evaluate(()=>document.querySelector('#native-form')!.addEventListener('reset',e=>e.preventDefault(),{once:true}));await page.locator('#native-reset').click();await page.waitForTimeout(50);
  check(name,'cancelled native reset keeps edited component and bare value',await page.locator('#ordinary input').inputValue()==='Edited'&&await page.locator('#bare').inputValue()==='Edited',{component:await page.locator('#ordinary input').inputValue(),native:await page.locator('#bare').inputValue()});
  await page.goto(`${base}?case=stress&width=240`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();await page.locator('#stress-bar [data-md3-search-clear]').click();await page.locator('#stress-bar input').click();await page.keyboard.type('New query');await page.locator('#stress-bar #trail').click();
  const nativeScroll=await page.locator('#stress-bar input').evaluate((n:any)=>{const s=getComputedStyle(n);const bare=document.createElement('input');bare.id='scroll-native-control';Object.assign(bare.style,{font:s.font,width:s.width,padding:s.padding,border:s.border,boxSizing:s.boxSizing});document.querySelector('main')!.append(bare);return{value:n.value,scrollLeft:n.scrollLeft,clientWidth:n.clientWidth,font:s.font,width:s.width};});
  await page.locator('#scroll-native-control').click();await page.keyboard.type('New query');await page.locator('#after').click();
  const bareScroll=await page.locator('#scroll-native-control').evaluate((n:any)=>({value:n.value,scrollLeft:n.scrollLeft,clientWidth:n.clientWidth}));
  check(name,'narrow query scrolling comparison to equivalent native input',nativeScroll.value===bareScroll.value&&Math.abs(nativeScroll.clientWidth-bareScroll.clientWidth)<1,{nativeScroll,bareScroll,classification:'Native overflow/scroll is permitted by SB-L1; visually truncated edge is not whole-value loss.'});
  if(name==='webkit'){
   await page.goto(base);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();await page.locator('#before').focus();const path=[];for(let i=0;i<6;i++){await page.keyboard.press('Alt+Tab');path.push(await page.evaluate(()=>document.activeElement?.id||document.activeElement?.getAttribute('aria-label')));}
   await page.keyboard.press('Alt+Shift+Tab');const reverse=await page.evaluate(()=>document.activeElement?.id);
   check(name,'WebKit fresh OptionTab includes clear trailing and native form exit',path.join('|')==='main-input|Erase query|trail|submit|reset|after'&&reverse==='reset',{path,reverse});
  }
  await browser.close();
 }finally{await browser.close();}
}
results.finishedAt=new Date().toISOString();await writeFile(file,JSON.stringify(results,null,2));
