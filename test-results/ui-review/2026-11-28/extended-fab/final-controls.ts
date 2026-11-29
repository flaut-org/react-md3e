import{chromium,webkit}from'playwright';import{writeFile,readFile}from'node:fs/promises';import path from'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/extended-fab');const out:any={at:new Date().toISOString(),focus:[],nativeFrames:[]};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:850}});
await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/harness-v2.html',{waitUntil:'networkidle'});await p.locator('[data-harness-version="2"]').waitFor();
for(const id of['color-primaryContainer','lowered']){
 const el=p.locator('#'+id);await el.scrollIntoViewIfNeeded();
 const shot=async(state:string)=>{const box=await el.boundingBox();await p.screenshot({path:path.join(dir,`shadow-${id}-${state}.png`),clip:{x:box!.x-20,y:box!.y-20,width:box!.width+40,height:box!.height+40}});};
 await p.mouse.move(0,0);await p.waitForTimeout(650);await shot('rest');await el.hover();await p.waitForTimeout(650);await shot('hover');await p.mouse.down();await p.waitForTimeout(650);await shot('pressed');await p.mouse.up();
}
// Inspect dense native video frames around each captured collapse/expansion, without clock fixtures.
const ctl=JSON.parse(await readFile(path.join(dir,'control-results.json'),'utf8'));
for(const run of ctl.runs){
 const src='http://127.0.0.1:6206/'+path.relative(process.cwd(),run.video);
 const info=await p.evaluate(async({src,engine})=>{
  document.body.innerHTML='';const v=document.createElement('video');v.src=src;v.muted=true;document.body.append(v);await new Promise<void>(r=>{v.onloadedmetadata=()=>r();});
  const probe=document.createElement('canvas');probe.width=1100;probe.height=850;const c=probe.getContext('2d')!;const seq:any[]=[];
  for(let i=0;i<100;i++){const t=i*0.04;v.currentTime=t;await new Promise<void>(r=>{v.onseeked=()=>r();});c.drawImage(v,0,0,1100,850);const data=c.getImageData(20,270,250,1).data;let end=0;for(let x=0;x<250;x++){const r=data[x*4],g=data[x*4+1],bl=data[x*4+2];if(r>140&&r<235&&g>130&&g<230&&bl>185){end=x;}}seq.push({t,detectedEnd:end});}
  let ci=seq.findIndex((x,i)=>i>15&&seq[i-1].detectedEnd-x.detectedEnd>10);if(ci<0){ci=45;}
  let ei=seq.findIndex((x,i)=>i>ci+10&&x.detectedEnd-seq[i-1].detectedEnd>10);if(ei<0){ei=75;}
  const indices=[...Array.from({length:10},(_,i)=>Math.max(0,ci-2+i)),...Array.from({length:10},(_,i)=>Math.max(0,ei-2+i))];
  const sheet=document.createElement('canvas');sheet.width=1000;sheet.height=4*145;const s=sheet.getContext('2d')!;s.fillStyle='white';s.fillRect(0,0,1000,580);s.font='13px monospace';
  for(let i=0;i<indices.length;i++){const t=seq[indices[i]]?.t??3.9;v.currentTime=t;await new Promise<void>(r=>{v.onseeked=()=>r();});const x=i%5*200,y=Math.floor(i/5)*145;s.drawImage(v,20,225,200,115,x,y+25,200,115);s.fillStyle='black';s.fillText(`${engine} ${t.toFixed(2)}s`,x+2,y+16);}
  v.remove();document.body.append(sheet);return{sequence:seq,collapseIndex:ci,expandIndex:ei,selected:indices.map(i=>seq[i])};
 },{src,engine:run.engine});
 await p.locator('canvas').screenshot({path:path.join(dir,`${run.engine}-dense-native-frames.png`)});out.nativeFrames.push({engine:run.engine,...info});
}
await b.close();
for(const[engine,type]of Object.entries({chromium,webkit})){
 const browser=await type.launch();const page=await browser.newPage();
 for(const native of[false,true]){
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/overlay-control.html'+(native?'?native=1':''),{waitUntil:'networkidle'});await page.locator('#open').click();await page.locator('#trigger').click();await page.locator('#action').waitFor();await page.waitForTimeout(700);
  const trace:any[]=[];
  for(let i=0;i<8;i++){await page.keyboard.press('Tab');await page.waitForTimeout(150);trace.push(await page.evaluate(()=>({active:document.activeElement?.id,tag:document.activeElement?.tagName,guard:document.activeElement?.hasAttribute('data-base-ui-focus-guard'),outer:document.querySelectorAll('[role="alertdialog"]').length,popover:document.querySelectorAll('[role="dialog"]').length,bodyInert:document.querySelector('main')?.getAttribute('aria-hidden')})));}
  out.focus.push({engine,native,trace});
 }
 await browser.close();
}
await writeFile(path.join(dir,'final-controls.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out.focus,null,2));
