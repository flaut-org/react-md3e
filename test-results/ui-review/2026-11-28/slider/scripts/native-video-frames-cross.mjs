import {chromium} from '@playwright/test';
import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/slider';
const runs=JSON.parse(await readFile(`${dir}/raw/cross-motion-summary.json`)).filter(r=>r.tag.endsWith('no-preference'));
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1200,height:1100}});
const info=[];
await writeFile(`${dir}/native-video-review-cross.html`,'<!doctype html><html><head><title>Native Slider video frame review</title></head><body style="margin:0;font:14px sans-serif"><main id="frames"></main></body></html>');
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/slider/native-video-review-cross.html');
for(const run of runs){
  const videoUrl='http://127.0.0.1:6206/'+run.video.slice(run.video.indexOf('test-results/'));
  const times=[.35,.40,.44,.48,.52,.56,.62,.72,.85,.96,1.10,1.24];
  const data=await page.evaluate(async({videoUrl,times,tag})=>{
    const section=document.createElement('section');section.style.cssText='display:grid;grid-template-columns:repeat(4,280px);gap:8px;margin-bottom:14px';document.querySelector('#frames').append(section);
    const video=document.createElement('video');video.muted=true;video.preload='auto';video.src=videoUrl;await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=reject;});
    const metadata={tag,width:video.videoWidth,height:video.videoHeight,duration:video.duration,times:[]};
    for(const time of times){video.currentTime=time;await new Promise(resolve=>{video.onseeked=resolve;});const figure=document.createElement('div');const caption=document.createElement('div');caption.textContent=`${tag} t=${time.toFixed(2)}s`;const canvas=document.createElement('canvas');canvas.width=560;canvas.height=200;canvas.style.width='280px';canvas.style.height='100px';canvas.getContext('2d').drawImage(video,20,170,560,200,0,0,560,200);figure.append(caption,canvas);section.append(figure);metadata.times.push({requested:time,actual:video.currentTime});}
    return metadata;
  },{videoUrl,times,tag:run.tag});info.push(data);
}
await page.screenshot({path:`${dir}/images/native-motion-contact-cross.png`,fullPage:true});await writeFile(`${dir}/raw/native-video-frame-metadata-cross.json`,JSON.stringify(info,null,2));await browser.close();console.log(info);
