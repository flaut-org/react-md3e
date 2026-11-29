import {chromium,firefox,webkit} from 'playwright';import fs from 'node:fs/promises';import path from 'node:path';
const d='test-results/ui-review/2026-11-28/button';const results=[];
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
 await fs.mkdir('/private/tmp/react-md3e-qa-firefox-button-isolated',{recursive:true});
 const browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button-isolated'}}:{});
 const p=await browser.newPage({viewport:{width:320,height:760}});const errors=[];p.on('console',msg=>{if(msg.type()==='error'||msg.type()==='warning')errors.push(msg.text())});
 await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button/boundary.html');await p.getByTestId('fullwidth').waitFor();await p.evaluate(()=>document.fonts.ready);
 const r={name,version:browser.version(),errors};
 r.default=await p.getByTestId('fullwidth').evaluate(el=>({width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,html:el.outerHTML}));await p.screenshot({path:`${d}/${name}-isolated-100.png`});
 await p.evaluate(()=>document.documentElement.style.fontSize='200%');r.enlarged=await p.getByTestId('fullwidth').evaluate(el=>{const label=el.querySelector('span:not([aria-hidden])'),b=el.getBoundingClientRect(),l=label.getBoundingClientRect(),parent=el.parentElement.getBoundingClientRect();return {button:{x:b.x,width:b.width,height:b.height,right:b.right},parent:{x:parent.x,width:parent.width,right:parent.right},label:{x:l.x,width:l.width,height:l.height,right:l.right},viewport:innerWidth,documentScrollWidth:document.documentElement.scrollWidth,fontSize:getComputedStyle(el).fontSize};});await p.screenshot({path:`${d}/${name}-isolated-200.png`});
 await p.evaluate(()=>document.documentElement.style.fontSize='');r.custom={};
 for(const id of ['native-div','custom-div']){const locator=p.getByTestId(id);await locator.scrollIntoViewIfNeeded();await locator.focus();r.custom[id]={html:await locator.evaluate(el=>el.outerHTML),focus:await p.evaluate(()=>document.activeElement.getAttribute('data-testid'))};await p.keyboard.press('Enter');await p.keyboard.press('Space');r.custom[id].events=await p.evaluate(()=>window.qaEvents);}
 await p.screenshot({path:`${d}/${name}-custom-component.png`});results.push(r);await browser.close();
}
await fs.writeFile(`${d}/isolation-results.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
