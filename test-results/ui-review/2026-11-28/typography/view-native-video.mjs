import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1280,height:960}});
await page.setContent('<html lang="en"><head><title>Native video evidence</title></head><body style="margin:0;background:white"><video width="1280" height="900" muted controls></video></body></html>');
await page.locator('video').evaluate(async(video)=>{
  video.src='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/video-chromium/page@d6706e999d131ab9f01984eb0b11bd86.webm';
  await new Promise((resolve,reject)=>{video.addEventListener('loadedmetadata',resolve,{once:true});video.addEventListener('error',reject,{once:true});});
});
const duration=await page.locator('video').evaluate(v=>v.duration);
const frames=[];
for(const seconds of [.5,2.5,3.5,4.5,5.5]) {
  if(seconds>=duration) continue;
  await page.locator('video').evaluate(async(video,t)=>{video.currentTime=t;await new Promise(resolve=>video.addEventListener('seeked',resolve,{once:true}));},seconds);
  const name=`native-chromium-${seconds.toFixed(1)}s.png`;
  await page.locator('video').screenshot({path:new URL(name,import.meta.url).pathname});
  frames.push({seconds,file:name});
}
await writeFile(new URL('native-video-review.json',import.meta.url),JSON.stringify({video:'video-chromium/page@d6706e999d131ab9f01984eb0b11bd86.webm',duration,frames,note:'Frames decoded by native Chromium HTMLVideoElement. Playwright bundled ffmpeg extraction failed due unavailable filters; original failure retained in report.'},null,2));
await browser.close();
console.log(JSON.stringify({duration,frames}));
