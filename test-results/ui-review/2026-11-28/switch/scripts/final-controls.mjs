import {chromium,firefox,webkit} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch',url='http://127.0.0.1:6206/'+base+'/harness.html',q=id=>`[data-qa="${id}"]`,out={startedAt:new Date().toISOString(),cases:[]};
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-switch',{recursive:true});const b=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-switch'}}:{})});const p=await b.newPage({viewport:{width:1280,height:1000}});p.setDefaultTimeout(5000);await p.goto(url);await p.waitForFunction(()=>window.qa?.version==='switch-v1');await p.evaluate(()=>document.fonts.ready);
 await p.locator(q('toggle-fieldset')).focus();await p.keyboard.press('Tab');const hiddenTab=await p.evaluate(()=>({active:document.activeElement.getAttribute('data-qa'),role:document.activeElement.getAttribute('role'),hidden:document.activeElement.hidden}));
 await p.locator(q('narrow')).scrollIntoViewIfNeeded();await p.locator(q('narrow')).focus();await p.waitForTimeout(100);
 const geometry=()=>p.evaluate(()=>{const rect=n=>{const r=n.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,documentY:r.y+scrollY};};return{scrollY,root:rect(window.qa.roots.narrow),label:rect(window.qa.roots.narrow.closest('label')),neighbor:rect(document.querySelector('[data-qa="scroll-parent"]'))};});
 const before=await geometry();for(let i=0;i<4;i++){await p.keyboard.press('Space');await p.waitForTimeout(100);}await p.waitForTimeout(600);const after=await geometry();
 await p.locator(q('narrow')).screenshot({path:base+'/images/'+engine+'-layout-control.png'});
 await p.goto(url);await p.waitForFunction(()=>window.qa?.version==='switch-v1');await p.evaluate(()=>{window.submits=[];document.getElementById('audit-form').addEventListener('submit',e=>window.submits.push([...new FormData(e.target)]));});await p.locator(q('submit')).click();const invalid=await p.evaluate(()=>({count:window.submits.length,required:window.qa.inputs.required.validity.valueMissing,focused:document.activeElement===window.qa.roots.required}));await p.locator(q('required')).click();await p.locator(q('submit')).click();const valid=await p.evaluate(()=>({submits:window.submits,required:window.qa.inputs.required.validity.valueMissing}));
 const focus=[];await p.locator(q('controlled')).focus();for(let i=0;i<6;i++){await p.keyboard.press('Tab');focus.push(await p.evaluate(()=>document.activeElement.getAttribute('data-qa')));}
 out.cases.push({engine,hiddenTab,before,after,invalid,valid,focus});await b.close();
}
await writeFile(base+'/raw/final-controls.json',JSON.stringify(out,null,2));console.log(out);
