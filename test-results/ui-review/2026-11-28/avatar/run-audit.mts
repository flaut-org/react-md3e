import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = path.resolve('test-results/ui-review/2026-11-28/avatar');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/avatar/harness.html';
const svg = (name='static') => `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="80"><rect width="160" height="80" fill="${name==='new'?'#136a35':'#2362a2'}"/><rect x="0" width="40" height="80" fill="#f7ad25"/><circle cx="80" cy="28" r="17" fill="#fff"/><path d="M50 80V68a30 30 0 0 1 60 0v12" fill="#fff"/></svg>`;
const output:any = { startedAt: new Date().toISOString(), worktree:'7d51532e4ab8785c9ccca063079a47de7272f435', runs:[], notes:[] };
await mkdir(`${out}/raw`, { recursive:true });
await mkdir(`${out}/images`, { recursive:true });

function check(run:any,id:string,pass:boolean,actual:any,expected:any) { run.checks.push({id,pass,actual,expected}); }
const rect = (page:any, selector:string) => page.locator(selector).evaluate((n:HTMLElement)=> { const r=n.getBoundingClientRect(); const s=getComputedStyle(n); return { x:r.x,y:r.y,width:r.width,height:r.height,display:s.display,visibility:s.visibility,role:n.getAttribute('role'),label:n.getAttribute('aria-label'),hidden:n.getAttribute('aria-hidden'),text:n.textContent,borderRadius:s.borderRadius,color:s.color,background:s.backgroundColor,border:s.borderTopWidth,objectFit:s.objectFit }; });

for(const [name,type] of Object.entries({chromium,firefox,webkit})) {
  const ffdir=`/private/tmp/react-md3e-qa-firefox-avatar`;
  await mkdir(ffdir,{recursive:true});
  const browser = await type.launch(name==='firefox'? { env:{...process.env,CFFIXED_USER_HOME:ffdir} }:{});
  for(const motion of ['no-preference','reduce']) {
    const run:any={browser:name,version:browser.version(),motion,checks:[],console:[],pageErrors:[],requests:[],firstUiCheckAt: new Date().toISOString()};
    output.runs.push(run);
    const prefix=`${name}-${motion}`;
    const context=await browser.newContext({viewport:{width:1000,height:1800},deviceScaleFactor:1,reducedMotion:motion as any,locale:'en-US',timezoneId:'UTC',recordVideo: name==='chromium'&&motion==='no-preference'?{dir:`${out}/videos`,size:{width:1000,height:1000}}:undefined});
    const page=await context.newPage();
    page.on('console',(m)=>run.console.push({type:m.type(),text:m.text()}));
    page.on('pageerror',(e)=>run.pageErrors.push(String(e)));
    const held:Record<string,()=>void>={};
    await page.route('**/qa-avatar-network/**', async(route)=> {
      const req=route.request().url();const source=new URL(req).pathname.split('/').pop()!.replace('.svg','');
      run.requests.push({source,url:req,at:Date.now()});
      if(source==='slow'||source==='old') { await new Promise<void>((resolve)=>held[source]=resolve); }
      await route.fulfill({status:source==='error'?404:200,contentType:source==='error'?'text/plain':'image/svg+xml',body:source==='error'?'Missing image':svg(source)}).catch((e)=>run.console.push({type:'route-closure',text:String(e)}));
    });
    try {
      if(name==='chromium'&&motion==='no-preference') {
        const index=await (await page.request.get('http://127.0.0.1:6106/index.json')).json();
        run.stories=Object.keys(index.entries).filter((key)=>key.startsWith('components-avatar--'));
        for(const story of ['playground','image','failed-image','sizes','shapes','in-list']) {
          await page.goto(`http://127.0.0.1:6106/iframe.html?id=components-avatar--${story}&viewMode=story&globals=a11y.manual:!true`,{waitUntil:'domcontentloaded'});
          await page.locator('[data-md3-avatar]').first().waitFor();
          await page.evaluate(()=>document.fonts.ready);
          await page.waitForTimeout(200);
          run[`story-${story}`]=await page.locator('[data-md3-avatar]').evaluateAll((ns)=>ns.map((n)=>{const r=n.getBoundingClientRect();return{width:r.width,height:r.height,text:n.textContent,role:n.getAttribute('role')}}));
          await page.screenshot({path:`${out}/images/story-${story}.png`});
        }
      }
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.locator('[data-harness-version="avatar-v1"]').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('#static-photo img')?.naturalWidth>0);
      await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('#srcset-only img')?.naturalWidth>0);
      check(run,'fixture-version',await page.locator('[data-harness-version]').getAttribute('data-harness-version')==='avatar-v1',await page.locator('[data-harness-version]').getAttribute('data-harness-version'),'avatar-v1');
      run.initialMatrix=[];
      for(const [size,pixels] of Object.entries({small:32,medium:40,large:56})) {
        for(const variant of ['circular','rounded','square']) {
          const actual=await rect(page,`#${size}-${variant}`);run.initialMatrix.push({size,variant,...actual});
          check(run,`AV-G1-${size}-${variant}`,Math.abs(actual.width-pixels)<=0.5&&Math.abs(actual.height-pixels)<=0.5,actual,`${pixels}px square`);
        }
      }
      const fallback=await page.locator('#fallback-matrix').ariaSnapshot();
      run.accessibilitySnapshot=fallback;
      check(run,'AV-S1-trim',await page.locator('#automatic').textContent()==='A',await page.locator('#automatic').textContent(),'A');
      check(run,'AV-S1-unicode',await page.locator('#unicode').textContent()==='👩',await page.locator('#unicode').textContent(),'first code point 👩');
      check(run,'AV-S1-silhouette',await page.locator('#silhouette svg').count()===1,await page.locator('#silhouette svg').count(),1);
      for(const label of ['Photo identity','SrcSet identity','Chosen name','Labelled person']) {
        check(run,`AV-A1-${label}`,await page.getByRole('img',{name:label,exact:true}).count()===1,await page.getByRole('img',{name:label,exact:true}).count(),1);
      }
      check(run,'AV-A1-decorative',await page.locator('#silhouette').getAttribute('aria-hidden')==='true',await page.locator('#silhouette').getAttribute('aria-hidden'),'true');
      check(run,'AV-A1-explicit-hidden',await page.getByRole('img',{name:'Suppressed person',exact:true}).count()===0,await page.getByRole('img',{name:'Suppressed person',exact:true}).count(),0);
      run.srcSet=await page.locator('#srcset-only img').evaluate((n:HTMLImageElement)=>({src:n.currentSrc,naturalWidth:n.naturalWidth,srcSet:n.srcset,sizes:n.sizes}));
      run.nativeHidden={root:await rect(page,'#root-hidden'),bare:await rect(page,'#bare-hidden'),image:await rect(page,'#image-hidden img'),bareImage:await rect(page,'#bare-image-hidden')};
      check(run,'AV-N1-root-hidden',run.nativeHidden.root.width===0&&run.nativeHidden.root.height===0,run.nativeHidden.root,'hidden bare span no box');
      check(run,'AV-N1-img-hidden',run.nativeHidden.image.width===0&&run.nativeHidden.image.height===0,run.nativeHidden.image,'hidden bare img no box');
      check(run,'AV-I1-ref',await page.evaluate(()=>window.avatarRefs.root instanceof HTMLSpanElement&&window.avatarRefs.root.id==='forwarded'),await page.evaluate(()=>window.avatarRefs.root?.tagName),'SPAN');
      check(run,'AV-I1-native-attrs',await page.locator('#forwarded').getAttribute('data-native')==='passed'&&await page.locator('#forwarded').getAttribute('title')==='Forwarded span',await page.locator('#forwarded').getAttribute('data-native'),'passed');
      await page.locator('#before').focus();await page.keyboard.press('Tab');
      check(run,'AV-I1-passive-tab',await page.evaluate(()=>document.activeElement?.id)==='scheme',await page.evaluate(()=>document.activeElement?.id),'scheme button (default avatars skipped)');
      await page.locator('#forwarded').click();
      await page.keyboard.press('Enter');
      check(run,'AV-I1-click-native',await page.evaluate(()=>window.avatarEvents.filter((e)=>e.type==='root-click').length)===1,await page.evaluate(()=>window.avatarEvents.filter((e)=>e.type==='root-click').length),1);
      if(motion==='no-preference') {
        await page.screenshot({path:`${out}/images/${prefix}-matrix.png`});
        await page.locator('#native-panel').screenshot({path:`${out}/images/${prefix}-native-hidden.png`});
      }
      const initial=await rect(page,'#dynamic');
      const neighbor=await rect(page,'#neighbor');
      const recorder=await recordMotion(page,{root:'#dynamic',image:'#dynamic img',neighbor:'#neighbor'},220);
      const snapshots:any[]=[];
      const capture=async(state:string)=> {
        snapshots.push({state,root:await rect(page,'#dynamic'),image:await page.locator('#dynamic img').count()?await rect(page,'#dynamic img'):null,aria:await page.locator('#dynamic').ariaSnapshot(),events:await page.evaluate(()=>window.avatarEvents)});
        if(name==='chromium'&&motion==='no-preference'){await page.locator('.dynamic-row').screenshot({path:`${out}/images/lifecycle-${state}.png`,animations:'allow'});}
      };
      await page.locator('#choose-slow').click();
      await page.waitForFunction(()=>document.querySelector('#dynamic img')?.hasAttribute('data-loading'));
      await capture('loading');
      held.slow();
      await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('#dynamic img')?.naturalWidth>0&&!document.querySelector('#dynamic img')?.hasAttribute('data-loading'));
      await capture('success');
      await page.locator('#choose-error').click();
      await page.waitForFunction(()=>document.querySelector('#dynamic img')?.hasAttribute('data-error'));
      await capture('error');
      await page.locator('#choose-recovery').click();
      await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('#dynamic img')?.currentSrc.includes('recovery')&&document.querySelector<HTMLImageElement>('#dynamic img')?.naturalWidth>0);
      await capture('recovery');
      await page.waitForTimeout(80);
      const info={outputDir:`${out}/raw`,outputPath:(n:string)=>`${out}/raw/${prefix}-${n}`,attach:async()=>{}};
      const recording=await recorder.stop(info as any,'lifecycle-motion');
      const rules:any[]=[{id:'stable-root-x',kind:'range',target:'root',metric:'x',min:initial.x,max:initial.x},{id:'stable-root-y',kind:'range',target:'root',metric:'y',min:initial.y,max:initial.y},{id:'stable-root-width',kind:'range',target:'root',metric:'width',min:40,max:40},{id:'stable-root-height',kind:'range',target:'root',metric:'height',min:40,max:40},{id:'neighbor-x',kind:'relative',target:'neighbor',other:'root',metric:'x',min:neighbor.x-initial.x,max:neighbor.x-initial.x},{id:'image-root-x',kind:'relative',target:'image',other:'root',metric:'x',min:0,max:0},{id:'image-root-y',kind:'relative',target:'image',other:'root',metric:'y',min:0,max:0},{id:'image-contained',kind:'containment',target:'image',boundary:'root'}];
      run.motion=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,maxFrameGapMs:100,minSamples:2});
      run.motion.frames=recording.frames.length;
      run.motion.nativeAnimations=Math.max(...recording.frames.map((f:any)=>f.elements.root?.animations??0));
      check(run,'AV-M1-spatial',run.motion.violations.length===0,run.motion,'zero sampled violations (adequacy separately required)');
      check(run,'AV-M1-cadence',run.motion.samplingAdequate,run.motion.samplingAdequate,'complete paired geometry, <=100ms max gap');
      run.lifecycle=snapshots;
      check(run,'AV-S1-pending-fallback',snapshots[0].root.text==='SR'&&snapshots[0].image.visibility==='hidden',snapshots[0],'SR visible; image hidden');
      check(run,'AV-S1-success-fallback',snapshots[1].root.text===''&&snapshots[1].image.visibility==='visible',snapshots[1],'image visible; fallback gone');
      check(run,'AV-S1-error-fallback',snapshots[2].root.text==='SR'&&snapshots[2].image.visibility==='hidden',snapshots[2],'SR visible; broken image hidden');
      check(run,'AV-S2-callbacks',await page.evaluate(()=>window.avatarEvents.filter((e)=>['load','error'].includes(e.type)).map((e)=>e.type).join(','))==='load,error,load',await page.evaluate(()=>window.avatarEvents.filter((e)=>['load','error'].includes(e.type)).map((e)=>e.type)),'load,error,load exactly once');
      check(run,'AV-S2-image-ref',await page.evaluate(()=>window.avatarRefs.dynamicImage instanceof HTMLImageElement&&window.avatarRefs.dynamicImage.dataset.imageProp==='forwarded'),await page.evaluate(()=>window.avatarRefs.dynamicImage?.tagName),'IMG');
      await page.locator('#choose-old').click();
      await page.waitForFunction(()=>document.querySelector('#dynamic img')?.hasAttribute('data-loading'));
      await page.locator('#choose-new').click();
      await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('#dynamic img')?.currentSrc.includes('/new.svg')&&document.querySelector<HTMLImageElement>('#dynamic img')?.naturalWidth>0);
      held.old();await page.waitForTimeout(120);
      const latest=await page.locator('#dynamic img').evaluate((n:HTMLImageElement)=>({src:n.currentSrc,width:n.naturalWidth}));
      check(run,'AV-S2-latest-source',latest.src.includes('/new.svg')&&latest.width===160,latest,'new.svg remains displayed');
      await page.locator('#choose-empty').click();
      check(run,'AV-S1-no-source',await page.locator('#dynamic').textContent()==='SR'&&await page.locator('#dynamic img').count()===0,{text:await page.locator('#dynamic').textContent(),count:await page.locator('#dynamic img').count()},'SR no image');
      const axe=await new AxeBuilder({page}).include('#audit-root').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
      run.axe=axe.violations;
      check(run,'AV-A1-axe',axe.violations.length===0,axe.violations.map((v)=>({id:v.id,impact:v.impact,nodes:v.nodes.map((n)=>n.target)})),[]);
      await page.locator('#scheme').click();
      run.dark=await rect(page,'#medium-circular');
      run.nestedDark=await rect(page,'#nested-dark');
      if(name==='chromium'&&motion==='no-preference') {await page.screenshot({path:`${out}/images/chromium-dark.png`});}
      await page.locator('#direction').click();
      await page.setViewportSize({width:320,height:1100});
      run.constrained=await rect(page,'#constrained');
      run.responsive=await page.evaluate(()=>({inner:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,dir:document.querySelector('[data-harness-version]')?.getAttribute('dir')}));
      check(run,'AV-G1-constrained',Math.abs(run.constrained.width-56)<=0.5,run.constrained,56);
      check(run,'AV-L1-responsive-scroll',run.responsive.scroll<=run.responsive.inner,run.responsive,'no document horizontal scroll at320px');
      check(run,'AV-X1-list',Math.abs((await rect(page,'#in-list')).width-40)<=0.5,await rect(page,'#in-list'),40);
      if(motion==='no-preference') {await page.screenshot({path:`${out}/images/${prefix}-rtl320.png`});}
      await page.setViewportSize({width:1000,height:1800});
      await page.locator('#open-dialog').click();
      await page.locator('#dialog-avatar').waitFor();
      await page.locator('#open-popover').click();
      await page.locator('#popover-avatar').waitFor();
      await page.locator('#nested-action').click();
      check(run,'AV-X1-nested-avatar',await page.getByRole('img',{name:'Popover identity',exact:true}).count()===1,await rect(page,'#popover-avatar'),'named40px avatar in nested overlay');
      if(name==='chromium'&&motion==='no-preference'){await page.screenshot({path:`${out}/images/nested-overlays.png`});}
      await page.keyboard.press('Escape');
      await page.locator('#close-dialog').click();
      run.lazyBefore=run.requests.filter((r:any)=>r.source==='lazy').length;
      await page.locator('#lazy').scrollIntoViewIfNeeded();
      await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('#lazy img')?.naturalWidth>0);
      run.lazyAfter=run.requests.filter((r:any)=>r.source==='lazy').length;
      check(run,'AV-S2-lazy',run.lazyAfter===1, {before:run.lazyBefore,after:run.lazyAfter},'one actual request upon approach (browser threshold may preload)');
      if(name==='chromium'&&motion==='no-preference'){
        await page.evaluate(()=>scrollTo(0,0));
        await page.emulateMedia({forcedColors:'active'});
        run.forced=await rect(page,'#medium-circular');
        check(run,'AV-V1-forced-boundary',run.forced.border==='1px',run.forced,'1px system-color boundary');
        await page.screenshot({path:`${out}/images/chromium-forced-colors.png`});
      }
    } catch(error) {run.fatal=String(error);run.fatalStack=(error as Error).stack;await page.screenshot({path:`${out}/images/${prefix}-fatal.png`}).catch(()=>{});}
    for(const release of Object.values(held)){release();}
    await writeFile(`${out}/raw/${prefix}-results.json`,JSON.stringify(run,null,2));
    console.log(JSON.stringify({browser:name,motion,checks:run.checks.length,failures:run.checks.filter((c:any)=>!c.pass).map((c:any)=>c.id),fatal:run.fatal,motionEvidence:run.motion}));
    await context.close();
  }
  await browser.close();
}
await writeFile(`${out}/raw/audit-results.json`,JSON.stringify(output,null,2));
console.log('Audit saved.');
