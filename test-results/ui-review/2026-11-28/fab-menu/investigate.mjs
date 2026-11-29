import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const base=new URL('./',import.meta.url).pathname;
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu/harness.html';
const out=[];
const adapter={outputDir:base,outputPath:name=>`${base}${name}`,attach:async()=>{}};
for(const config of [
  {engine:'chromium',count:6,input:'mouse',reduced:false},
  {engine:'chromium',count:6,input:'keyboard',reduced:false},
  {engine:'chromium',count:2,input:'mouse',reduced:false},
  {engine:'chromium',count:2,input:'mouse',reduced:true},
  {engine:'firefox',count:2,input:'mouse',reduced:false},
  {engine:'webkit',count:2,input:'mouse',reduced:false},
]) {
  const name=`control-${config.engine}-${config.count}-${config.input}-${config.reduced?'reduce':'normal'}`;
  const browser=await {chromium,firefox,webkit}[config.engine].launch(config.engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-fab-menu'}}:{});
  const context=await browser.newContext({viewport:{width:1000,height:800},reducedMotion:config.reduced?'reduce':'no-preference',recordVideo:{dir:`${base}control-videos`,size:{width:1000,height:800}}});
  const page=await context.newPage();
  await page.goto(`${url}?count=${config.count}&size=large&noRipple=1`);
  await page.locator('[data-harness-version="fab-menu-v1"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(200);
  const recorder=await recordMotion(page,{wrapper:'[data-testid="subject"]',toggle:'#fab-toggle',popup:'[data-testid="popup"]',first:'[data-testid="action-0"]',last:`[data-testid="action-${config.count-1}"]`});
  const before=await page.evaluate(()=>({time:performance.now(),interpolate:CSS.supports('interpolate-size','allow-keywords'),marker:document.querySelector('[data-harness-version]').getAttribute('data-harness-version')}));
  if(config.input==='keyboard') { await page.locator('#fab-toggle').press('ArrowDown'); }
  else { const b=await page.locator('#fab-toggle').boundingBox();await page.mouse.click(b.x+b.width/2,b.y+b.height/2); }
  await page.waitForTimeout(950);
  const open=await page.evaluate(()=>({time:performance.now(),active:document.activeElement?.outerHTML,events:window.qaEvents,popup:document.querySelector('[data-testid="popup"]').outerHTML}));
  await page.screenshot({path:`${base}${name}-open.png`,animations:'allow'});
  await page.keyboard.press('Escape');
  await page.waitForTimeout(850);
  const motion=await recorder.stop(adapter,name);
  const rules=[{id:'popup-trailing',kind:'relative',target:'popup',other:'wrapper',metric:'right',min:0,max:0},{id:'popup-viewport',kind:'containment',target:'popup',boundary:'viewport'},{id:'toggle-top',kind:'relative',target:'toggle',other:'wrapper',metric:'y',min:0,max:0}];
  const spatial=analyzeSpatialConstraints(motion,rules,{tolerancePx:1,maxFrameGapMs:50,minSamples:config.reduced?2:8});
  const video=page.video();await context.close();const videoPath=await video.path();await browser.close();
  out.push({name,...config,before,open,spatial,videoPath});
  await writeFile(`${base}investigation-results.json`,JSON.stringify(out,null,2));
}

const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1000,height:800}});
await page.goto(`${url}?count=2`);await page.locator('#fab-toggle').waitFor();
await page.locator('#fab-toggle').press('ArrowDown');await page.waitForTimeout(850);
const focus=[];
for(const key of ['Shift+Tab','Tab','Tab']) {
  await page.keyboard.press(key);await page.waitForTimeout(200);
  focus.push({key,...await page.evaluate(()=>({active:document.activeElement?.outerHTML,expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded'),events:window.qaEvents}))});
}
await page.locator('#fab-toggle').press('ArrowDown');await page.waitForTimeout(850);
const scoped=await new AxeBuilder({page}).include('[data-testid="subject"]').include('[data-testid="popup"]').analyze();
await writeFile(`${base}axe-scoped.json`,JSON.stringify(scoped,null,2));
const defaultOutside=await page.locator('#before').click().then(()=>page.evaluate(()=>({events:window.qaEvents,expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded')})));
await page.waitForTimeout(850);
await page.goto(`${url}?count=2&modal=true`);await page.locator('#fab-toggle').click();await page.waitForTimeout(850);
await page.mouse.click(45,70);await page.waitForTimeout(850);
const modalOutside=await page.evaluate(()=>({events:window.qaEvents,expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded')}));
await writeFile(`${base}focus-and-outside.json`,JSON.stringify({focus,scopedViolations:scoped.violations,defaultOutside,modalOutside},null,2));
await browser.close();
console.log(out.map(x=>({name:x.name,supportsInterpolation:x.before.interpolate,violations:x.spatial.violations.length,max:x.spatial.violations.reduce((m,v)=>Math.max(m,v.excess),0),sampling:x.spatial.samplingAdequate})));
