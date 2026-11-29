import { mkdir, writeFile, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = path.dirname(fileURLToPath(import.meta.url));
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/harness.html';
const evidence = { startedAt:new Date().toISOString(), discoverySavedAt:(await stat(path.join(out,'initial-inventory.md'))).mtime.toISOString(), browsers:[], checks:[], logs:[], images:[], limits:[] };
const roles = ['displayLarge','displayMedium','displaySmall','headlineLarge','headlineMedium','headlineSmall','titleLarge','titleMedium','titleSmall','bodyLarge','bodyMedium','bodySmall','labelLarge','labelMedium','labelSmall'];
const sizes = [57,45,36,32,28,24,22,16,14,16,14,12,14,12,11];
const lines = [64,52,44,40,36,32,28,24,20,24,20,16,20,16,16];
const emphasizedTracking = [0,0,0,0,0,0,0,.15,.1,.15,.25,.4,.1,.5,.5];
const custom = JSON.parse(await readFile(path.join(out,'custom-theme.json'),'utf8'));
const check = (id,name,condition,detail) => evidence.checks.push({id,name,status:condition?'PASS':'FAIL',detail});
const save = async () => writeFile(path.join(out,'raw-results.json'), JSON.stringify(evidence,null,2));
const shot = async (page,name,fullPage=true) => {
  await page.screenshot({path:path.join(out,name),fullPage,animations:'allow'});
  evidence.images.push(name);
};
const ready = async (page,url) => {
  await page.goto(url,{waitUntil:'load'});
  await page.waitForSelector('[data-harness-version="typography-v1"]');
  await page.evaluate(() => document.fonts.ready);
};
const measure = async (page,selector) => page.locator(selector).evaluate((node) => {
  const s=getComputedStyle(node), r=node.getBoundingClientRect();
  return {tag:node.tagName, text:node.textContent, fontFamily:s.fontFamily,fontSize:parseFloat(s.fontSize),lineHeight:parseFloat(s.lineHeight),fontWeight:s.fontWeight,letterSpacing:s.letterSpacing==='normal'?0:parseFloat(s.letterSpacing),fontStyle:s.fontStyle, color:s.color,background:s.backgroundColor,display:s.display,whiteSpace:s.whiteSpace,overflow:s.overflow,textOverflow:s.textOverflow,textAlign:s.textAlign,direction:s.direction,margin:s.margin,forcedColorAdjust:s.forcedColorAdjust,transform:s.transform,animations:node.getAnimations().length,scrollWidth:node.scrollWidth,clientWidth:node.clientWidth,scrollHeight:node.scrollHeight,clientHeight:node.clientHeight,x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom,role:node.getAttribute('role'),tabindex:node.getAttribute('tabindex')};
});
const near=(a,b)=>Math.abs(a-b)<=.02;
const rgb=(hex)=>`rgb(${hex.slice(1).match(/../g).map(x=>parseInt(x,16)).join(', ')})`;
const staticInfo = {outputDir:out,outputPath:(name)=>path.join(out,name),attach:async()=>{}};

for (const [name,engine] of Object.entries({chromium,firefox,webkit})) {
  let browser;
  try {
    const env={...process.env};
    if(name==='firefox') {
      await mkdir('/private/tmp/react-md3e-qa-firefox-typography',{recursive:true});
      env.CFFIXED_USER_HOME='/private/tmp/react-md3e-qa-firefox-typography';
    }
    browser=await engine.launch({headless:true,env});
    evidence.browsers.push({name,version:browser.version(),os:process.platform,arch:process.arch,firefoxAppData:name==='firefox'?env.CFFIXED_USER_HOME:undefined});
    const context=await browser.newContext({viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'en-US',timezoneId:'UTC',recordVideo:{dir:path.join(out,`video-${name}`),size:{width:1280,height:900}}});
    const page=await context.newPage();
    page.on('console',msg=>{if(['error','warning'].includes(msg.type())) evidence.logs.push({browser:name,type:msg.type(),text:msg.text(),url:page.url()});});
    page.on('pageerror',error=>evidence.logs.push({browser:name,type:'pageerror',text:error.message,url:page.url()}));
    if(!evidence.firstUiCheckAt) evidence.firstUiCheckAt=new Date().toISOString();
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-typography--type-scale&viewMode=story');
    await page.waitForSelector('.typography-example-row [data-md3-typography]');
    await page.evaluate(()=>document.fonts.ready);
    check('TYP-02',`${name}: built Storybook 30 roles`,await page.locator('.typography-example-row [data-md3-typography]').count()===30,{url:page.url()});
    await shot(page,`${name}-storybook-scale.png`);
    await ready(page,`${base}?view=scale`);
    const metrics=[];
    for(let i=0;i<roles.length;i++) {
      for(const emphasized of [false,true]) {
        const m=await measure(page,`[data-testid="${roles[i]}-${emphasized?'emphasized':'baseline'}"]`);
        metrics.push({role:roles[i],emphasized,...m});
        const bold=i===7||i===8||i>=12;
        const expectedWeight=emphasized?(bold?700:500):(bold?500:400);
        check('TYP-02',`${name}: ${roles[i]} ${emphasized?'emphasized':'baseline'} metrics`,near(m.fontSize,sizes[i])&&near(m.lineHeight,lines[i])&&Number(m.fontWeight)===expectedWeight&&(!emphasized||near(m.letterSpacing,emphasizedTracking[i])),{actual:m,expected:{size:sizes[i],lineHeight:lines[i],weight:expectedWeight,emphasizedTracking:emphasized?emphasizedTracking[i]:null}});
      }
    }
    await writeFile(path.join(out,`${name}-all-metrics.json`),JSON.stringify(metrics,null,2));
    await shot(page,`${name}-scale.png`);
    await ready(page,base);
    const defaults=await measure(page,'#default-text');
    check('TYP-01',`${name}: default inline semantics`,defaults.tag==='SPAN'&&defaults.fontSize===16&&defaults.role===null&&defaults.tabindex===null,defaults);
    const rich={};
    for(const selector of ['#rich-text strong','#rich-text b','#rich-text em','#rich-text i','#component-strong','#component-em','#inherit-regular','#inherit-emphasized']) rich[selector]=await measure(page,selector);
    check('TYP-03',`${name}: rich and independent semantic weight`,rich['#rich-text strong'].fontWeight==='700'&&rich['#rich-text b'].fontWeight==='700'&&rich['#rich-text em'].fontStyle==='italic'&&rich['#rich-text i'].fontStyle==='italic'&&rich['#component-strong'].fontWeight==='400'&&rich['#component-em'].fontStyle==='italic',rich);
    check('TYP-03',`${name}: explicit inherit independent of emphasized`,['#inherit-regular','#inherit-emphasized'].every(key=>near(rich[key].fontSize,21)&&near(rich[key].lineHeight,31)&&rich[key].fontWeight==='600'&&near(rich[key].letterSpacing,1.1)&&rich[key].fontFamily.includes('Georgia')),rich);
    const customRef=await page.evaluate(()=>({tag:window.auditCustomRef?.tagName,id:window.auditCustomRef?.id,title:window.auditCustomRef?.title,hasClass:window.auditCustomRef?.classList.contains('custom-link-class'),forwarded:window.auditCustomRef?.getAttribute('data-custom-forwarded')}));
    check('TYP-01',`${name}: custom native attrs/ref`,customRef.tag==='A'&&customRef.id==='custom-link'&&customRef.title==='Forwarded title'&&customRef.hasClass&&customRef.forwarded==='yes',customRef);
    await page.locator('#native-label').click();
    check('TYP-08',`${name}: native label focus`,await page.locator('#audit-input').evaluate(n=>document.activeElement===n),{});
    await page.locator('#native-link').focus();
    await page.keyboard.press('Enter');
    await page.locator('#native-link').click();
    await page.locator('#native-button').focus();
    await page.keyboard.press('Space');
    await page.locator('#native-button').click();
    await page.locator('#native-disabled').click({force:true});
    await page.locator('#custom-link').click();
    const events=await page.evaluate(()=>window.auditEvents);
    check('TYP-08',`${name}: exact native event forwarding`,JSON.stringify(events)===JSON.stringify(['link','link','button','button','custom']),events);
    await page.locator('#audit-input').focus();
    await page.keyboard.press('Tab');
    const focused=await page.evaluate(()=>document.activeElement?.id);
    check('TYP-08',`${name}: passive text not in Tab path`,focused==='native-link'||(name==='webkit'&&focused==='native-button'),{focused,webkitNativePolicy:name==='webkit'});
    await shot(page,`${name}-detail-focused.png`);
    const themeMetrics={};
    for(const selector of ['#outside-provider','#custom-brand','#custom-baseline','#custom-emphasized','#custom-primary','#nested-dark-text','#after-custom','#inherited-color','#subpath-text']) themeMetrics[selector]=await measure(page,selector);
    const tm=themeMetrics;
    check('TYP-06',`${name}: independent metric override and scope`,tm['#custom-brand'].fontFamily.includes('Georgia')&&near(tm['#custom-baseline'].fontSize,19)&&near(tm['#custom-baseline'].lineHeight,29)&&near(tm['#custom-emphasized'].fontSize,21)&&near(tm['#custom-emphasized'].lineHeight,31)&&tm['#custom-emphasized'].fontWeight==='600'&&near(tm['#nested-dark-text'].fontSize,19)&&near(tm['#after-custom'].fontSize,16)&&near(tm['#outside-provider'].fontSize,16)&&near(tm['#subpath-text'].fontSize,16),tm);
    check('TYP-06',`${name}: named color and nested dark`,tm['#custom-primary'].color===rgb(custom.schemes.light.primary)&&tm['#nested-dark-text'].color===rgb(custom.schemes.dark.onSurface)&&tm['#inherited-color'].color==='rgb(12, 70, 110)'&&tm['#inherited-color'].textAlign==='right',tm);
    const stylesBefore=await page.locator('style').count();
    for(let i=0;i<30;i++) await page.locator('#step-button').click();
    check('TYP-01',`${name}: rapid appearance updates end at consumer props`,await page.locator('#prop-state').getAttribute('data-step')==='30'&&await page.locator('#prop-state').getAttribute('data-variant')==='displayLarge'&&await page.locator('style').count()===stylesBefore,{stylesBefore,stylesAfter:await page.locator('style').count(),state:await measure(page,'#prop-state')});
    const axe=await new AxeBuilder({page}).analyze();
    await writeFile(path.join(out,`${name}-axe.json`),JSON.stringify(axe.violations,null,2));
    check('TYP-12',`${name}: axe consumer scan`,axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
    await page.locator('#open-dialog').click();
    await page.waitForSelector('#dialog-text');
    await page.locator('#open-popover').click();
    await page.waitForSelector('#popover-text');
    await page.locator('#popover-link').click();
    const overlay={dialog:await measure(page,'#dialog-text'),popover:await measure(page,'#popover-text'),events:await page.evaluate(()=>window.auditEvents)};
    check('TYP-10',`${name}: nested overlay text and native action`,overlay.dialog.text.includes('Київ')&&overlay.popover.text.includes('السفر')&&overlay.events.at(-1)==='nested'&&overlay.dialog.fontSize===16&&overlay.popover.fontSize===16,overlay);
    await shot(page,`${name}-overlay.png`,false);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await ready(page,`${base}?scheme=dark`);
    await shot(page,`${name}-dark-detail.png`);
    const dark=await measure(page,'#default-on-surface');
    check('TYP-06',`${name}: dark scope text distinct`,dark.color!=='rgb(0, 0, 0)',dark);
    await ready(page,`${base}?view=boundary&dir=rtl`);
    const alignment=[];
    for(const align of ['start','end','left','right','center','justify','inherit']) {
      alignment.push(await page.locator(`[data-align-case="${align}"]`).evaluate((node)=>{
        const s=getComputedStyle(node),box=node.getBoundingClientRect(),range=document.createRange(); range.selectNodeContents(node); const r=range.getBoundingClientRect();
        return {align:node.getAttribute('data-align-case'),computed:s.textAlign,direction:s.direction,box:{x:box.x,right:box.right},text:{x:r.x,right:r.right,width:r.width}};
      }));
    }
    check('TYP-07',`${name}: RTL logical and physical alignment`,alignment.every(a=>a.direction==='rtl'&&(a.align==='inherit'||a.computed===a.align))&&alignment.filter(a=>['start','right'].includes(a.align)).every(a=>Math.abs(a.box.right-a.text.right-7)<=.5)&&alignment.filter(a=>['end','left'].includes(a.align)).every(a=>Math.abs(a.text.x-a.box.x-7)<=.5),alignment);
    await shot(page,`${name}-rtl-boundary.png`);
    const block=await measure(page,'#nowrap-block'),inline=await measure(page,'#nowrap-inline');
    check('TYP-05',`${name}: constrained and native inline noWrap`,block.whiteSpace==='nowrap'&&block.overflow==='hidden'&&block.textOverflow==='ellipsis'&&block.scrollWidth>block.clientWidth&&block.text.includes('assistive technology')&&inline.display==='inline', {block,inline});
    for(const reduced of ['no-preference','reduce']) {
      await page.emulateMedia({reducedMotion:reduced});
      await page.locator('#flow-parent').scrollIntoViewIfNeeded();
      const initial=await measure(page,'#flow-text');
      const recorder=await recordMotion(page,{text:'#flow-text',parent:'#flow-parent',following:'#flow-following'},180);
      await page.locator('#flow-text').hover();
      await page.waitForTimeout(550);
      const recording=await recorder.stop(staticInfo,`${name}-static-${reduced}`);
      const rules=[{id:'flow-contained',kind:'containment',target:'text',boundary:'parent'},{id:'flow-inline-inset',kind:'relative',target:'text',other:'parent',metric:'x',min:13,max:13},{id:'flow-sibling-gap',kind:'gap',target:'text',other:'following',axis:'y',min:8,max:8},{id:'static-x',kind:'range',target:'text',metric:'x',min:initial.x,max:initial.x},{id:'static-y',kind:'range',target:'text',metric:'y',min:initial.y,max:initial.y}];
      const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:.5,minSamples:20,maxFrameGapMs:100});
      await writeFile(path.join(out,`${name}-static-${reduced}-analysis.json`),JSON.stringify(analysis,null,2));
      check('TYP-09',`${name}: ${reduced} paired static geometry`,analysis.samplingAdequate&&analysis.violations.length===0,{...analysis,frames:recording.frames.length,animations:Math.max(...recording.frames.map(f=>f.elements.text?.animations??0))});
    }
    await page.emulateMedia({reducedMotion:'no-preference'});
    for(const width of [320,768,1280]) {
      await page.setViewportSize({width,height:700});
      const geometry=await page.evaluate(()=>{
        const p=document.querySelector('#flow-parent'),t=document.querySelector('#flow-text'),f=document.querySelector('#flow-following');const box=(n)=>{const r=n.getBoundingClientRect();return {x:r.x,right:r.right,y:r.y,bottom:r.bottom,width:r.width,height:r.height};};
        return {viewport:innerWidth,docWidth:document.documentElement.scrollWidth,parent:box(p),text:box(t),following:box(f),textScroll:t.scrollWidth,textClient:t.clientWidth};
      });
      check('TYP-04',`${name}: reflow at ${width}px`,geometry.viewport===width&&geometry.docWidth<=width+1&&geometry.textScroll<=geometry.textClient+1&&geometry.following.y>=geometry.text.bottom-.5&&geometry.text.right<=geometry.parent.right+.5,geometry);
    }
    await page.setViewportSize({width:320,height:700});
    await page.evaluate(()=>document.documentElement.style.fontSize='32px');
    const enlarged=await measure(page,'#flow-text');
    check('TYP-04',`${name}: 200 percent root text reflow`,near(enlarged.fontSize,32)&&near(enlarged.lineHeight,48)&&enlarged.scrollWidth<=enlarged.clientWidth+1,enlarged);
    await shot(page,`${name}-320-200percent.png`);
    await ready(page,base);
    await page.emulateMedia({forcedColors:'active'});
    const forced=await measure(page,'#default-on-surface');
    check('TYP-12',`${name}: native forced-color adjustment`,forced.forcedColorAdjust==='auto',forced);
    await shot(page,`${name}-forced-colors.png`);
    await page.emulateMedia({forcedColors:'none'});
    await page.goto('http://127.0.0.1:3100/typography');
    await page.waitForSelector('[data-testid="type-bodyLarge"]');
    await page.evaluate(()=>document.fonts.ready);
    const production=await measure(page,'[data-testid="type-bodyLarge"]');
    check('TYP-11',`${name}: production hydration styled native text`,production.tag==='P'&&near(production.fontSize,18),production);
    await page.getByRole('button',{name:'Toggle emphasis'}).click();
    await page.getByTestId('typed-link').click();
    check('TYP-11',`${name}: production native event hydration`,await page.getByTestId('typography-followed').textContent()==='true'&&await page.getByTestId('toggled-type').getAttribute('data-ref-checked')==='true',{});
    await page.goto('http://127.0.0.1:3100/streaming');
    await page.waitForSelector('[data-testid="streamed-typography"]');
    const streamed=await measure(page,'[data-testid="streamed-typography"]');
    check('TYP-11',`${name}: streamed Typography styled`,near(streamed.fontSize,24),streamed);
    const nojs=await browser.newContext({viewport:{width:1280,height:900},javaScriptEnabled:false});
    const nojsPage=await nojs.newPage();
    await nojsPage.goto('http://127.0.0.1:3100/typography');
    const nojsBody=await measure(nojsPage,'[data-testid="type-bodyLarge"]');
    check('TYP-11',`${name}: no-JS production server styling`,near(nojsBody.fontSize,18)&&nojsBody.tag==='P'&&await nojsPage.locator('.typography-gallery [data-md3-typography]').count()===30,nojsBody);
    await shot(nojsPage,`${name}-production-nojs.png`);
    await nojs.close();
    await context.close();
    if(name==='chromium') {
      const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
      const tp=await touch.newPage();
      await ready(tp,base);
      const viewport=await tp.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth}));
      await tp.locator('#native-label').tap();
      const focus=await tp.locator('#audit-input').evaluate(n=>n===document.activeElement);
      await tp.locator('#native-button').tap();
      await tp.locator('#native-link').tap();
      const ev=await tp.evaluate(()=>window.auditEvents);
      check('TYP-08','chromium: emulated touch/native viewport',viewport.innerWidth===390&&viewport.clientWidth===390&&focus&&JSON.stringify(ev)===JSON.stringify(['button','link']),{viewport,focus,events:ev});
      await shot(tp,'chromium-touch.png');
      await touch.close();
    }
    await browser.close();
    browser=null;
  } catch(error) {
    evidence.limits.push({browser:name,error:error.stack});
    console.error(`${name}: ${error.stack}`);
    if(browser) await browser.close();
  }
  await save();
  console.log(JSON.stringify({browser:name,checks:evidence.checks.filter(x=>x.name.startsWith(name)).length,failed:evidence.checks.filter(x=>x.name.startsWith(name)&&x.status==='FAIL').map(x=>x.name)}));
}
evidence.completedAt=new Date().toISOString();
await save();
console.log(JSON.stringify({completedAt:evidence.completedAt,checks:evidence.checks.length,failures:evidence.checks.filter(x=>x.status==='FAIL').map(x=>({id:x.id,name:x.name})),limits:evidence.limits}));
