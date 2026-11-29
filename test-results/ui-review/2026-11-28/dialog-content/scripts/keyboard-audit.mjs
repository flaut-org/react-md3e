import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const root='test-results/ui-review/2026-11-28/dialog-content';
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content/keyboard-harness.html';
const out={at:new Date().toISOString(),cases:[],failures:[],console:[]};
const state=async(p)=>p.evaluate(()=>{const c=document.querySelector('[data-testid="content"]'),last=document.querySelector('[data-testid="last"]'),b=c.getBoundingClientRect(),l=last.getBoundingClientRect();return {active:document.activeElement?.getAttribute('data-testid'),scrollTop:c.scrollTop,max:c.scrollHeight-c.clientHeight,contentTabIndex:c.getAttribute('tabindex'),contentRect:b.toJSON(),lastRect:l.toJSON(),lastVisible:l.top>=b.top&&l.bottom<=b.bottom};});
for(const [name,type] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 const appHome='/private/tmp/react-md3e-qa-firefox-dialog-content';await mkdir(appHome,{recursive:true});const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:appHome}}:{})});
 for(const control of ['component','focusable','native','nativefocusable']){
  try{
   const context=await browser.newContext({viewport:{width:1000,height:720}});const p=await context.newPage();p.on('pageerror',e=>out.console.push({name,control,message:e.message}));
   await p.goto(`${base}?control=${control}`);await p.locator('[data-harness-version="keyboard-v1"]').waitFor();await p.getByTestId('open').focus();await p.keyboard.press('Enter');await p.waitForTimeout(650);const initial=await state(p),path=[];
   for(let i=0;i<6;i++){await p.keyboard.press('Tab');const focused=await state(p);for(const key of ['PageDown','ArrowDown','End','Control+End'])await p.keyboard.press(key);await p.waitForTimeout(180);path.push({focused,after:await state(p)});}
   const keyboard=await state(p);const axe=await new AxeBuilder({page:p}).include('[data-testid="popup"]').analyze();
   if(control==='component'||control==='focusable')await p.screenshot({path:`${root}/images/${name}-${control}-keyboard.png`});
   const c=p.getByTestId('content');await c.hover();for(let i=0;i<8;i++){await p.mouse.wheel(0,2000);await p.waitForTimeout(200);}const wheel=await state(p);
   if(control==='component')await p.screenshot({path:`${root}/images/${name}-component-wheel.png`});
   out.cases.push({name,control,initial,path,keyboard,wheel,axe:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});await context.close();console.log('DONE',name,control);
  }catch(error){out.failures.push({name,control,message:error.message,stack:error.stack});console.log('ERROR',name,control,error.message);}
  await writeFile(`${root}/raw/keyboard-audit.json`,JSON.stringify(out,null,2));
 }
 await browser.close();
}
