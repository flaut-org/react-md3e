import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {chromium,firefox,webkit} from '@playwright/test';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir='test-results/ui-review/2026-11-28/navigation-bar',art=dir+'/artifacts';
const text=await readFile(dir+'/harness-v1.tsx','utf8');
await writeFile(dir+'/harness-v2.tsx',text.replace('navigation-bar-v1','navigation-bar-v2').replace('id="audit-bar" aria-label="Audit destinations"','id="audit-bar" aria-label="Audit destinations" className="qa-forwarded-class" title="Forwarded native title" style={{outlineOffset:2}}'),{flag:'wx'});
await writeFile(dir+'/harness-v2.html',(await readFile(dir+'/harness.html','utf8')).replace('harness-v1.tsx','harness-v2.tsx'),{flag:'wx'});
const results={startedAt:new Date().toISOString(),browsers:[]};
const url='http://127.0.0.1:6206/'+dir+'/harness-v2.html';
try{
for(const [name,engine]of Object.entries({chromium,firefox,webkit})){
const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-navigation-bar'}}:{})});
try{
const ctx=await browser.newContext({viewport:{width:800,height:700},recordVideo:{dir:art+'/videos',size:{width:800,height:700}}});const p=await ctx.newPage();
await p.goto(url+'?icons=top&position=fixed&motion=standard&disabled=1');await p.locator('[data-harness-version="navigation-bar-v2"]').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(650);
const props=await p.locator('#audit-bar').evaluate(n=>({version:document.querySelector('[data-harness-version]').getAttribute('data-harness-version'),classForwarded:n.classList.contains('qa-forwarded-class'),title:n.title,outlineOffset:getComputedStyle(n).outlineOffset,refTag:window.__qa.refTag}));
await p.getByTestId('item-account').hover();await p.screenshot({path:art+`/${name}-disabled-hover-forwarding.png`,animations:'allow'});
const rec=await recordMotion(p,{bar:'#audit-bar',home:'[data-testid="item-home"]',account:'[data-testid="item-account"]',indicator:'[data-testid="item-account"] [data-md3-navigation-indicator]',icon:'[data-testid="item-account"] [data-md3-navigation-icon]',label:'[data-testid="item-account"] [data-md3-navigation-bottom-label]',surface:'[data-testid="item-account"] [data-md3-navigation-surface]'},200);
await p.getByTestId('item-account').click();await p.waitForTimeout(70);await p.setViewportSize({width:390,height:400});await p.getByTestId('item-home').click();await p.waitForTimeout(60);await p.getByTestId('item-account').click();await p.waitForTimeout(800);
const data=await rec.stop({outputDir:art,outputPath:f=>art+'/'+f,attach:async()=>{}},`${name}-standard-resize`);
const analysis=analyzeSpatialConstraints(data,[{id:'fixed-bottom',kind:'attachment',target:'bar',boundary:'viewport',edge:'bottom'},{id:'bar-height',kind:'range',target:'bar',metric:'height',min:64,max:64},{id:'icon-own-item',kind:'containment',target:'icon',boundary:'account'},{id:'label-own-item',kind:'containment',target:'label',boundary:'account'},{id:'indicator-own-item',kind:'containment',target:'indicator',boundary:'account'}],{tolerancePx:.5,maxFrameGapMs:50,minSamples:12});
const state=await p.evaluate(()=>({width:innerWidth,height:innerHeight,current:document.querySelector('#audit-bar [aria-current]')?.getAttribute('data-testid'),events:window.__qa.events}));
await ctx.close();results.browsers.push({name,version:browser.version(),props,state,analysis,samples:data.frames.length,intermediateSamples:data.frames.filter(f=>f.elements.indicator.width>.5&&f.elements.indicator.width<f.elements.surface.width-.5).length,video:await p.video().path()});
}finally{await browser.close()}
}
// RSC evidence was already captured; this verifies the production selected visual state after native settling.
const browser=await chromium.launch();try{const p=await browser.newPage({viewport:{width:900,height:700}});await p.goto('http://127.0.0.1:3100/navigation');await p.getByTestId('streamed-navigation-item').waitFor();await p.getByTestId('server-navigation').getByRole('button',{name:'Explore',exact:true}).click();await p.waitForTimeout(650);await p.screenshot({path:art+'/chromium-production-hydrated-settled.png',animations:'allow'});results.productionSettled={current:await p.getByTestId('server-navigation').getByRole('button',{name:'Explore',exact:true}).getAttribute('aria-current')};}finally{await browser.close()}
}finally{results.endedAt=new Date().toISOString();await writeFile(dir+'/final-controls-results.json',JSON.stringify(results,null,2))}
console.log(JSON.stringify(results,null,2));
