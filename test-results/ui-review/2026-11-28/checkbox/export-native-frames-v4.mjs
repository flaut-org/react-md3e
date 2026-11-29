import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
const out=resolve('test-results/ui-review/2026-11-28/checkbox');
const data=JSON.parse(await readFile(resolve(out,'motion-v3-results.json'),'utf8'));
const logs=[];
for(const r of data.runs.filter(r=>r.key==='chromium-true')){
 const dir=resolve(out,'v3-native-frames-'+r.key);await mkdir(dir,{recursive:true});const crop=`crop=290:80:${Math.floor(r.rootRect.x-10)}:${Math.floor(r.rootRect.y-10)}`;
 try{execFileSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-i',r.video,'-vf',crop,'-frames:v','60',resolve(dir,'frame-%03d.png')],{encoding:'utf8',stdio:['ignore','pipe','pipe']});const frames=(await readdir(dir)).filter(f=>f.endsWith('.png')).sort();let html=`<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;font:12px sans-serif;background:white}.grid{display:grid;grid-template-columns:repeat(5,290px)}figure{margin:0}figcaption{height:20px}</style></head><body><h1>${r.key} native25fps frames</h1><div class="grid">`;html+=frames.map((f,i)=>`<figure><figcaption>frame${i+1} ~${(i*.04).toFixed(2)}s</figcaption><img src="./v3-native-frames-${r.key}/${f}" width="290" height="80"/></figure>`).join('');html+='</div></body></html>';await writeFile(resolve(out,'v3-native-'+r.key+'.html'),html);logs.push({key:r.key,count:frames.length,crop,video:r.video});}catch(e){logs.push({key:r.key,error:e.stderr?.toString()||e.message});}
}
await writeFile(resolve(out,'native-frame-export-v4.json'),JSON.stringify(logs,null,2));console.log(JSON.stringify(logs,null,2));
