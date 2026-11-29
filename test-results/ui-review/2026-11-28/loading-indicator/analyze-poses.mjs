import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),results=[];
const positions=[0,.14,.29,.43,.57,.71,.83,1],angles=[0,154,309,463,617,771,926,1080];
const bez=(t,a,b)=>3*(1-t)**2*t*a+3*(1-t)*t*t*b+t*t*t;
function easing(x){let lo=0,hi=1;for(let i=0;i<45;i++){const t=(lo+hi)/2;if(bez(t,.34,.34)<x)lo=t;else hi=t;}return bez((lo+hi)/2,.88,1);}
function expected(phase){const i=positions.findLastIndex(p=>p<=phase);if(i===7)return1080;return angles[i]+(angles[i+1]-angles[i])*easing((phase-positions[i])/(positions[i+1]-positions[i]));}
const delta=(a,b)=>((a-b+180)%360+360)%360-180;
for(const name of ['chromium','firefox','webkit']){
 const geometry=JSON.parse(await readFile(path.join(dir,`${name}-normal-motion.json`),'utf8'));
 const all=JSON.parse(await readFile(path.join(dir,`${name}-poses.json`),'utf8'));
 const poses=all.filter(p=>p.t>=geometry.frames[0].time&&p.t<=geometry.frames.at(-1).time);
 const deltas=poses.slice(1).map((p,i)=>delta(p.outer,poses[i].outer)+delta(p.inner,poses[i].inner));
 const errors=poses.map(p=>Math.abs(delta(p.inner,expected(((p.outer%360)+360)%360/360))));
 const gaps=poses.slice(1).map((p,i)=>p.t-poses[i].t);
 results.push({name,method:'Original raw poses retained. Analysis restricted to paired geometry recording interval: supplemental sampler continued while shared recorder serialized/wrote after stop.',rawCount:all.length,pairedCount:poses.length,spanMs:poses.at(-1).t-poses[0].t,maxPoseGapMs:Math.max(...gaps),minForwardDelta:Math.min(...deltas),maxForwardDelta:Math.max(...deltas),unwrappedDegrees:deltas.reduce((a,b)=>a+b,0),distinctClips:new Set(poses.map(p=>p.clip)).size,maxInnerReferenceErrorDegrees:Math.max(...errors),rmsInnerReferenceErrorDegrees:Math.sqrt(errors.reduce((a,b)=>a+b*b,0)/errors.length),angularReferenceTolerance:.5,exceptions:'Unpaired sampler tail excluded from synchronized comparison, not deleted.'});
}
await writeFile(path.join(dir,'pose-analysis.json'),JSON.stringify({analyzedAt:new Date().toISOString(),results},null,2));console.log(JSON.stringify(results,null,2));
