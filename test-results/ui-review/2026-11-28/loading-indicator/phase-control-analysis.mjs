import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const positions=[0,.14,.29,.43,.57,.71,.83,1],angles=[0,154,309,463,617,771,926,1080];
const bez=(t,a,b)=>3*(1-t)**2*t*a+3*(1-t)*t*t*b+t*t*t;
function easing(x){let lo=0,hi=1;for(let i=0;i<45;i++){const t=(lo+hi)/2;if(bez(t,.34,.34)<x)lo=t;else hi=t;}return bez((lo+hi)/2,.88,1);}
function expected(phase){const i=positions.findLastIndex(p=>p<=phase);return angles[i]+(angles[i+1]-angles[i])*easing((phase-positions[i])/(positions[i+1]-positions[i]));}
const delta=(a,b)=>((a-b+180)%360+360)%360-180;
const raw=JSON.parse(await readFile(path.join(dir,'supplement-results.json'),'utf8')).webkitPhaseControl;
const rows=raw.map(p=>({...p,error:Math.abs(delta(p.inner,expected(((p.outer%360)+360)%360/360)))}));
const out={analyzedAt:new Date().toISOString(),count:rows.length,maxError:Math.max(...rows.map(p=>p.error)),overTolerance:rows.filter(p=>p.error>.5),maxErrorOuterReadFirst:Math.max(...rows.filter(p=>!p.reverseReadOrder).map(p=>p.error)),maxErrorInnerReadFirst:Math.max(...rows.filter(p=>p.reverseReadOrder).map(p=>p.error)),timingMismatchSamples:rows.filter(p=>p.timings[0].currentTime!==p.timings[1].currentTime).length,highestErrors:rows.toSorted((a,b)=>b.error-a.error).slice(0,5)};
await writeFile(path.join(dir,'phase-control-analysis.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2));
