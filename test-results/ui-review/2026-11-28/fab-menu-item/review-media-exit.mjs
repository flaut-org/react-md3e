import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const origin = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/';
const browser = await chromium.launch({ headless:true });
const page = await browser.newPage({ viewport:{width:1200,height:1400} });
await page.goto(origin+'review-media.html');
const analysis = JSON.parse(await readFile(path.join(dir,'motion-analysis-v2.json')));
const media=[];
for(const row of analysis.scenarios) {
  const file = `images/native-exit-${row.id}.png`;
  const metadata = await page.evaluate(async ({src})=>{
    document.body.replaceChildren();
    const video=document.createElement('video');video.src=src;video.muted=true;video.preload='auto';document.body.append(video);await new Promise((res,rej)=>{video.onloadedmetadata=res;video.onerror=()=>rej(new Error('video decode'));});
    if(!Number.isFinite(video.duration)){video.currentTime=1e6;await new Promise(res=>video.onseeked=res);}
    const canvas=document.createElement('canvas');canvas.width=1120;canvas.height=1280;const g=canvas.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,canvas.width,canvas.height);document.body.replaceChildren(canvas);
    const times=[];for(let i=0;i<16;i++){const t=1.24+i*0.08;video.currentTime=Math.min(t,video.duration-0.01);await new Promise(res=>video.onseeked=res);const x=(i%4)*280;const y=Math.floor(i/4)*320;g.drawImage(video,610,180,414,560,x,y,280,294);g.fillStyle='#000';g.font='14px Arial';g.fillText(`native seek ${t.toFixed(2)}s`,x+4,y+312);times.push({requested:t,actual:video.currentTime});}
    return {duration:video.duration,width:video.videoWidth,height:video.videoHeight,times};
  },{src:origin+row.video});
  await page.screenshot({path:path.join(dir,file),clip:{x:0,y:0,width:1120,height:1280}});
  media.push({id:row.id,video:row.video,sheet:file,...metadata});
}
const files=['chromium-theme-0.png','chromium-theme-1.png','chromium-theme-2.png','firefox-theme-0.png','firefox-theme-1.png','firefox-theme-2.png','webkit-theme-0.png','webkit-theme-1.png','webkit-theme-2.png'];
await page.evaluate(async ({origin,files})=>{document.body.replaceChildren();const c=document.createElement('canvas');c.width=1140;c.height=900;document.body.append(c);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);for(let i=0;i<files.length;i++){const im=new Image();im.src=origin+'images/'+files[i];await im.decode();const x=i%3*380,y=Math.floor(i/3)*300;g.drawImage(im,740,450,284,250,x,y,380,270);g.fillStyle='#000';g.font='14px Arial';g.fillText(files[i],x+4,y+289);}}, {origin,files});
await page.screenshot({path:path.join(dir,'images/theme-contact-sheet.png'),clip:{x:0,y:0,width:1140,height:900}});
// Difference controls compare unchanged screenshots; no product CSS is changed here.
const differences=[];
for(const name of ['chromium','firefox','webkit']){
  const result=await page.evaluate(async({origin,name})=>{const load=async(s)=>{const im=new Image();im.src=origin+'images/'+s;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);return g.getImageData(0,0,c.width,c.height).data;};const a=await load(name+'-corner-control-default.png'),b=await load(name+'-corner-overflow-visible-diagnostic.png');const points=[];for(let y=30;y<80;y++){for(let x=60;x<285;x++){const i=(y*320+x)*4;if(Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))>20){points.push({x,y,before:[...a.slice(i,i+3)],after:[...b.slice(i,i+3)]});}}}return{differentPixels:points.length,first:points.slice(0,15),extent:points.length?{minX:Math.min(...points.map(p=>p.x)),maxX:Math.max(...points.map(p=>p.x)),minY:Math.min(...points.map(p=>p.y)),maxY:Math.max(...points.map(p=>p.y))}:null};},{origin,name});differences.push({browser:name,...result});
}
await writeFile(path.join(dir,'media-review-exit.json'),JSON.stringify({at:new Date().toISOString(),media,themeSheet:'images/theme-contact-sheet.png',cornerDifferences:differences},null,2));
await browser.close();console.log(JSON.stringify({media:media.map(m=>({id:m.id,duration:m.duration,sheet:m.sheet})),cornerDifferences:differences}));
