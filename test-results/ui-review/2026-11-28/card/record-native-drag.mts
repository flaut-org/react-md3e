import {chromium,firefox,webkit} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root='test-results/ui-review/2026-11-28/card';
const results:any[]=[];
const adapter={outputDir:root,outputPath:(f:string)=>`${root}/${f}`,attach:async()=>{}};
for(const[name,engine]of[['chromium',chromium],['firefox',firefox],['webkit',webkit]]as const){
 const browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-card'}}:{});
 for(const reduced of[false,true]){
  const context=await browser.newContext({viewport:{width:640,height:480},reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:`${root}/videos`,size:{width:640,height:480}}});const start=Date.now();const page=await context.newPage();
  await page.goto('http://127.0.0.1:6206/'+root+'/harness-v3.html');await page.locator('[data-harness-version="card-v3"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.locator('#motion-area').scrollIntoViewIfNeeded();await page.mouse.move(1,1);await page.waitForTimeout(450);
  const rect=await page.locator('#motion-card').boundingBox();const recorder=await recordMotion(page,{card:'#motion-card',parent:'#motion-parent',child:'#motion-child',sibling:'#motion-sibling'});
  await page.evaluate(()=>{window.nativeShadows=[];window.nativeProbe=true;const tick=()=>{window.nativeShadows.push({time:performance.now(),shadow:getComputedStyle(document.getElementById('motion-card')).boxShadow});if(window.nativeProbe)requestAnimationFrame(tick);};tick();});
  const hoverWallOffsetMs=Date.now()-start;const hoverPerf=await page.evaluate(()=>performance.now());await page.locator('#motion-toggle-drag').click();await page.waitForTimeout(450);const leaveWallOffsetMs=Date.now()-start;await page.locator('#motion-toggle-drag').click();await page.waitForTimeout(450);await page.evaluate(()=>window.nativeProbe=false);const samples=await page.evaluate(()=>window.nativeShadows);const record=await recorder.stop(adapter as any,`${name}-${reduced?'reduced':'normal'}-drag-native-motion`);const rules:any[]=[...['x','y','width','height'].map(metric=>({id:`native-${metric}`,kind:'range',target:'card',metric,min:rect![metric],max:rect![metric]})),{id:'native-paired-child',kind:'containment',target:'child',boundary:'card'},{id:'native-gap',kind:'gap',target:'card',other:'sibling',axis:'y',min:14,max:14}];const spatial=analyzeSpatialConstraints(record,rules,{tolerancePx:.5,minSamples:2,maxFrameGapMs:100});const video=page.video();await context.close();const videoPath=`${root}/videos/${name}-${reduced?'reduced':'normal'}-drag-native.webm`;await video!.saveAs(videoPath);results.push({name,reduced,videoPath,startAt:new Date(start).toISOString(),hoverWallOffsetMs,leaveWallOffsetMs,hoverPerf,rect,spatial,samples});
 }
 await browser.close();
}
await writeFile(`${root}/drag-native-motion-metadata.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results.map(r=>({name:r.name,reduced:r.reduced,videoPath:r.videoPath,hoverWallOffsetMs:r.hoverWallOffsetMs,leaveWallOffsetMs:r.leaveWallOffsetMs,sampling:r.spatial.samplingAdequate,gap:r.spatial.maxFrameGapMs,paired:r.spatial.coverage[0].samples,shadows:new Set(r.samples.map(s=>s.shadow)).size})),null,2));
