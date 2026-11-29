import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const base = path.dirname(fileURLToPath(import.meta.url));
const harness = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-media/harness-v1.html';
const svg = await readFile(path.join(base, 'marked.svg'), 'utf8');
const summaries = [];
const rects = (page, ids) => page.evaluate((names) => Object.fromEntries(names.map((id) => {
  const node = document.getElementById(id);
  if (!node) { return [id, null]; }
  const r = node.getBoundingClientRect();
  const s = getComputedStyle(node);
  return [id, { x:r.x, y:r.y, width:r.width, height:r.height, right:r.right, bottom:r.bottom, rendered:node.getClientRects().length, display:s.display, objectFit:s.objectFit, objectPosition:s.objectPosition, aspectRatio:s.aspectRatio, animations:node.getAnimations().length, alt:node.alt, currentSrc:node.currentSrc, complete:node.complete, naturalWidth:node.naturalWidth, naturalHeight:node.naturalHeight, tag:node.tagName, hidden:node.hidden }];
})), ids);
const save = (name, data) => writeFile(path.join(base, 'raw', name), JSON.stringify(data, null, 2));
const adapter = (name) => ({ outputDir:path.join(base,'raw'), outputPath:(file)=>path.join(base,'raw',`${name}-${file}`), attach:async()=>{} });
const rules = [
  { id:'CM-07-left', kind:'attachment', target:'media', boundary:'card', edge:'left' },
  { id:'CM-07-right', kind:'attachment', target:'media', boundary:'card', edge:'right' },
  { id:'CM-07-contained', kind:'containment', target:'media', boundary:'card' },
  { id:'CM-07-content-gap', kind:'gap', target:'media', other:'content', axis:'y', min:0, max:0 },
];

for (const [name, type] of Object.entries({ chromium, firefox, webkit })) {
  const ffhome = `/private/tmp/react-md3e-qa-firefox-card-media`;
  if (name === 'firefox') { await mkdir(ffhome, { recursive:true }); }
  const browser = await type.launch({ headless:true, ...(name === 'firefox' ? { env:{ ...process.env, CFFIXED_USER_HOME:ffhome } } : {}) });
  const context = await browser.newContext({ viewport:{width:1200,height:1000}, reducedMotion:'no-preference', recordVideo:{ dir:path.join(base,'raw',`${name}-video`), size:{width:1200,height:1000} } });
  const page = await context.newPage();
  const diagnostics=[];
  const requests=[];
  page.on('console',(msg)=>{ if(['warning','error'].includes(msg.type())) { diagnostics.push({type:msg.type(),text:msg.text(),url:page.url()}); } });
  page.on('pageerror',(err)=>diagnostics.push({type:'pageerror',text:err.message,url:page.url()}));
  await page.route('**/qa-media/image.svg?*', async(route)=>{
    const url=new URL(route.request().url());
    requests.push({url:url.href,time:new Date().toISOString(),kind:url.searchParams.get('kind')});
    await new Promise((resolve)=>setTimeout(resolve,500));
    await route.fulfill({status:url.searchParams.get('kind')==='bad'?404:200,contentType:'image/svg+xml',body:url.searchParams.get('kind')==='bad'?'missing image':svg});
  });
  if (summaries.length===0) {
    const file=path.join(base,'raw','discovery-timestamp.json');
    const prior=JSON.parse(await readFile(file,'utf8'));
    await writeFile(file,JSON.stringify({...prior,firstUiCheckAt:new Date().toISOString()},null,2));
  }
  const result={browser:name,version:browser.version(),startedAt:new Date().toISOString(),checks:[],diagnostics,requests};
  const check=(id,description,pass,actual)=>result.checks.push({id,description,status:pass?'PASS':'FAIL',actual});
  console.log(`${name}: Storybook and harness`);
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-card--variants&viewMode=story&globals=colorScheme:light;brand:material;motionScheme:expressive;a11y.manual:!true',{waitUntil:'load'});
  await page.locator('[data-md3-card-media]').first().waitFor({state:'visible'});
  result.storyMedia=await page.locator('[data-md3-card-media]').evaluateAll((nodes)=>nodes.map((node)=>({tag:node.tagName,alt:node.alt,width:node.getBoundingClientRect().width,loaded:node.complete&&node.naturalWidth>0})));
  check('CM-01','Built Storybook has three loaded media',result.storyMedia.length===3&&result.storyMedia.every((m)=>m.loaded),result.storyMedia);
  await page.screenshot({path:path.join(base,'images',`${name}-storybook.png`),animations:'allow'});
  await page.goto(harness,{waitUntil:'load'});
  await page.locator('[data-harness-version="card-media-v1"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>document.getElementById('natural')?.naturalWidth>0);
  const initial=await rects(page,['natural-card','natural','natural-content','portrait','square','crop-left','crop-center','reserved','native-reserved','hidden-library','hidden-native','hidden-native-styled','dark-media','srcset']);
  result.initial=initial;
  check('CM-01','Natural width and ratio / content flush',Math.abs(initial.natural.width-320)<=.5&&Math.abs(initial.natural.height-160)<=.5&&Math.abs(initial.natural.x-initial['natural-card'].x)<=.5&&Math.abs(initial.natural.bottom-initial['natural-content'].y)<=.5,initial.natural);
  check('CM-01','Portrait natural proportion',Math.abs(initial.portrait.width-160)<=.5&&Math.abs(initial.portrait.height-320)<=.5,initial.portrait);
  check('CM-02','Square and explicit cover sizes',Math.abs(initial.square.height-160)<=.5&&Math.abs(initial.square.width-160)<=.5&&['crop-left','crop-center'].every((id)=>Math.abs(initial[id].height-120)<=.5&&initial[id].objectFit==='cover'),{square:initial.square,left:initial['crop-left'],center:initial['crop-center']});
  check('CM-03','Predeclared explicit-dimension proportional reserve',Math.abs(initial.reserved.height-initial.reserved.width/2)<=.5,{library:initial.reserved,nativeEquivalent:initial['native-reserved']});
  check('CM-08','Ordinary hidden suppresses rendered image',initial['hidden-library'].rendered===0&&initial['hidden-library'].width===0,{library:initial['hidden-library'],bare:initial['hidden-native'],styled:initial['hidden-native-styled']});
  result.props=await page.locator('#natural').evaluate((node)=>({outer:node.outerHTML,ref:window.qaRefs}));
  check('CM-04','Native ref/props forwarded',result.props.ref.natural?.constructor==='HTMLImageElement'&&result.props.outer.includes('caller-marker')&&result.props.outer.includes('data-caller="preserved"')&&result.props.outer.includes('decoding="async"'),result.props);
  result.names={informative:await page.getByRole('img',{name:'Three color panels and a round center marker',exact:true}).count(),decorativeRole:await page.locator('#decorative').getAttribute('role'),action:await page.locator('#decorative-action').ariaSnapshot(),hidden:await page.locator('#hidden-comparison').ariaSnapshot()};
  check('CM-06','Informative/decorative accessible names',result.names.informative===1&&result.names.action.includes('button "Open destination"')&&!result.names.action.includes('img'),result.names);
  await page.locator('#sizing').screenshot({path:path.join(base,'images',`${name}-sizing.png`),animations:'allow'});
  await page.locator('#hidden-comparison').screenshot({path:path.join(base,'images',`${name}-hidden.png`),animations:'allow'});
  await page.locator('#constraints').screenshot({path:path.join(base,'images',`${name}-constraints.png`),animations:'allow'});
  await page.locator('#before-passive').focus();
  const focus=[];
  for(let i=0;i<3;i++){ await page.keyboard.press('Tab'); focus.push(await page.evaluate(()=>document.activeElement.id)); }
  result.focus=focus;
  check('CM-05','Passive image skipped and caller tabIndex honored',focus.join(',')==='after-passive,opt-in,after-opt-in',focus);
  await page.locator('#opt-in').click();
  await page.locator('#opt-in').click();
  await page.locator('#decorative-action').click();
  result.inputEvents=await page.evaluate(()=>window.qaEvents.filter((e)=>['click','action'].includes(e.type)));
  check('CM-05','Supplied click and primary-area event counts',result.inputEvents.filter((e)=>e.type==='click').length===2&&result.inputEvents.filter((e)=>e.type==='action').length===1,result.inputEvents);
  await page.locator('#toggle-hidden').click();
  result.unhidden=await rects(page,['hidden-library','hidden-native']);
  check('CM-08','Hidden false restores image',result.unhidden['hidden-library'].width>0&&result.unhidden['hidden-native'].width>0,result.unhidden);
  await page.locator('#toggle-hidden').click();
  await page.locator('#pending').click();
  const beforeLoad=await rects(page,['reserved','native-reserved','reserved-content']);
  await page.waitForTimeout(700);
  const afterLoad=await rects(page,['reserved','native-reserved','reserved-content']);
  result.loading={beforeLoad,afterLoad,events:await page.evaluate(()=>window.qaEvents.filter((e)=>['reserved','native-reserved'].includes(e.id)))};
  check('CM-03','Reserved layout remains stable and source succeeds',Math.abs(beforeLoad.reserved.height-afterLoad.reserved.height)<=.5&&afterLoad.reserved.naturalWidth===400&&afterLoad['native-reserved'].naturalWidth===400,result.loading);
  await page.locator('#fail').click();
  await page.waitForTimeout(700);
  result.failed={rects:await rects(page,['reserved','native-reserved']),names:await page.locator('#native-states').ariaSnapshot(),events:await page.evaluate(()=>window.qaEvents.filter((e)=>['reserved','native-reserved'].includes(e.id)))};
  check('CM-03','Native errors exposed and equivalent peer callback',result.failed.events.filter((e)=>e.type==='error'&&e.id==='reserved').length===1&&result.failed.events.filter((e)=>e.type==='error'&&e.id==='native-reserved').length===1&&result.failed.rects.reserved.naturalWidth===0,result.failed);
  await page.locator('#native-states').screenshot({path:path.join(base,'images',`${name}-failed.png`),animations:'allow'});
  await page.locator('#recover').click();
  await page.waitForTimeout(700);
  result.recovered={rects:await rects(page,['reserved','native-reserved','srcset']),events:await page.evaluate(()=>window.qaEvents.filter((e)=>['reserved','native-reserved'].includes(e.id)))};
  check('CM-03','Source recovery and responsive candidate',result.recovered.rects.reserved.naturalWidth===400&&result.recovered.rects['native-reserved'].naturalWidth===400&&result.recovered.rects.srcset.naturalWidth>0,result.recovered);
  await page.locator('#motion-parent').scrollIntoViewIfNeeded();
  for (const motion of ['no-preference','reduce']) {
    await page.emulateMedia({reducedMotion:motion});
    const recorder=await recordMotion(page,{media:'#motion-media',card:'#motion-card',content:'#motion-content',parent:'#motion-parent'},240);
    await page.locator('#resize').click();
    await page.locator('#motion-parent').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const data=await recorder.stop(adapter(name),`${motion}-resize`);
    const analysis=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:10});
    let assertion;
    try { expectSpatialConstraints(data,rules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:10}); assertion='PASS'; } catch(error) { assertion=error.message; }
    const widths=[...new Set(data.frames.map((f)=>f.elements.media?.width).filter((x)=>x!==undefined))];
    result[`motion-${motion}`]={analysis,assertion,widths};
    check('CM-07',`Paired coupled resize ${motion}`,analysis.samplingAdequate&&analysis.violations.length===0&&(motion==='reduce'||widths.filter((w)=>w>180.5&&w<259.5).length>=2),result[`motion-${motion}`]);
  }
  await page.emulateMedia({reducedMotion:'reduce',colorScheme:'dark'});
  await page.evaluate(()=>{document.querySelector('[data-harness-version]').setAttribute('dir','rtl');});
  await page.setViewportSize({width:390,height:700});
  result.compact=await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,version:document.querySelector('[data-harness-version]').getAttribute('data-harness-version')}));
  result.compactRects=await rects(page,['natural-card','natural','natural-content','clip-card','clip-media','dark-media']);
  check('CM-07','Compact viewport media containment',result.compact.innerWidth===390&&result.compact.scrollWidth<=390&&Math.abs(result.compactRects.natural.width-result.compactRects['natural-card'].width)<=.5&&Math.abs(result.compactRects.natural.bottom-result.compactRects['natural-content'].y)<=.5,{viewport:result.compact,rects:result.compactRects});
  await page.locator('#dark-rtl').screenshot({path:path.join(base,'images',`${name}-dark-rtl-large-text.png`),animations:'allow'});
  result.axe=await new AxeBuilder({page}).include('main').analyze();
  check('CM-06','Automated accessibility (fixture main)',result.axe.violations.length===0,result.axe.violations.map((v)=>({id:v.id,impact:v.impact,nodes:v.nodes.map((n)=>n.target)})));
  await page.locator('#open-dialog').click();
  await page.locator('#dialog-media').waitFor({state:'visible'});
  await page.waitForTimeout(300);
  result.dialog=await rects(page,['dialog-card','dialog-media']);
  check('CM-07','Media in dialog content width',Math.abs(result.dialog['dialog-card'].width-result.dialog['dialog-media'].width)<=.5&&result.dialog['dialog-media'].naturalWidth===400,result.dialog);
  await page.locator('#open-popover').click();
  await page.locator('#popover-media').waitFor({state:'visible'});
  result.nested=await rects(page,['popover-card','popover-media']);
  check('CM-07','Media in nested popover content width',Math.abs(result.nested['popover-card'].width-result.nested['popover-media'].width)<=.5&&result.nested['popover-media'].naturalWidth===200,result.nested);
  await page.screenshot({path:path.join(base,'images',`${name}-nested.png`),animations:'allow'});
  await page.keyboard.press('Escape');
  await page.locator('#close-dialog').click();
  result.events=await page.evaluate(()=>window.qaEvents);
  await save(`${name}-audit.json`,result);
  console.log(`${name}: ${result.checks.filter((c)=>c.status==='PASS').length}/${result.checks.length} diagnostic checks passed; retained failures: ${result.checks.filter((c)=>c.status==='FAIL').map((c)=>c.description).join(' | ')}`);
  const video=page.video();
  await context.close();
  result.video=await video.path();
  await browser.close();
  summaries.push({browser:name,version:result.version,checks:result.checks,video:result.video});
  await save('run-summary.json',summaries);
}
