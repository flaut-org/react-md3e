import sharp from 'sharp';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {join,relative} from 'node:path';
const dir='test-results/ui-review/2026-11-28/card-content';await mkdir(join(dir,'native-frames'),{recursive:true});const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const rows=JSON.parse(await readFile(join(dir,'raw','v2-results.json'),'utf8'));
const originals=JSON.parse(await readFile(join(dir,'raw','results.json'),'utf8'));const frameRecords=[];
async function frame(file,name,time){const path=join(dir,'native-frames',`${name}-${String(time).replace('.','_')}.png`);const r=spawnSync(ff,['-hide_banner','-loglevel','error','-ss',String(time),'-i',file,'-frames:v','1','-y',path],{encoding:'utf8'});if(r.status!==0)throw new Error(r.stderr);frameRecords.push({path,time,video:relative(process.cwd(),file),label:name+' @'+time+'s'});return path;}
for(const row of rows){for(const m of row.motion){for(const t of [.65,1.05,1.55])await frame(m.video,`${row.browser}-v2-${m.reducedMotion}`,t);}}
for(const row of originals){for(const reduced of ['no-preference','reduce']){const video=row.motion.find(m=>m.scenario==='hover-layout'&&m.reducedMotion===reduced).video;const times=row.browser==='webkit'?[1.35,1.65,1.95]:[1.15,1.35,1.55];for(const t of times)await frame(video,`${row.browser}-nested-${reduced}`,t);}}
async function sheet(items,file,cols=3,w=480,h=425){const composites=[];for(let i=0;i<items.length;i++){const x=(i%cols)*w,y=Math.floor(i/cols)*(h+26);const label=Buffer.from(`<svg width="${w}" height="26"><rect width="100%" height="100%" fill="white"/><text x="8" y="19" font-family="sans-serif" font-size="14">${items[i].label}</text></svg>`);const img=await sharp(items[i].path).resize({width:w,height:h,fit:'contain',background:'#e8e8e8'}).png().toBuffer();composites.push({input:label,left:x,top:y},{input:img,left:x,top:y+26});}await sharp({create:{width:w*cols,height:Math.ceil(items.length/cols)*(h+26),channels:3,background:'#ddd'}}).composite(composites).png().toFile(file);}
await sheet(frameRecords.filter(r=>r.label.includes('-v2-')),join(dir,'images','native-dynamic-contact.png'));
await sheet(frameRecords.filter(r=>r.label.includes('-nested-')),join(dir,'images','native-nested-contact.png'));
const staticItems=[];for(const browser of ['chromium','firefox','webkit'])for(const suffix of ['ordinary','v2-compact-dark-enlarged','v2-rtl-dark-enlarged'])staticItems.push({path:join(dir,'images',`${browser}-${suffix}.png`),label:`${browser} ${suffix}`});
await sheet(staticItems,join(dir,'images','cross-engine-contact.png'),3,480,720);
await writeFile(join(dir,'native-frame-index.json'),JSON.stringify(frameRecords,null,2));console.log(JSON.stringify({frames:frameRecords.length,sheets:3}));
