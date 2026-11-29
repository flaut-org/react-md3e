import sharp from 'sharp';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const dir=new URL('./',import.meta.url).pathname;
const all=JSON.parse(await readFile(`${dir}motion-v1.json`,'utf8'));
await mkdir(`${dir}native-frames-v2`,{recursive:true});const manifest=[];
for(const c of all.cases){
 const meta=spawnSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-i',c.video],{encoding:'utf8'}).stderr;
 const created=meta.match(/creation_time\s*:\s*([^\s]+)/)?.[1];const offset=(Date.parse(c.startedAt)-Date.parse(created))/1000;
 const open=c.final.log.find(x=>x.type==='openChange'&&x.data.next).time/1000+offset;
 const exit=c.final.log.find(x=>x.type==='close').time/1000+offset;
 const inputs=[['entry-early',open+.04],['entry-mid',open+.12],['entry-late',open+.25],['open',open+.6],['exit-early',exit+.02],['exit-mid',exit+.08],['exit-late',exit+.16],['closed',exit+.35]];
 for(const [phase,time]of inputs){const file=`${c.label}-${phase}.png`;const result=spawnSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-v','error','-ss',String(time),'-i',c.video,'-frames:v','1','-y',`${dir}native-frames-v2/${file}`],{encoding:'utf8'});manifest.push({label:c.label,phase,time,offset,creationTime:created,startedAt:c.startedAt,file,status:result.status,error:result.stderr||undefined});}
}
await writeFile(`${dir}native-frames-v2/manifest.json`,JSON.stringify(manifest,null,2));
for(const engine of ['chromium','firefox','webkit']){const labels=[...new Set(manifest.filter(x=>x.label.startsWith(engine+'-')).map(x=>x.label))];const overlays=[];let texts='';
for(const [row,label]of labels.entries()){const y=row*270+40;texts+=`<text x="8" y="${y+12}">${label}</text>`;const files=manifest.filter(x=>x.label===label);
 for(const [col,item]of files.entries()){const path=`${dir}native-frames-v2/${item.file}`;const meta=await sharp(path).metadata();overlays.push({input:await sharp(path).extract({left:0,top:0,width:meta.width,height:Math.min(meta.height,360)}).resize({width:236,height:222,fit:'inside'}).toBuffer(),left:col*240+2,top:y+32});texts+=`<text x="${col*240+4}" y="${y+28}">${item.phase} ${item.time.toFixed(2)}s</text>`;}}
const svg=Buffer.from(`<svg width="1920" height="1140" xmlns="http://www.w3.org/2000/svg"><style>text{font-family:Arial;font-size:12px;fill:#111}</style><text x="8" y="18">${engine}: native 25fps frames, top 360px crop. Approximate input alignment from video creation/navigation start; no exact kinetic parity claim.</text>${texts}</svg>`);await sharp({create:{width:1920,height:1140,channels:3,background:'#fff'}}).composite([...overlays,{input:svg,left:0,top:0}]).png().toFile(`${dir}native-frames-v2/${engine}-entry-exit-contact.png`);}
