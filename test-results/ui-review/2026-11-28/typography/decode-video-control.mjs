import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1280,height:900}});
await page.setContent('<html><body style="margin:0"><video muted style="display:none"></video><canvas width="1280" height="900"></canvas></body></html>');
await page.locator('video').evaluate(async v=>{v.src='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/video-chromium/page@d6706e999d131ab9f01984eb0b11bd86.webm';await new Promise((resolve,reject)=>{v.onloadeddata=resolve;v.onerror=reject;});});
const frames=[];
for(const t of [.5,2.5,3.5]) {
  const state=await page.locator('video').evaluate(async(v,t)=>{v.currentTime=t;await new Promise(resolve=>v.addEventListener('seeked',resolve,{once:true}));const c=document.querySelector('canvas');c.getContext('2d').drawImage(v,0,0);return {currentTime:v.currentTime,readyState:v.readyState,width:v.videoWidth,height:v.videoHeight};},t);
  const filename=`decoded-native-${t.toFixed(1)}s.png`;
  await page.locator('canvas').screenshot({path:new URL(filename,import.meta.url).pathname});
  frames.push({requestedTime:t,...state,file:filename});
}
await writeFile(new URL('decoded-native-video-control.json',import.meta.url),JSON.stringify({frames,note:'Canvas directly copies native decoded video frames, removing HTML video player spinner/controls seen in first review captures.'},null,2));
await browser.close();
console.log(JSON.stringify(frames));
