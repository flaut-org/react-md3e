import { chromium,firefox,webkit } from 'playwright';
import {writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),out={startedAt:new Date().toISOString(),engines:[]};
const repro='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/loading-indicator/repro.html';
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
 const b=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-loading-indicator'}}:{})});const p=await b.newPage({viewport:{width:850,height:900},reducedMotion:'reduce'});await p.goto(repro);await p.locator('[data-harness-version="loading-repro-v1"]').waitFor();
 const values=await p.locator('[data-md3-loading-indicator],#native-hidden').evaluateAll(xs=>xs.map(x=>{const r=x.getBoundingClientRect(),s=getComputedStyle(x);return{id:x.id,hidden:x.hidden,width:r.width,height:r.height,display:s.display,inlineSize:s.inlineSize,blockSize:s.blockSize,color:s.color,background:s.backgroundColor,style:x.getAttribute('style')};}));const aria=await p.locator('main').ariaSnapshot();
 const before=values.find(x=>x.id==='hidden');await p.locator('#hidden').evaluate(x=>x.hidden=false);const unhidden=await p.locator('#hidden').boundingBox();await p.locator('#hidden').evaluate(x=>x.hidden=true);const rehidden=await p.locator('#hidden').boundingBox();
 await p.screenshot({path:path.join(dir,`${name}-isolated-boundaries.png`),fullPage:true,animations:'allow'});
 out.engines.push({name,version:b.version(),values,aria,unhidden,rehidden});
 await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/loading-indicator/harness.html');await p.locator('[data-harness-version="loading-v1"]').waitFor();
 const palette=await p.locator('#theme-light,#theme-dark').evaluateAll(xs=>xs.flatMap(parent=>[...parent.querySelectorAll('[data-md3-loading-indicator]')].map(x=>{const s=getComputedStyle(x);return{id:x.id,color:s.color,background:x.getAttribute('data-variant')==='contained'?s.backgroundColor:getComputedStyle(parent).backgroundColor};})));
 const luminance=rgb=>{const xs=rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return xs[0]*.2126+xs[1]*.7152+xs[2]*.0722};
 out.engines.at(-1).contrast=palette.map(x=>{const a=luminance(x.color),b=luminance(x.background);return{...x,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
 const ratios=out.engines.at(-1).contrast;console.log(name,JSON.stringify({hidden:before,percent:values.find(x=>x.id==='percent'),colorOverrides:values.filter(x=>x.id.startsWith('override-')).map(x=>({id:x.id,color:x.color,background:x.background})),minContrast:Math.min(...ratios.map(x=>x.ratio))}));
 await b.close();
}
out.completedAt=new Date().toISOString();await writeFile(path.join(dir,'isolation-results.json'),JSON.stringify(out,null,2));
