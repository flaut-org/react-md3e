import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const out=resolve('test-results/ui-review/2026-11-28/checkbox');const result:any={startedAt:new Date().toISOString(),browsers:{}};
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
 const b=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-checkbox'}}:{})});const p=await b.newPage({viewport:{width:900,height:850}});await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/fieldset.html');await p.locator('[data-harness-version="checkbox-fieldset-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);
 const read=async()=>p.evaluate(()=>({custom:[...document.querySelectorAll('[data-md3-checkbox]')].map((n:HTMLElement)=>({id:n.getAttribute('data-testid'),aria:n.getAttribute('aria-checked'),ariaDisabled:n.getAttribute('aria-disabled'),tabIndex:n.tabIndex,input:[...n.parentElement!.querySelectorAll('input')].map((i:HTMLInputElement)=>({name:i.name,checked:i.checked,disabledProp:i.disabled,disabledSelector:i.matches(':disabled')}))})),native:[...document.querySelectorAll('input:not([tabindex="-1"])')].map((i:HTMLInputElement)=>({id:i.id,name:i.name,checked:i.checked,disabled:i.matches(':disabled')})),data:[...new FormData(document.querySelector('#native-form') as HTMLFormElement)],events:(window as any).qaFieldset.events,active:document.activeElement?.getAttribute('data-testid')||document.activeElement?.id}));
 const before=await read();
 for(const id of ['legend-custom','inherited-custom','explicit-disabled']){const n=p.getByTestId(id);await n.scrollIntoViewIfNeeded();const r=(await n.boundingBox())!;await p.mouse.click(r.x+24,r.y+24);}
 for(const id of ['legend-native','inherited-native']){const n=p.locator('#'+id);await n.scrollIntoViewIfNeeded();const r=(await n.boundingBox())!;await p.mouse.click(r.x+r.width/2,r.y+r.height/2);}
 const afterPointer=await read();await p.getByTestId('inherited-custom').focus();await p.keyboard.press('Space');const afterSpace=await read();await p.locator('#before').focus();const tabs=[];for(let i=0;i<6;i++){await p.keyboard.press('Tab');tabs.push(await p.evaluate(()=>({id:document.activeElement?.id,testid:document.activeElement?.getAttribute('data-testid'),tag:document.activeElement?.tagName})));}
 await p.getByTestId('inherited-custom').focus();await p.keyboard.press('Space');await p.screenshot({path:resolve(out,name+'-fieldset-control.png'),animations:'allow'});const disabledValue=await read();
 await p.locator('#enable').click();const enabledValue=await read();await p.locator('#inherited-native').click();await p.getByTestId('inherited-custom').click();const enabledAfter=await read();
 result.browsers[name]={version:b.version(),before,afterPointer,afterSpace,tabs,disabledValue,enabledValue,enabledAfter};await b.close();
}
await writeFile(resolve(out,'fieldset-control-results.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
