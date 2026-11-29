import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const exec=promisify(execFile);const dir='test-results/ui-review/2026-11-28/navigation-bar';const raw=JSON.parse(await readFile(dir+'/raw-results-v1.json','utf8'));const manifest=[];
await mkdir(dir+'/artifacts/native-frames',{recursive:true});
for(const b of raw.browsers){for(const video of b.motion.filter(x=>x.video)){
 const mode=video.reduced?'reduced':'normal';for(const t of [.95,1.03,1.11,1.19,1.27,1.35,1.51,1.75,3.20,3.28,3.36,3.44,3.52,3.60,3.76,4.00]){
  const dest=`${dir}/artifacts/native-frames/${b.name}-${mode}-${t.toFixed(2)}.png`;
  try{await exec('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-ss',String(t),'-i',video.video,'-frames:v','1',dest,'-loglevel','error']);manifest.push({browser:b.name,mode,time:t,video:video.video,path:dest})}catch(error){manifest.push({browser:b.name,mode,time:t,error:String(error)})}
 }}
}
await writeFile(dir+'/native-frames-manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify({frames:manifest.length,errors:manifest.filter(x=>x.error).length}));
