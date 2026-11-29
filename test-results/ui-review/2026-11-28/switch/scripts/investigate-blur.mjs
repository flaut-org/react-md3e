import {chromium,firefox,webkit} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';
const url='http://127.0.0.1:6206/'+base+'/harness.html';
const qa=id=>`[data-qa="${id}"]`;
const out={startedAt:new Date().toISOString(),cases:[]};
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-switch',{recursive:true});
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-switch'}}:{})});
 const page=await browser.newPage({viewport:{width:1280,height:1000}});page.setDefaultTimeout(5000);
 for(const initial of [false,true])for(const mode of ['normal-drag','blur-release-inside','blur-release-outside','tab-while-held']){
  await page.goto(url);await page.waitForFunction(()=>window.qa?.version==='switch-v1');await page.evaluate(()=>document.fonts.ready);
  const root=page.locator(qa('plain'));if(initial){await root.click();await page.waitForTimeout(500);await page.evaluate(()=>window.qa.clear());}
  const events=[];await page.exposeFunction('qaEvent'+initial+mode.replaceAll('-',''),(e)=>events.push(e)).catch(()=>{});
  await page.evaluate(()=>{window.gestureEvents=[];for(const type of ['pointerdown','pointermove','pointerup','click','focusin','focusout','blur','lostpointercapture'])document.addEventListener(type,e=>{window.gestureEvents.push({type,target:e.target.getAttribute?.('data-qa'),trusted:e.isTrusted,detail:e.detail,checked:window.qa.inputs.plain.checked,active:document.activeElement?.getAttribute('data-qa'),dragging:window.qa.roots.plain.hasAttribute('data-dragging'),time:performance.now()});},true);});
  const b=await root.boundingBox(),x=b.x+26,y=b.y+24,dx=initial?-12:12;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y,{steps:4});await page.waitForTimeout(100);
  const during=await root.evaluate(n=>({checked:window.qa.inputs.plain.checked,dragging:n.hasAttribute('data-dragging'),offset:n.style.getPropertyValue('--_switch-drag-offset')}));
  if(mode.startsWith('blur-')){await page.locator(qa('before')).focus();}
  if(mode==='tab-while-held'){await page.keyboard.press('Tab');}
  const afterBlur=await root.evaluate(n=>({checked:window.qa.inputs.plain.checked,dragging:n.hasAttribute('data-dragging'),active:document.activeElement?.getAttribute('data-qa')}));
  if(mode==='blur-release-outside'){const before=await page.locator(qa('before')).boundingBox();await page.mouse.move(before.x+10,before.y+10);}
  await page.mouse.up();await page.waitForTimeout(600);
  const after=await page.evaluate(()=>({checked:window.qa.inputs.plain.checked,logs:[...window.qa.logs],events:window.gestureEvents,active:document.activeElement?.getAttribute('data-qa')}));
  if(engine==='chromium'&&mode==='blur-release-inside'&&!initial){await page.locator(qa('core')).screenshot({path:base+'/images/blur-cancel-release.png'});}
  out.cases.push({engine,initial,mode,during,afterBlur,after});
 }
 await browser.close();
}
await writeFile(base+'/raw/blur-investigation.json',JSON.stringify(out,null,2));
console.log(out.cases.map(c=>({engine:c.engine,initial:c.initial,mode:c.mode,during:c.during,afterBlur:c.afterBlur,after:c.after.checked,logs:c.after.logs})));
