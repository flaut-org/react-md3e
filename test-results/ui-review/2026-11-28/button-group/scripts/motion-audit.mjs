import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=new URL('../',import.meta.url).pathname;
const report={startedAt:new Date().toISOString(),runs:[],console:[]};
for(const engine of ['chromium','firefox','webkit']){
  const browser=await ({chromium,firefox,webkit})[engine].launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button-group'}}:{})});
  for(const settings of [{variant:'standard',motion:'expressive'},{variant:'standard',motion:'standard'},{variant:'connected',motion:'expressive'},{variant:'standard',motion:'expressive',reduced:true},{variant:'connected',motion:'expressive',reduced:true}]){
    const name=`${engine}-${settings.variant}-${settings.motion}-${settings.reduced?'reduced':'normal'}`;
    const context=await browser.newContext({viewport:{width:800,height:600},deviceScaleFactor:1,reducedMotion:settings.reduced?'reduce':'no-preference',recordVideo:{dir:dir+'artifacts/videos',size:{width:800,height:600}}});
    const p=await context.newPage();const video=p.video();const started=Date.now();
    p.on('console',m=>{if(['warning','error'].includes(m.type()))report.console.push({name,type:m.type(),text:m.text()});});p.on('pageerror',e=>report.console.push({name,type:'pageerror',text:e.message}));
    const query=new URLSearchParams({variant:settings.variant,motion:settings.motion,count:'4',width:'640'});
    await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button-group/harness.html?'+query);
    await p.locator('[data-harness-version="button-group-v1"]').waitFor();await p.evaluate(async()=>{await document.fonts.ready;await document.fonts.load('500 14px Roboto');});
    await p.waitForTimeout(450);
    const targets={root:'#subject',a:'#subject-a',b:'#subject-b',c:'#subject-c',d:'#subject-d',outside:'#outside',labelA:'#subject-a > span:last-child',labelB:'#subject-b > span:last-child',labelC:'#subject-c > span:last-child',labelD:'#subject-d > span:last-child'};
    const initial=await p.evaluate(selectors=>Object.fromEntries(Object.entries(selectors).map(([k,s])=>{const r=document.querySelector(s).getBoundingClientRect();return[k,{x:r.x,y:r.y,width:r.width,height:r.height}]})),targets);
    const rules=[];for(const metric of ['x','y','width','height'])rules.push({id:`root-${metric}`,kind:'range',target:'root',metric,min:initial.root[metric],max:initial.root[metric]});
    rules.push({id:'outside-stable',kind:'range',target:'outside',metric:'y',min:initial.outside.y,max:initial.outside.y});
    for(const key of ['a','b','c','d']){
      rules.push({id:`${key}-contained`,kind:'containment',target:key,boundary:'root'});
      for(const metric of ['y','height'])rules.push({id:`${key}-${metric}`,kind:'range',target:key,metric,min:initial[key][metric],max:initial[key][metric]});
      rules.push({id:`label-${key}-contained`,kind:'containment',target:`label${key.toUpperCase()}`,boundary:key});
      if(settings.variant==='connected')for(const metric of ['x','width'])rules.push({id:`${key}-${metric}`,kind:'range',target:key,metric,min:initial[key][metric],max:initial[key][metric]});
    }
    for(const [target,other] of [['a','b'],['b','c'],['c','d']])rules.push({id:`gap-${target}-${other}`,kind:'gap',target,other,axis:'x',min:settings.variant==='connected'?2:0,max:settings.variant==='connected'?2:24});
    if(settings.variant==='standard')rules.push({id:'nonadjacent-d-width',kind:'range',target:'d',metric:'width',min:initial.d.width,max:initial.d.width});
    const rec=await recordMotion(p,targets,300);
    await p.evaluate(()=>{window.__radii=[];window.__sampleRadius=true;const sample=()=>{if(!window.__sampleRadius)return;window.__radii.push({time:performance.now(),radius:getComputedStyle(document.querySelector('#subject-b')).borderTopRightRadius});requestAnimationFrame(sample)};requestAnimationFrame(sample)});
    const actions=[];const action=async(label,fn)=>{actions.push({label,videoElapsedMs:Date.now()-started,performanceTime:await p.evaluate(()=>performance.now())});await fn();};
    const b=initial.b;await p.mouse.move(b.x+b.width/2,b.y+b.height/2);
    await action('press-b',()=>p.mouse.down());await p.waitForTimeout(500);
    await action('release-b',()=>p.mouse.up());await p.waitForTimeout(500);
    await action('rapid-press-b',()=>p.mouse.down());await p.waitForTimeout(80);await action('rapid-release-b',()=>p.mouse.up());await p.waitForTimeout(70);await action('reverse-press-b',()=>p.mouse.down());await p.waitForTimeout(90);await action('reverse-release-b',()=>p.mouse.up());await p.waitForTimeout(650);
    const info={outputDir:dir+'artifacts',outputPath:f=>dir+'artifacts/'+f,attach:async()=>{}};
    const recording=await rec.stop(info,name);const radii=await p.evaluate(()=>{window.__sampleRadius=false;return window.__radii});
    const options={tolerancePx:.5,maxFrameGapMs:100,minSamples:settings.reduced?2:12};
    const spatial=analyzeSpatialConstraints(recording,rules,options);let assertion='PASS';try{expectSpatialConstraints(recording,rules,options)}catch(e){assertion=e.message;}
    const widthStats=Object.fromEntries(['a','b','c','d'].map(k=>{const values=recording.frames.map(f=>f.elements[k]?.width).filter(Number.isFinite);return[k,{initial:initial[k].width,min:Math.min(...values),max:Math.max(...values),distinct:new Set(values.map(v=>v.toFixed(2))).size}]}));
    const radiusStats={distinct:new Set(radii.map(r=>r.radius)).size,first:radii[0]?.radius,last:radii.at(-1)?.radius,values:radii};
    const final=await p.locator('#subject').evaluate(n=>[...n.querySelectorAll('button')].map(b=>({id:b.id,pressed:b.getAttribute('aria-pressed'),transition:getComputedStyle(b).transitionDuration,animations:b.getAnimations().filter(a=>a.playState==='running').length})));
    await p.screenshot({path:dir+`artifacts/${name}-final.png`,animations:'allow'});
    await context.close();const videoPath=dir+`artifacts/videos/${name}.webm`;await video.saveAs(videoPath);await video.delete();
    report.runs.push({name,engine,version:browser.version(),settings,initial,rules,options,spatial,assertion,widthStats,radiusStats,actions,final,videoPath:videoPath.replace(dir,''),recording:`artifacts/${name}.json`});
    console.log(JSON.stringify({name,frames:recording.frames.length,truncated:recording.truncated,maxGap:spatial.maxFrameGapMs,violations:spatial.violations.length,widthStats,radiusDistinct:radiusStats.distinct}));
    await writeFile(dir+'motion-results.json',JSON.stringify(report,null,2));
  }
  await browser.close();
}
report.completedAt=new Date().toISOString();await writeFile(dir+'motion-results.json',JSON.stringify(report,null,2));
