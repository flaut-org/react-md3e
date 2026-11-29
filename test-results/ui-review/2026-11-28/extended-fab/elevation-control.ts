import{chromium,firefox,webkit}from'playwright';
import{writeFile,readFile}from'node:fs/promises';import path from'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/extended-fab');const results:any={at:new Date().toISOString(),runs:[]};
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 const b=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-extended-fab'}}:{});
 const p=await b.newPage({viewport:{width:1100,height:850}});await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/harness-v2.html',{waitUntil:'networkidle'});await p.locator('[data-harness-version="2"]').waitFor();
 for(const id of['color-primaryContainer','lowered']){
  const el=p.locator('#'+id);await el.scrollIntoViewIfNeeded();await p.mouse.move(0,0);await p.waitForTimeout(650);
  const read=()=>el.evaluate((n:HTMLElement)=>({shadow:getComputedStyle(n).boxShadow,radius:getComputedStyle(n).borderRadius,elevation:getComputedStyle(n).getPropertyValue('--_elevation'),hover:n.matches(':hover'),active:n.matches(':active'),focusVisible:n.matches(':focus-visible'),box:n.getBoundingClientRect().toJSON()}));
  const rest=await read();await el.screenshot({path:path.join(dir,`${engine}-${id}-rest.png`)});
  await el.hover();await p.waitForTimeout(650);const hover=await read();await el.screenshot({path:path.join(dir,`${engine}-${id}-hover.png`)});
  const rect=await el.boundingBox();await p.mouse.move(rect!.x+rect!.width/2,rect!.y+rect!.height/2);await p.mouse.down();await p.waitForTimeout(650);const press=await read();await el.screenshot({path:path.join(dir,`${engine}-${id}-pressed.png`)});await p.mouse.up();await p.mouse.move(0,0);await p.waitForTimeout(650);const release=await read();
  results.runs.push({engine,id,rest,hover,press,release});
 }
 await b.close();
}
await writeFile(path.join(dir,'elevation-state-control.json'),JSON.stringify(results,null,2));console.log(results.runs.map(r=>({engine:r.engine,id:r.id,rest:r.rest.shadow,hover:r.hover.shadow,pressed:r.press.shadow,active:r.press.active,release:r.release.shadow})));
