import {chromium,firefox,webkit} from 'playwright';
import {writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const rows=[];
for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-submenu'}}:{})});
 try{for(const scenario of ['expanded','shiftTab-keyboard','shiftTab-pointer','preventOpen-keyboard','preventOpen-pointer','lateHost']){
  const ctx=await browser.newContext({viewport:{width:1000,height:800}});const p=await ctx.newPage();p.setDefaultTimeout(5000);const row={engine,scenario};
  try{await p.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-submenu/harness.html?mode=${scenario.startsWith('preventOpen')?'preventOpen':scenario==='lateHost'?'lateHost':'base'}`,{waitUntil:'networkidle'});await p.locator('[data-harness-version="harness-v1"]').waitFor();
  if(scenario==='lateHost'){await p.evaluate(()=>window.qa.setHostVisible(true));await p.locator('#custom-host').waitFor();}
  if(scenario.endsWith('pointer')){await p.locator('#opener').click();await p.waitForTimeout(600);await p.getByRole('menuitem',{name:'Share',exact:true}).hover();}else{await p.locator('#opener').press('ArrowDown');await p.waitForTimeout(600);await p.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');}
  await p.waitForTimeout(650);
  row.before=await p.evaluate(()=>({triggers:[...document.querySelectorAll('[data-md3-menu-submenu-trigger]')].map(e=>({text:e.textContent,expanded:e.getAttribute('aria-expanded'),open:e.hasAttribute('data-popup-open'),html:e.outerHTML.slice(0,900)})),focus:{text:document.activeElement?.textContent,id:document.activeElement?.id},visible:[...document.querySelectorAll('[role=menu]')].map(e=>({name:e.getAttribute('data-testid'),rect:e.getBoundingClientRect().toJSON(),style:e.getAttribute('style')})),events:window.qa.events,hostExists:!!window.qa.host(),hostContains:window.qa.host()?.contains(window.qa.popup()),hostHTML:window.qa.host()?.outerHTML}));
  if(scenario.startsWith('shiftTab')){if(scenario.endsWith('pointer')){await p.getByTestId('copy').hover();await p.getByTestId('copy').focus();}await p.keyboard.press('Shift+Tab');await p.waitForTimeout(650);}
  row.after=await p.evaluate(()=>({triggers:[...document.querySelectorAll('[data-md3-menu-submenu-trigger]')].map(e=>({text:e.textContent,expanded:e.getAttribute('aria-expanded'),open:e.hasAttribute('data-popup-open')})),focus:{text:document.activeElement?.textContent,id:document.activeElement?.id},menus:[...document.querySelectorAll('[role=menu]')].map(e=>({testid:e.getAttribute('data-testid'),visible:!!e.getClientRects().length})),events:window.qa.events}));
  if(scenario==='expanded'||scenario.startsWith('shiftTab'))await p.screenshot({path:new URL(`artifacts/${engine}-investigate-${scenario}.png`,root).pathname});
  }catch(e){row.error=e.message;}finally{await ctx.close();}rows.push(row);console.log(engine,scenario,row.error??'done');
 }}finally{await browser.close();}
}
await writeFile(new URL('investigation-v1.json',root),JSON.stringify(rows,null,2));
