import {chromium,webkit}from'playwright';
import AxeBuilder from '@axe-core/playwright';
import{readFile,writeFile,mkdir}from'node:fs/promises';
import path from'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/extended-fab');const out:any={at:new Date().toISOString(),overlays:[],videos:[]};
const controls=JSON.parse(await readFile(path.join(dir,'control-results.json'),'utf8'));
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1200,height:1600}});
// Decode actual captured WebM frames in Chromium; the canvas only crops/tiles native frames.
for(const run of controls.runs){
  const url='http://127.0.0.1:6206/'+path.relative(process.cwd(),run.video);
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/harness-v2.html');
  const frames=await page.evaluate(async({src,engine})=>{
    document.body.innerHTML='';document.documentElement.dir='ltr';
    const video=document.createElement('video');video.src=src;video.muted=true;document.body.append(video);
    await new Promise<void>((resolve,reject)=>{video.onloadedmetadata=()=>resolve();video.onerror=()=>reject(new Error('video decode failed'));});
    const duration=video.duration;
    const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=145*10;const c=canvas.getContext('2d')!;
    c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);c.font='14px monospace';
    // 40 evenly sampled native poses across the first 4 seconds, including independent axe setup.
    const times=Array.from({length:40},(_,i)=>Math.min(duration-0.04,i*0.1));
    const samples:any[]=[];
    for(let i=0;i<times.length;i++){
      video.currentTime=times[i]!;await new Promise<void>(resolve=>{video.onseeked=()=>resolve();});
      const x=(i%4)*300,y=Math.floor(i/4)*145;c.drawImage(video,20,225,280,115,x,y+25,280,115);c.fillStyle='black';c.fillText(`${engine} t=${times[i]!.toFixed(2)}s`,x+4,y+16);
      samples.push({time:times[i],width:video.videoWidth,height:video.videoHeight});
    }
    video.remove();document.body.append(canvas);return{duration,samples};
  },{src:url,engine:run.engine});
  await page.locator('canvas').screenshot({path:path.join(dir,`${run.engine}-native-video-sheet.png`)});
  out.videos.push({engine:run.engine,source:run.video,...frames});
}
await browser.close();
for(const[engine,type]of Object.entries({chromium,webkit})){
  const b=await type.launch();const ctx=await b.newContext({viewport:{width:1000,height:800}});const p=await ctx.newPage();
  for(const native of[false,true]){
    await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/extended-fab/overlay-control.html'+(native?'?native=1':''),{waitUntil:'networkidle'});await p.locator('[data-harness-version="overlay-1"]').waitFor();await p.evaluate(()=>document.fonts.ready);
    await p.locator('#open').click();await p.locator('#trigger').click();await p.locator('#action').waitFor();
    await p.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running'));
    await p.waitForTimeout(250);
    const snapshot=await p.locator('body').ariaSnapshot();const r=await new AxeBuilder({page:p}).analyze();await writeFile(path.join(dir,`${engine}-settled-${native?'native':'extended'}-axe.json`),JSON.stringify(r,null,2));
    const manual=await p.locator('#trigger').evaluate((n:HTMLElement)=>{const id=n.getAttribute('aria-controls');const panel=id?document.getElementById(id):null;return{attributes:{id,expanded:n.getAttribute('aria-expanded'),haspopup:n.getAttribute('aria-haspopup')},panel:panel?{id:panel.id,role:panel.getAttribute('role'),hidden:panel.getAttribute('aria-hidden')}:null};});
    const contrast=await p.locator('#action').evaluate((n:HTMLElement)=>({fg:getComputedStyle(n).color,bg:getComputedStyle(n).backgroundColor,opacity:getComputedStyle(n).opacity,ancestors:Array.from((function*(el:HTMLElement|null){while(el){yield el;el=el.parentElement;}})(n)).map(el=>({tag:el.tagName,role:el.getAttribute('role'),opacity:getComputedStyle(el).opacity}))}));
    const focus=[];for(let i=0;i<10;i++){await p.keyboard.press('Tab');focus.push(await p.evaluate(()=>({id:document.activeElement?.id,guard:document.activeElement?.hasAttribute('data-base-ui-focus-guard'),role:document.activeElement?.getAttribute('role')})));}
    await p.screenshot({path:path.join(dir,`${engine}-settled-${native?'native':'extended'}-overlay.png`)});
    await p.keyboard.press('Escape');await p.keyboard.press('Escape');
    out.overlays.push({engine,native,snapshot,manual,contrast,focus,violations:r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});
  }
  await ctx.close();await b.close();
}
await writeFile(path.join(dir,'evidence-investigation.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out.overlays,null,2));
