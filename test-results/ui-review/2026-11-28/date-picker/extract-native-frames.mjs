import { execFileSync } from 'node:child_process';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const out=path.join(dir,'native-frames');await mkdir(out,{recursive:true});
const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1011/ffmpeg-mac';
const index=[];
for(const type of ['normal','reduced']){
  const timeline=JSON.parse(await readFile(path.join(dir,'motion-clean',`${type}-video-timeline.json`),'utf8'));
  for(const second of [.48,.56,.64,.72,.88,1.05,1.72,1.88,3.18,3.38]){
    const name=`${type}-${second.toFixed(2)}.png`;
    execFileSync(ff,['-y','-ss',String(second),'-i',timeline.videoPath,'-frames:v','1',path.join(out,name)],{stdio:'pipe'});
    index.push({file:`native-frames/${name}`,source:timeline.videoPath,seekSeconds:second,note:'Native recorded video frame; no animation/style/clock modification. Video origin includes page startup, not exact rAF timestamp synchronization.'});
  }
}
await writeFile(path.join(out,'index.json'),JSON.stringify(index,null,2));
console.log(index.length);
