import {readFile,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const dir=path.resolve('test-results/ui-review/2026-11-28/collapsible');await mkdir(path.join(dir,'native-frames'),{recursive:true});const data=JSON.parse(await readFile(path.join(dir,'raw','motion-summary.json'),'utf8'));const groups=new Map();
for(const r of data.runs.filter((r)=>!r.reduced)){const key=`${r.engine}-${r.scheme}`;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);}
try{const clean=JSON.parse(await readFile(path.join(dir,'raw','webkit-motion-clean-summary.json'),'utf8'));groups.set('webkit-standard-clean',clean.runs);}catch{}
const manifest=[];
for(const [key,runs] of groups){const frames=[];for(const run of runs){const offsets=run.direction==='open'?[0.03,0.10,0.18,0.30]:run.direction==='close'?[0.08,0.18]:[0.10,0.25,0.40];for(const delta of offsets){const time=run.actionVideoOffset+delta;const name=`${key}-${run.direction}-${String(Math.round(delta*1000)).padStart(3,'0')}.png`;const target=path.join(dir,'native-frames',name);const result=spawnSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-ss',time.toFixed(3),'-i',path.join(dir,run.video),'-frames:v','1',target],{encoding:'utf8'});if(result.status!==0)throw new Error(result.stderr);frames.push({name,time,relativeActionMs:Math.round(delta*1000),direction:run.direction});}}manifest.push({key,frames});}
await writeFile(path.join(dir,'native-frames','manifest.json'),JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest.map((x)=>({key:x.key,frames:x.frames.length}))));
