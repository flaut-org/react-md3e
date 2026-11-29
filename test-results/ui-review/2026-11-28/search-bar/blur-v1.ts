import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=fileURLToPath(new URL('./artifacts/',import.meta.url));const result:any={startedAt:new Date().toISOString(),runs:[]};
for(const[name,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-search-bar'}}:{})});
 try{for(const reducedMotion of ['no-preference','reduce']as const){for(const scheme of ['standard','expressive']){
  const label=`${name}-${reducedMotion}-${scheme}-blur`;const context=await browser.newContext({viewport:{width:1000,height:850},reducedMotion,recordVideo:{dir:join(dir,'blur-videos'),size:{width:1000,height:850}}});const page=await context.newPage();await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/harness.html?scheme=${scheme}`);await page.locator('[data-harness-version="search-bar-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.locator('#main-input').click();await page.waitForTimeout(350);
  const ref=await page.locator('#main-bar').boundingBox();const recorder=await recordMotion(page,{bar:'#main-bar',input:'#main-input',clear:'#main-bar [data-md3-search-clear]',neighbor:'#neighbor'});
  await page.evaluate(()=>{const a:any[]=[];let running=true;const sample=()=>{a.push({time:performance.now(),shadow:getComputedStyle(document.querySelector('#main-bar')!).boxShadow});if(running){requestAnimationFrame(sample);}};sample();(window as any).stopBlur=()=>{running=false;return a;};});
  await page.locator('#after').click();await page.waitForTimeout(400);const appearance=await page.evaluate(()=>(window as any).stopBlur());const adapter:any={outputDir:dir,outputPath:(n:string)=>join(dir,n),attach:async()=>{}};const data=await recorder.stop(adapter,`${label}-geometry`);const rules:any[]=[...(['x','y','width','height']as const).map(metric=>({id:`SB-M1-${metric}`,kind:'range',target:'bar',metric,min:ref![metric],max:ref![metric]})),{id:'SB-M1-input',kind:'containment',target:'input',boundary:'bar'},{id:'SB-M1-clear',kind:'containment',target:'clear',boundary:'bar'}];const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,minSamples:10,maxFrameGapMs:50});const video=page.video();await context.close();result.runs.push({label,browser:name,preference:reducedMotion,scheme,spatial,sampleCount:data.frames.length,shadows:Array.from(new Set(appearance.map((r:any)=>r.shadow))),appearance,videoPath:await video!.path()});console.log(label,spatial.samplingAdequate,spatial.violations.length);await writeFile(join(dir,'blur-v1.json'),JSON.stringify(result,null,2));
 }}}finally{await browser.close();}
}
result.finishedAt=new Date().toISOString();await writeFile(join(dir,'blur-v1.json'),JSON.stringify(result,null,2));
