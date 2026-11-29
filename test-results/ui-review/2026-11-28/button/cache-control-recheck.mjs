import {chromium,firefox,webkit} from 'playwright';
import fs from 'node:fs/promises';import crypto from 'node:crypto';
const d='test-results/ui-review/2026-11-28/button';
const result={at:new Date().toISOString(),fixtureModule:'button-cache-control-v2.tsx',fixtureSha256:crypto.createHash('sha256').update(await fs.readFile(`${d}/button-cache-control-v2.tsx`)).digest('hex'),runs:[]};
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button-isolated'}}:{});
 const p=await browser.newPage({viewport:{width:320,height:760}});
 await p.goto(`http://127.0.0.1:6206/${d}/button-cache-control-v2.html`);
 await p.locator('[data-harness-version="button-cache-control-20261128-v2"]').waitFor();await p.evaluate(()=>document.fonts.ready);
 const r={name,version:browser.version(),actualHarnessVersion:await p.locator('[data-harness-version]').getAttribute('data-harness-version'),actualLabel:await p.getByTestId('fullwidth').textContent()};
 const measure=()=>p.getByTestId('fullwidth').evaluate(el=>{const b=el.getBoundingClientRect(),parent=el.parentElement.getBoundingClientRect(),label=el.querySelector('span:not([aria-hidden])').getBoundingClientRect();return{button:{x:b.x,width:b.width,right:b.right,height:b.height},parent:{x:parent.x,width:parent.width,right:parent.right},label:{x:label.x,width:label.width,right:label.right},rootFontSize:getComputedStyle(document.documentElement).fontSize,viewport:innerWidth};});
 r.default=await measure();await p.evaluate(()=>document.documentElement.style.fontSize='200%');r.enlarged=await measure();await p.screenshot({path:`${d}/${name}-cache-control-v2-200.png`});await p.evaluate(()=>document.documentElement.style.fontSize='');
 r.custom={};for(const id of ['native-div','custom-div']){const el=p.getByTestId(id);await el.focus();const before=await p.evaluate(()=>window.qaEvents.length);await p.keyboard.press('Enter');await p.keyboard.press('Space');r.custom[id]={role:await el.getAttribute('role'),tabIndex:await el.getAttribute('tabindex'),actualNode:await el.evaluate(n=>n.tagName),keyboardCallbacks:await p.evaluate(n=>window.qaEvents.length-n,before)};}
 result.runs.push(r);await browser.close();
}
await fs.writeFile(`${d}/cache-control-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
