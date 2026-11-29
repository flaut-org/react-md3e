import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
const dir=new URL('./',import.meta.url).pathname;
const manifest=JSON.parse(await readFile(`${dir}native-frames-v1/manifest.json`,'utf8'));
const times=[.50,.62,.74,.86,1.10,1.58,1.66,1.74];
for(const engine of ['chromium','firefox','webkit']){
 const labels=[...new Set(manifest.filter(x=>x.label.startsWith(engine+'-')).map(x=>x.label))];
 const overlays=[];let texts='';
 for(const [row,label]of labels.entries()){
  const y=row*270+40;texts+=`<text x="8" y="${y+12}">${label}</text>`;
  for(const [col,time]of times.entries()){
   const file=manifest.find(x=>x.label===label&&x.time===time);const meta=await sharp(`${dir}${file.path}`).metadata();
   overlays.push({input:await sharp(`${dir}${file.path}`).extract({left:0,top:0,width:meta.width,height:Math.min(meta.height,360)}).resize({width:236,height:222,fit:'inside'}).toBuffer(),left:col*240+2,top:y+32});
   texts+=`<text x="${col*240+4}" y="${y+28}">${time.toFixed(2)}s</text>`;
  }
 }
 const svg=Buffer.from(`<svg width="1920" height="1140" xmlns="http://www.w3.org/2000/svg"><style>text{font-family:Arial;font-size:12px;fill:#111}</style><text x="8" y="18">${engine}: native 25fps video frames, top 360px crops. Columns use video seconds; no clock fixture or screenshots during recording.</text>${texts}</svg>`);
 await sharp({create:{width:1920,height:1140,channels:3,background:'#fff'}}).composite([...overlays,{input:svg,left:0,top:0}]).png().toFile(`${dir}native-frames-v1/${engine}-contact.png`);
}
