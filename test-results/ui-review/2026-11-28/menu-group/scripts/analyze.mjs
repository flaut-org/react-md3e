import {readFile,writeFile} from 'node:fs/promises';
import {analyzeSpatialConstraints} from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root=new URL('../',import.meta.url).pathname;
const audit=JSON.parse(await readFile(root+'artifacts/audit.json','utf8'));
const motion=JSON.parse(await readFile(root+'artifacts/motion-analysis.json','utf8'));
const checks={analyzedAt:new Date().toISOString(),settled:[],motion:[]};
function contrast(a,b){const rgb=x=>(x.match(/[\d.]+/g)||[]).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});const l=x=>{const r=rgb(x);return .2126*r[0]+.7152*r[1]+.0722*r[2]};const aa=l(a),bb=l(b);return(Math.max(aa,bb)+.05)/(Math.min(aa,bb)+.05)}
for(const row of audit.scenarios){if(!row.initial)continue;const d=row.initial,g=d.groups;
 const pair=g.length>1?{gap:g[1].rect.y-g[0].rect.bottom,leftDelta:g[1].rect.x-g[0].rect.x,widthDelta:g[1].rect.width-g[0].rect.width}:null;
 const captions=g.filter(x=>x.caption).map(x=>({name:x.caption.text,fontSize:x.caption.fontSize,lineHeight:x.caption.lineHeight,contrast:contrast(x.caption.color,x.bg.includes('rgba')?d.menu.bg:x.bg),rangeMaxRight:Math.max(...x.ranges.map(z=>z.right)),groupRight:x.rect.right,rangeMinX:Math.min(...x.ranges.map(z=>z.x)),groupX:x.rect.x,captionToItemGap:x.items[0]?.rect.y-x.caption.rect.bottom,horizontalOverflow:x.ranges.some(z=>z.x<x.rect.x-.5||z.right>x.rect.right+.5)}));
 checks.settled.push({engine:row.engine,scenario:row.name,marker:d.marker,viewport:d.viewport,pair,captions,groupPadding:g.map(x=>x.padding),hiddenNative:d.bare?.hidden?{bareDisplay:d.bare.display,bareRect:d.bare.rect,groupHidden:g[0].hidden,groupDisplay:g[0].display,groupRect:g[0].rect}:null});
}
for(const row of motion.runs){
 const data=JSON.parse(await readFile(root+`artifacts/motion-${row.reducedMotion}.json`,'utf8'));
 const full=data.frames.find(f=>f.time<row.closeTime&&Math.abs((f.elements.menu?.height??0)-row.settled.menu.height)<.1&&f.elements.text1);
 const rules=[...row.rules,{id:'MG-M1-parent-envelope',kind:'range',target:'menu',metric:'height',min:row.settled.menu.height*.001,max:row.settled.menu.height*1.05},{id:'MG-M1-parent-x',kind:'relative',target:'first',other:'menu',metric:'x',min:0,max:0},{id:'MG-M1-caption1-width',kind:'range',target:'caption1',metric:'width',min:row.settled.caption1.width-.5,max:row.settled.caption1.width+.5},{id:'MG-M1-caption2-width',kind:'range',target:'caption2',metric:'width',min:row.settled.caption2.width-.5,max:row.settled.caption2.width+.5},...['text1','text2'].flatMap(t=>['width','height'].map(metric=>({id:`MG-M1-${t}-${metric}`,kind:'range',target:t,metric,min:full.elements[t][metric]-.5,max:full.elements[t][metric]+.5})))];
 const result=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,minSamples:3,maxFrameGapMs:50});
 const paired=data.frames.filter(f=>f.elements.menu?.rendered&&f.elements.first?.rendered&&f.elements.second?.rendered);
 const poses=paired.filter(f=>f.elements.menu.height>row.settled.menu.height*.02&&f.elements.menu.height<row.settled.menu.height*.98&&f.elements.menu.opacity>.05);
 checks.motion.push({motion:row.reducedMotion,rules,result,realClock:true,intermediateEnter:poses.filter(f=>f.time<row.closeTime).length,intermediateExit:poses.filter(f=>f.time>=row.closeTime).length,maxScale:Math.max(...paired.map(f=>f.elements.menu.height/row.settled.menu.height)),minScale:Math.min(...paired.map(f=>f.elements.menu.height/row.settled.menu.height)),text1HeightRange:[Math.min(...paired.map(f=>f.elements.text1.height)),Math.max(...paired.map(f=>f.elements.text1.height))],text2HeightRange:[Math.min(...paired.map(f=>f.elements.text2.height)),Math.max(...paired.map(f=>f.elements.text2.height))]});
}
await writeFile(root+'artifacts/checks.json',JSON.stringify(checks,null,2));console.log(JSON.stringify({motion:checks.motion.map(x=>({mode:x.motion,result:x.result,enter:x.intermediateEnter,exit:x.intermediateExit,maxScale:x.maxScale,text1HeightRange:x.text1HeightRange})),captionContrasts:checks.settled.filter(x=>['grouped','dark-rtl','forced'].includes(x.scenario)).map(x=>({engine:x.engine,scenario:x.scenario,contrast:x.captions.map(y=>y.contrast)}))}));
