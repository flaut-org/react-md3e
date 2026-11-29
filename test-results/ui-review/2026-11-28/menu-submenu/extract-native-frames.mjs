import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const dir=fileURLToPath(new URL('./',import.meta.url));const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const sources=[['normal-targeted','motion-analysis-v2.json'],['reduced','motion-analysis-v1.json'],['standard-targeted','motion-analysis-standard.json']];
const meta=[];
for(const[label,file]of sources){
 const all=JSON.parse(await readFile(dir+file,'utf8'));const row=label==='reduced'?all.find(x=>x.reduced):all[0];
 const probe=spawnSync(ffmpeg,['-hide_banner','-i',row.video],{encoding:'utf8'});meta.push({label,video:row.video.replace(fileURLToPath(new URL('../../../../',import.meta.url)),''),probe:probe.stderr});
 const start=row.phases[0].actionAt/1000;
 const times=label==='reduced'?[start-.08,start+.04,start+.16]:[start-.08,start+.02,start+.06,start+.1,start+.16,start+.3];
 await mkdir(`${dir}artifacts/native-frames`,{recursive:true});
 for(let i=0;i<times.length;i++){
 const out=`${dir}artifacts/native-frames/${label}-${i}.png`;
 const r=spawnSync(ffmpeg,['-y','-hide_banner','-loglevel','error','-ss',String(times[i]),'-i',row.video,'-frames:v','1',out],{encoding:'utf8'});
 meta.push({label,index:i,seekSeconds:times[i],exit:r.status,stderr:r.stderr,frame:out.slice(dir.length)});
 }
}
await writeFile(`${dir}native-frame-metadata.json`,JSON.stringify(meta,null,2));console.log(meta.filter(x=>x.frame));
