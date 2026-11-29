import { chromium, firefox, webkit } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const base='test-results/ui-review/2026-11-28/checkbox/';const out=resolve(base);
const discovery=JSON.parse(await readFile(resolve(out,'native-form-reset-discovery.json'),'utf8'));
const result:any={component:'Checkbox',invariant:'CB-F01-R1',startedAt:new Date().toISOString(),discovery,api:{defaultChecked:'accepted boolean',controlledChecked:'not supplied',indeterminate:'not supplied; independently controlled appearance excluded'},method:'Actual mouse clicks invert explicit uncontrolled defaults; then real native reset button or HTMLFormElement.reset(); no remount or state mutation in reset handler.',cases:[]};
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
  const b=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-checkbox'}}:{})});
  for(const method of ['button','form.reset']){
    const p=await b.newPage({viewport:{width:1000,height:800},locale:'en-US'});const errors:string[]=[];p.on('pageerror',e=>errors.push(e.message));
    await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/native-form-reset.html?case='+method);await p.locator('[data-harness-version="checkbox-native-reset-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);
    const snapshot=async()=>p.evaluate(()=>{
      const custom=['custom-false','custom-true'].map(id=>{const n=document.querySelector(`[data-testid="${id}"]`)!,input=n.parentElement!.querySelector('input')!,indicator=n.querySelector('[data-indicator]')!,svg=n.querySelector('svg')!;return{id,aria:n.getAttribute('aria-checked'),indicatorSelected:indicator.getAttribute('data-selected'),glyphOpacity:getComputedStyle(svg).opacity,input:{checked:input.checked,defaultChecked:input.defaultChecked,name:input.name,value:input.value,formId:input.form?.id},rootAttrs:{checked:n.hasAttribute('data-checked'),unchecked:n.hasAttribute('data-unchecked')}};});
      const bare=['bare-false','bare-true'].map(id=>{const n=document.getElementById(id) as HTMLInputElement;return{id,checked:n.checked,defaultChecked:n.defaultChecked};});
      return{time:performance.now(),custom,bare,formData:[...new FormData(document.querySelector('#reset-form') as HTMLFormElement)],events:(window as any).qaReset.events.slice(),marker:document.querySelector('[data-harness-version]')!.getAttribute('data-harness-version')};
    });
    const initial=await snapshot();
    for(const id of ['custom-false','bare-false','custom-true','bare-true']){const n=id.startsWith('custom')?p.getByTestId(id):p.locator('#'+id);await n.click();}
    await p.waitForTimeout(200);const toggled=await snapshot();const resetInvokedAt=new Date().toISOString();
    if(method==='button'){await p.locator('#native-reset').click();}else{await p.locator('#reset-form').evaluate((n:HTMLFormElement)=>n.reset());}
    const immediate=await snapshot();await p.waitForTimeout(1000);const settled=await snapshot();
    const image=base+'native-reset-'+name+'-'+method.replace('.','-')+'.png';await p.locator('main').screenshot({path:resolve(image),animations:'allow'});
    const expectedData=[['custom-true','yes'],['bare-true','yes']];
    const correct=settled.custom.every((c:any)=>{const expected=c.id==='custom-true';return c.aria===String(expected)&&c.indicatorSelected===String(expected)&&c.input.checked===expected&&c.input.defaultChecked===expected&&Number(c.glyphOpacity)===(expected?1:0);})&&settled.bare.every((c:any)=>c.checked===(c.id==='bare-true'))&&JSON.stringify(settled.formData)===JSON.stringify(expectedData);
    result.cases.push({browser:name,version:b.version(),method,resetInvokedAt,settledAt:new Date().toISOString(),initial,toggled,immediate,settled,status:correct?'PASS':'FAIL',expected:{customFalse:false,customTrue:true,bareFalse:false,bareTrue:true,formData:expectedData},callbackObservation:'Native reset has no invented change-callback obligation; raw logs retained for comparison.',errors,evidence:[image]});
    await p.close();
  }
  await b.close();
}
result.completedAt=new Date().toISOString();result.outcome=result.cases.every((c:any)=>c.status==='PASS')?'PASS':'FAIL';await writeFile(resolve(out,'native-form-reset-control.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({outcome:result.outcome,cases:result.cases.map((c:any)=>({browser:c.browser,version:c.version,method:c.method,status:c.status,settled:c.settled}))},null,2));
