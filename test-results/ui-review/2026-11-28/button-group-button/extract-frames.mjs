import { readFile,writeFile,mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const dir='test-results/ui-review/2026-11-28/button-group-button';const results=JSON.parse(await readFile(dir+'/motion-results.json','utf8'));const manifest=[];const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1011/ffmpeg-mac';await mkdir(dir+'/artifacts/native-frames',{recursive:true});
for(const run of results.runs){
 const cases=run.name==='chromium-expressive-normal'?[[0,50],[0,130],[0,300],[1,100],[1,300],[2,80],[2,300],[3,80],[3,220],[3,280],[3,340],[3,420]]:run.name==='chromium-standard-normal'?[[0,100],[0,300],[1,100],[3,220],[3,280],[3,340]]:run.reduced?[[0,100],[1,100],[2,100],[3,100]]:[[0,100],[1,100],[2,100],[3,260]];
 for(const [eventIndex,deltaMs]of cases){const event=run.events[eventIndex];const time=(event.videoWallOffsetMs+deltaMs)/1000;const path=dir+`/artifacts/native-frames/${run.name}-${event.type}-${deltaMs}.png`;execFileSync(ffmpeg,['-y','-loglevel','error','-ss',String(time),'-i',run.video,'-frames:v','1',path]);manifest.push({run:run.name,event:event.type,deltaMs,videoTimeSeconds:time,path,sourceVideo:run.video});}
}
await writeFile(dir+'/native-frame-manifest.json',JSON.stringify({generatedAt:new Date().toISOString(),timing:'Wall-clock offset from page creation; video starts within browser recording lifecycle, so frames are not asserted synchronized to exact rAF timestamps.',frames:manifest},null,2));console.log(JSON.stringify({frames:manifest.length}));
