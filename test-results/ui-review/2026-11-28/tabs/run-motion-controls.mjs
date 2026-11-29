import {chromium,firefox,webkit} from 'playwright';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.dirname(new URL(import.meta.url).pathname),summary=[];
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tabs'}}:{})});
 for(const variant of engine==='chromium'?['primary','secondary']:['secondary']){
  for(const reducedMotion of['no-preference','reduce']){
   const name=`control-${engine}-${variant}-${reducedMotion}`;
   const ctx=await browser.newContext({viewport:{width:800,height:460},reducedMotion,recordVideo:{dir:path.join(dir,'videos'),size:{width:800,height:460}}});const page=await ctx.newPage();
   await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tabs/harness.html?case=motion&variant=${variant}`);await page.locator('[data-harness-version=tabs-v1]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(650);
   const targets={list:'[data-testid=motion-list]',indicator:'[data-md3-tab-indicator]',tab:'[data-testid=motion-tab-0]',label:'[data-testid=motion-tab-0] [data-md3-tab-label]'};
   const baseline=await page.evaluate(sel=>Object.fromEntries(Object.entries(sel).map(([k,s])=>[k,document.querySelector(s).getBoundingClientRect().toJSON()])),targets);
   const clip=await page.getByTestId('motion-list').evaluate(n=>({overflowX:getComputedStyle(n).overflowX,overflowY:getComputedStyle(n).overflowY}));
   const recorder=await recordMotion(page,targets,240);await page.getByTestId('motion-tab-2').click();await page.waitForTimeout(550);await page.getByTestId('motion-tab-0').click();await page.waitForTimeout(550);
   const data=await recorder.stop({outputDir:path.join(dir,'raw'),outputPath:n=>path.join(dir,'raw',n),attach:async()=>{}},name);
   const rules=[{id:'baseline',kind:'attachment',target:'indicator',boundary:'list',edge:'bottom'},{id:'height',kind:'range',target:'indicator',metric:'height',min:variant==='primary'?3:2,max:variant==='primary'?3:2},
    {id:'indicator-paint-envelope',kind:'containment',target:'indicator',boundary:'list'},...['list','tab','label'].flatMap(target=>['x','y','width','height'].map(metric=>({id:`stable-${target}-${metric}`,kind:'range',target,metric,min:baseline[target][metric],max:baseline[target][metric]})))];
   const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,minSamples:10,maxFrameGapMs:50});
   const allx=data.frames.filter(f=>f.elements.indicator).map(f=>f.elements.indicator.x);const unique=new Set(allx.map(x=>Math.round(x*10)/10));
   const video=page.video();await ctx.close();const videoPath=path.join(dir,'videos',`${name}.webm`);await video.saveAs(videoPath);await video.delete();
   summary.push({engine,variant,reducedMotion,baseline,clip,spatial,frameCount:data.frames.length,uniqueX:unique.size,minX:Math.min(...allx),maxX:Math.max(...allx),video:path.relative(dir,videoPath)});await writeFile(path.join(dir,'raw/motion-control-summary.json'),JSON.stringify(summary,null,2));console.log(`${name}: gap ${spatial.maxFrameGapMs}; violations ${spatial.violations.length}; poses ${unique.size}`);
  }
 }
 await browser.close();
}
