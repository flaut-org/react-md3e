import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root='test-results/ui-review/2026-11-28/dialog-content';
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content/harness-v2.html';
const result={at:new Date().toISOString(),cases:[],failures:[]};
const attempt=async(name,fn)=>{try{result.cases.push({name,value:await fn()});console.log('DONE',name);}catch(error){result.failures.push({name,message:error.message,stack:error.stack});console.log('ERROR',name,error.message);}await writeFile(`${root}/raw/supplement.json`,JSON.stringify(result,null,2));};
const b=await chromium.launch({headless:true});
await attempt('v2-no-title-empty-keyboard-geometry',async()=>{
 const p=await b.newPage({viewport:{width:1000,height:720}});await p.goto(`${base}?mode=short&noTitle`);await p.locator('[data-harness-version="dialog-content-v2"]').waitFor();await p.getByTestId('open').click();await p.waitForTimeout(650);
 const label=await p.getByTestId('popup').getAttribute('aria-label');const axe=await new AxeBuilder({page:p}).include('[data-testid="popup"]').analyze();await p.screenshot({path:`${root}/images/no-title-v2.png`});
 await p.goto(`${base}?mode=empty`);await p.getByTestId('open').click();await p.waitForTimeout(650);const empty=await p.getByTestId('content').evaluate(n=>({children:n.childElementCount,height:n.getBoundingClientRect().height,padding:getComputedStyle(n).padding}));await p.screenshot({path:`${root}/images/empty-v2.png`});
 await p.goto(`${base}?mode=long`);await p.getByTestId('open').focus();await p.keyboard.press('Enter');await p.waitForTimeout(650);const focus=[];
 for(const key of ['Tab','Tab','Tab']){await p.keyboard.press(key);focus.push({key,active:await p.evaluate(()=>document.activeElement?.getAttribute('data-testid'))});}
 await p.keyboard.press('Enter');await p.keyboard.press('Shift+Tab');focus.push({key:'Shift+Tab',active:await p.evaluate(()=>document.activeElement?.getAttribute('data-testid'))});
 await p.keyboard.press('Shift+Tab');const scrollBefore=await p.getByTestId('content').evaluate(n=>n.scrollTop);await p.keyboard.press('Home');await p.keyboard.press('End');await p.waitForTimeout(350);const scrollAfter=await p.getByTestId('content').evaluate(n=>({top:n.scrollTop,max:n.scrollHeight-n.clientHeight}));
 const events=await p.evaluate(()=>window.qaEvents);await p.screenshot({path:`${root}/images/keyboard-focus-v2.png`});
 await p.goto(`${base}?mode=short`);await p.getByTestId('open').click();await p.waitForTimeout(650);
 const geometry=await p.evaluate(()=>{const pop=document.querySelector('[data-testid="popup"]');const title=document.querySelector('[data-testid="title"]');const first=document.querySelector('[data-testid="first"]');const content=document.querySelector('[data-testid="content"]');const t=getComputedStyle(title),c=getComputedStyle(content);const pb=pop.getBoundingClientRect(),tb=title.getBoundingClientRect(),fb=first.getBoundingClientRect(),cb=content.getBoundingClientRect();return {horizontalInsets:[fb.left-pb.left,pb.right-fb.right],titleLineBoxBottom:tb.y+parseFloat(t.paddingTop)+parseFloat(t.lineHeight),bodyFirstLineTop:fb.y,titleBodyLineBoxGap:fb.y-(tb.y+parseFloat(t.paddingTop)+parseFloat(t.lineHeight)),bodyFont:[c.fontSize,c.lineHeight,c.fontFamily],color:c.color,themeColor:c.getPropertyValue('--md-sys-color-on-surface-variant'),rects:{popup:pb.toJSON(),title:tb.toJSON(),content:cb.toJSON(),first:fb.toJSON()}};});await p.close();return {label,axe:axe.violations.map(v=>v.id),empty,focus,scrollBefore,scrollAfter,events,geometry};
});

await attempt('native-video-frames',async()=>{
 const main=JSON.parse(await readFile(`${root}/raw/audit.json`,'utf8'));const meta=[];
 for(const reduction of ['no-preference','reduce']){
  const row=main.cases.find(c=>c.name===`motion-${reduction}`);const filename=row.value.videoPath.split('/').at(-1);
  const p=await b.newPage({viewport:{width:1280,height:1100}});
  await p.goto('http://127.0.0.1:6206/');
  await p.setContent('<video muted preload="auto" style="display:none"></video><canvas></canvas>');
  const videoUrl=`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content/video/${filename}`;
  await p.evaluate(async(url)=>{const v=document.querySelector('video');v.src=url;await new Promise((resolve,reject)=>{v.onloadedmetadata=resolve;v.onerror=reject;});},videoUrl);
  const data=await p.evaluate(async(reduction)=>{
   const v=document.querySelector('video'),canvas=document.querySelector('canvas');const duration=v.duration;
   const times=[0.12,0.20,0.28,0.36,0.44,0.52,0.64,0.80,1.0,1.12,1.24,1.40,1.52,1.64,1.76,1.88].filter(t=>t<duration);
   canvas.width=1280;canvas.height=Math.ceil(times.length/4)*250;const c=canvas.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);c.font='15px sans-serif';
   const drawn=[];
   for(let i=0;i<times.length;i++){const t=times[i];v.currentTime=t;await new Promise(resolve=>{v.onseeked=resolve;});c.drawImage(v,(i%4)*320,Math.floor(i/4)*250+24,320,230);c.fillStyle='#000';c.fillText(`${reduction} t=${v.currentTime.toFixed(2)}s`,(i%4)*320+6,Math.floor(i/4)*250+18);drawn.push({requested:t,actual:v.currentTime});}
   return {duration,width:v.videoWidth,height:v.videoHeight,drawn,png:canvas.toDataURL('image/png')};
  },reduction);
  await writeFile(`${root}/images/native-video-${reduction}-sheet.png`,Buffer.from(data.png.split(',')[1],'base64'));delete data.png;meta.push({reduction,filename,...data});await p.close();
 }
 return meta;
});
await b.close();

for(const [name,type] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 await attempt(`${name}-default-story-keyboard`,async()=>{
  const appHome='/private/tmp/react-md3e-qa-firefox-dialog-content';await mkdir(appHome,{recursive:true});const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:appHome}}:{})});const p=await browser.newPage({viewport:{width:1000,height:720}});
  await p.goto('http://127.0.0.1:6106/iframe.html?id=components-dialog--long-content&viewMode=story');await p.getByRole('button',{name:'Open dialog',exact:true}).focus();await p.keyboard.press('Enter');await p.waitForTimeout(650);
  const initial=await p.evaluate(()=>{const n=document.activeElement;return {tag:n.tagName,text:n.textContent?.slice(0,40)};});const path=[];
  for(let i=0;i<5;i++){await p.keyboard.press('Tab');const before=await p.evaluate(()=>{const n=document.activeElement,c=document.querySelector('[data-md3-dialog-content]');return {tag:n.tagName,text:n.textContent?.slice(0,40),isContent:n===c,tabIndex:n.tabIndex,scroll:c.scrollTop};});await p.keyboard.press('PageDown');await p.waitForTimeout(200);const after=await p.locator('[data-md3-dialog-content]').first().evaluate(n=>n.scrollTop);path.push({before,after});}
  const content=p.locator('[data-md3-dialog-content]').first();await content.hover();for(let i=0;i<7;i++){await p.mouse.wheel(0,2000);await p.waitForTimeout(250);}const end=await content.evaluate(n=>({scrollTop:n.scrollTop,max:n.scrollHeight-n.clientHeight}));await p.screenshot({path:`${root}/images/${name}-default-keyboard-scroll.png`});await browser.close();return {initial,path,end};
 });
}
await writeFile(`${root}/raw/supplement.json`,JSON.stringify(result,null,2));
