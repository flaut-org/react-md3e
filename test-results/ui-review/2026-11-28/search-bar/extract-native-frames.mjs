import {readFile,writeFile} from 'node:fs/promises';
import{execFileSync}from'node:child_process';
import{fileURLToPath}from'node:url';
const dir=fileURLToPath(new URL('./artifacts/',import.meta.url));
const data=JSON.parse(await readFile(new URL('./artifacts/motion-native-v1.json',import.meta.url),'utf8'));
const frames=[];
for(const row of data.runs){
 const offsets=row.preference==='no-preference'?[-0.04,0.06,0.14,0.28]:[0.1];
 for(const offset of offsets){const second=Math.max(0,row.focusVideoSecond+offset);const name=`${row.label}-native-${offset<0?'before':Math.round(offset*1000)}.png`;execFileSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-loglevel','error','-ss',second.toFixed(3),'-i',row.videoPath,'-frames:v','1',`${dir}${name}`]);frames.push({label:row.label,videoPath:row.videoPath,second,offset,frame:`artifacts/${name}`});}
}
await writeFile(new URL('./artifacts/native-frames-index.json',import.meta.url),JSON.stringify(frames,null,2));console.log(JSON.stringify(frames,null,2));
