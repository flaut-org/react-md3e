import {chromium,firefox,webkit} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir='test-results/ui-review/2026-11-28/card-content';const url='http://127.0.0.1:6206/'+dir+'/harness-v2.html';
const results=[];const load=async(p)=>{await p.goto(url);await p.locator('[data-harness-version="cc-v2"]').waitFor();await p.evaluate(async()=>{await document.fonts.ready});};
const measure=async(p,selector)=>p.locator(selector).evaluate(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return {font:s.font,letterSpacing:s.letterSpacing,fontSize:s.fontSize,width:r.width,height:r.height,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,rangeWidth:[...n.querySelectorAll('p')].map(c=>{const r=document.createRange();r.selectNodeContents(c);return Math.max(...[...r.getClientRects()].map(a=>a.width))})}});
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
 const env={...process.env};if(name==='firefox')env.CFFIXED_USER_HOME='/private/tmp/react-md3e-qa-firefox-card-content';
 const b=await engine.launch({env});const c=await b.newContext({viewport:{width:1000,height:850}});const p=await c.newPage();await load(p);
 const normal=await measure(p,'#narrow-content'),native=await measure(p,'#native-narrow-content');
 const row={browser:name,version:b.version(),normal,native,normalPass:normal.scrollWidth<=normal.clientWidth+1&&Math.abs(normal.height-native.height)<=.5&&normal.font===native.font&&normal.letterSpacing===native.letterSpacing};
 await p.locator('#narrow-card').screenshot({path:join(dir,'images',`${name}-v2-narrow.png`)});
 await p.locator('#size').click();await p.locator('#theme').click();await p.locator('#direction').click();await p.setViewportSize({width:320,height:700});
 row.enlarged=await measure(p,'#narrow-content');row.enlargedNative=await measure(p,'#native-narrow-content');row.page=await p.evaluate(()=>({innerWidth,scrollWidth:document.documentElement.scrollWidth,marker:document.querySelector('[data-harness-version]').dataset.harnessVersion}));
 row.enlargedPass=row.enlarged.fontSize==='32px'&&row.enlargedNative.fontSize==='32px'&&row.enlarged.font===row.enlargedNative.font&&row.enlarged.letterSpacing===row.enlargedNative.letterSpacing&&row.enlarged.scrollWidth<=row.enlarged.clientWidth+1&&Math.abs(row.enlarged.height-row.enlargedNative.height)<=.5&&row.page.innerWidth===320&&row.page.scrollWidth<=321;
 await p.locator('#rtl-card').screenshot({path:join(dir,'images',`${name}-v2-rtl-dark-enlarged.png`)});await p.locator('#base-card').screenshot({path:join(dir,'images',`${name}-v2-compact-dark-enlarged.png`)});
 await c.close();row.motion=[];
 for(const reducedMotion of ['no-preference','reduce']){
  const md=join(dir,'raw',`${name}-v2-${reducedMotion}`);await mkdir(md,{recursive:true});const mc=await b.newContext({viewport:{width:1000,height:850},reducedMotion,recordVideo:{dir:md,size:{width:1000,height:850}}});const mp=await mc.newPage();await load(mp);await mp.locator('#grow').scrollIntoViewIfNeeded();
  const m=await recordMotion(mp,{card:'#dynamic-card',content:'#dynamic-content',actions:'#dynamic-actions'});await mp.locator('#grow').click();await mp.waitForTimeout(250);await mp.locator('#grow').click();await mp.waitForTimeout(250);await mp.setViewportSize({width:320,height:700});await mp.waitForTimeout(200);await mp.setViewportSize({width:1000,height:850});await mp.waitForTimeout(200);
  const data=await m.stop({outputDir:md,outputPath:n=>join(md,n),attach:async()=>{}},'dynamic-layout');const a=analyzeSpatialConstraints(data,[{id:'CC-07-containment',kind:'containment',target:'content',boundary:'card'},{id:'CC-07-sibling-gap',kind:'gap',target:'content',other:'actions',axis:'y',min:0,max:0}],{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});const video=mp.video();await mc.close();row.motion.push({reducedMotion,...a,frames:data.frames.length,video:await video.path()});
 }
 results.push(row);console.log(JSON.stringify(row));await b.close();
}
await writeFile(join(dir,'raw','v2-results.json'),JSON.stringify(results,null,2));
