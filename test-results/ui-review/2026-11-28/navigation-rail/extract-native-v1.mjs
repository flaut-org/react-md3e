import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const run=promisify(execFile),dir='test-results/ui-review/2026-11-28/navigation-rail',dst=dir+'/artifacts/native-v1';await mkdir(dst,{recursive:true});
const d=JSON.parse(await readFile(dir+'/deep-v1-results.json','utf8')),f=JSON.parse(await readFile(dir+'/followup-v1-results.json','utf8'));const manifest=[];
async function extract(video,tag,times,group){for(let i=0;i<times.length;i++){const t=times[i],p=`${dst}/${tag}-${i}.png`;await run('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1011/ffmpeg-mac',['-hide_banner','-loglevel','error','-y','-ss',String(t),'-i',video,'-frames:v','1',p]);manifest.push({path:p,label:`${tag} | requested video ${t.toFixed(3)}s`,group,index:i});}}
for(const r of d.motion.filter(r=>r.reduced==='no-preference'&&r.scheme==='expressive'))await extract(r.video,r.tag,[0, .04,.08,.12,.16,.20,.24,.28,.32,.36,.40,.44].map(t=>r.inputAtVideoMs/1000+t),r.modal?'modal-normal-'+r.name:'standard-normal-'+r.name);
for(const r of d.motion.filter(r=>r.reduced==='reduce'&&['chromium','webkit'].includes(r.name)))await extract(r.video,r.tag,[.04,.16,.6].map(t=>r.inputAtVideoMs/1000+t),'reduced');
for(const r of d.touch)await extract(r.video,r.tag,[1.10,1.30,1.50,1.80],'touch');
for(const r of f.filter(r=>r.video))await extract(r.video,'intrinsic-'+r.name,[.0,.04,.08,.12,.16,.24,.32,.56].map(t=>r.inputAtVideoMs/1000+t),'intrinsic');
await writeFile(dst+'/manifest.json',JSON.stringify({generatedAt:new Date().toISOString(),note:'Native video frame seeks without clock alteration; requested offsets are approximate, not sub-frame event synchronization. Full unmodified extracted frames retained; sheets resize only for inspection.',frames:manifest},null,2));console.log(manifest.length+' native frames extracted');
