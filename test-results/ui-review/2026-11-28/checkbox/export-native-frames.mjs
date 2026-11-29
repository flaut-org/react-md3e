import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
const out=resolve('test-results/ui-review/2026-11-28/checkbox');
const data=JSON.parse(await readFile(resolve(out,'motion-v1-results.json'),'utf8'));
const logs=[];
for(const r of data.runs){
 const filename=resolve(out,'native-'+r.key+'.png');
 const crop=`fps=10,crop=290:80:${Math.floor(r.rootRect.x-10)}:${Math.floor(r.rootRect.y-10)},tile=5x6`;
 try { const result=execFileSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-i',r.video,'-vf',crop,'-frames:v','1',filename],{encoding:'utf8',stdio:['ignore','pipe','pipe']});logs.push({key:r.key,filename,filter:crop,result}); }catch(e){logs.push({key:r.key,error:e.stderr?.toString()||e.message});}
}
await writeFile(resolve(out,'native-frame-export.json'),JSON.stringify(logs,null,2));console.log(JSON.stringify(logs,null,2));
