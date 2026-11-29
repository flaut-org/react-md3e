import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const out=path.dirname(new URL(import.meta.url).pathname);
const r=JSON.parse(await readFile(`${out}/motion-touch-next-v1-results.json`,'utf8'));
const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const frames=[];
for(const motion of r.motion){
 const label=motion.reducedMotion==='reduce'?'reduced':'normal';
 for(const seconds of label==='normal'?[.72,.80,.90,1.0,1.15,1.40]:[.72,.80,1.0]){
 const target=`motion/native-${label}-${String(Math.round(seconds*1000)).padStart(4,'0')}.png`;
 execFileSync(ff,['-y','-ss',String(seconds),'-i',`${out}/${motion.video}`,'-frames:v','1',`${out}/${target}`],{stdio:['ignore','ignore','pipe']});
 frames.push({video:motion.video,seconds,frame:target});
 }
}
await writeFile(`${out}/native-frame-index.json`,JSON.stringify({extractedAt:new Date().toISOString(),frames},null,2));
console.log(JSON.stringify(frames));
