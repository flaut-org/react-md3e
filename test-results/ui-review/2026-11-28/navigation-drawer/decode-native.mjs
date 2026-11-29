import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const dir=new URL('./',import.meta.url).pathname;
const data=JSON.parse(await readFile(`${dir}motion-v1.json`,'utf8'));
const times=[.50,.62,.74,.86,1.10,1.58,1.66,1.74];
await mkdir(`${dir}native-frames-v1`,{recursive:true});
const manifest=[];
for(const item of data.cases){for(const time of times){const path=`${dir}native-frames-v1/${item.label}-${time.toFixed(2)}.png`;const result=spawnSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-v','error','-ss',String(time),'-i',item.video,'-frames:v','1','-y',path],{encoding:'utf8'});manifest.push({label:item.label,time,path:path.replace(dir,''),status:result.status,error:result.stderr||undefined});}}
await writeFile(`${dir}native-frames-v1/manifest.json`,JSON.stringify(manifest,null,2));
