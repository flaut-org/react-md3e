import {chromium,firefox,webkit} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.resolve('test-results/ui-review/2026-11-28/button');
const results={firstUiCheckAt:new Date().toISOString(),browsers:[],runs:[],errors:[]};
const info={outputDir:dir,outputPath:(n)=>path.join(dir,n),attach:async()=>{}};
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button/harness.html';
async function box(p,id){return p.getByTestId(id).boundingBox();}
async function details(p,id){return p.getByTestId(id).evaluate(el=>({tag:el.tagName,role:el.getAttribute('role'),pressed:el.getAttribute('aria-pressed'),busy:el.getAttribute('aria-busy'),disabled:el.getAttribute('disabled'),ariaDisabled:el.getAttribute('aria-disabled'),tabIndex:el.tabIndex,href:el.getAttribute('href'),type:el.getAttribute('type'),width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,label:el.textContent,outline:getComputedStyle(el).outline,borderRadius:getComputedStyle(el).borderRadius}));}
for (const [name,engine] of Object.entries({firefox})){
 let browser;
 try{
 await fs.mkdir('/private/tmp/react-md3e-qa-firefox-button',{recursive:true}); browser=await engine.launch({env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button'}});results.browsers.push({name,version:browser.version()});
 const context=await browser.newContext({viewport:{width:1100,height:900},deviceScaleFactor:1});
 const p=await context.newPage();const consoleErrors=[];p.on('pageerror',e=>consoleErrors.push(String(e)));
 await p.goto(url); await p.getByTestId('default').waitFor();await p.evaluate(()=>document.fonts.ready);
 const run={name,consoleErrors};
 run.heights={};for(const size of ['extraSmall','small','medium','large','extraLarge'])run.heights[size]=await details(p,`filled-${size}`);
 await p.getByTestId('default').click(); await p.getByTestId('default').focus();await p.keyboard.press('Enter');await p.keyboard.press('Space');
 await p.getByTestId('submit').click();await p.getByTestId('frozen').click();await p.getByTestId('frozen').press('Space');run.frozen=await details(p,'frozen');
 await p.getByTestId('div-button').focus();await p.keyboard.press('Enter');await p.keyboard.press('Space');
 await p.getByTestId('link').click();await p.getByTestId('custom-link').focus();await p.keyboard.press('Enter');run.links={link:await details(p,'link'),disabled:await details(p,'disabled-link'),custom:await details(p,'custom-link')};
 run.loadingBefore={button:await box(p,'loading'),neighbor:await box(p,'neighbor')};await p.evaluate(()=>window.setLoading(true));await p.waitForTimeout(70);run.loading=await details(p,'loading');run.loadingAfter={button:await box(p,'loading'),neighbor:await box(p,'neighbor')};
 const loadBox=await box(p,'loading');await p.mouse.click(loadBox.x+loadBox.width/2,loadBox.y+loadBox.height/2);run.events=await p.evaluate(()=>window.qaEvents);
 await p.evaluate(()=>window.setLoading(false));await p.getByTestId('dialog-trigger').click();await p.getByTestId('dialog-close').click();await p.waitForTimeout(150);run.dialogFocus=await p.evaluate(()=>document.activeElement?.getAttribute('data-testid'));
 const target=await box(p,'target-one');await p.mouse.click(target.x+30,target.y-6);run.extendedTargetEvents=await p.evaluate(()=>window.qaEvents.filter(e=>e.name.startsWith('target')));
 await p.getByTestId('no-ripple').focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');run.focus=await details(p,'no-ripple');
 await p.screenshot({path:path.join(dir,`${name}-normal.png`),fullPage:true});
 const axe=await new AxeBuilder({page:p}).include('#controls').analyze();run.axe=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
 await p.setViewportSize({width:320,height:760});await p.evaluate(()=>{document.documentElement.style.fontSize='200%';document.querySelector('#boundary').scrollIntoView();});
 run.largeText=await p.getByTestId('full-long').evaluate(el=>{const label=el.querySelector('span:not([aria-hidden])');const b=el.getBoundingClientRect(),r=label.getBoundingClientRect();return {button:{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right},label:{x:r.x,y:r.y,width:r.width,height:r.height,right:r.right},viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,font:getComputedStyle(el).fontSize};});
 await p.getByTestId('full-long').screenshot({path:path.join(dir,`${name}-long-label-crop.png`)});await p.screenshot({path:path.join(dir,`${name}-large-text.png`)});
 await p.evaluate(()=>{document.documentElement.style.fontSize='';document.documentElement.dir='rtl';window.setMode('dark');});await p.setViewportSize({width:1100,height:900});await p.getByTestId('motion-button').scrollIntoViewIfNeeded();
 await p.screenshot({path:path.join(dir,`${name}-dark-rtl.png`)});
 for(const mode of ['no-preference','reduce']){
 await p.emulateMedia({reducedMotion:mode});await p.getByTestId('motion-button').scrollIntoViewIfNeeded();
 const before=await box(p,'motion-button'),neigh=await box(p,'motion-neighbor');
 const rec=await recordMotion(p,{button:'[data-testid="motion-button"]',neighbor:'[data-testid="motion-neighbor"]'});
 const b=await box(p,'motion-button');await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
 await p.waitForTimeout(50);await p.screenshot({path:path.join(dir,`${name}-${mode}-press-50.png`)});await p.waitForTimeout(90);await p.screenshot({path:path.join(dir,`${name}-${mode}-press-140.png`)});await p.mouse.up();await p.waitForTimeout(450);
 const motion=await rec.stop(info,`${name}-${mode}-motion`);const analysis=analyzeSpatialConstraints(motion,[{id:'BTN-A08-width',kind:'range',target:'button',metric:'width',min:before.width-.5,max:before.width+.5},{id:'BTN-A08-anchor',kind:'relative',target:'button',other:'neighbor',metric:'x',min:before.x-neigh.x-.5,max:before.x-neigh.x+.5}],{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});
 (run.motion??=[]).push({mode,analysis,frames:motion.frames.length,inks:await p.locator('[data-md3-ripple-ink]').count(),transition:await p.getByTestId('motion-button').evaluate(el=>getComputedStyle(el).transition)});
 }
 for(let i=0;i<8;i++)await p.getByTestId('motion-button').click({delay:5});await p.waitForTimeout(700);run.rapidInkCount=await p.locator('[data-md3-ripple-ink]').count();
 if(name==='chromium'){
 await p.emulateMedia({forcedColors:'active'});await p.getByTestId('no-ripple').focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');await p.screenshot({path:path.join(dir,'chromium-forced-colors.png')});run.forced=await details(p,'no-ripple');
 const touchContext=await browser.newContext({viewport:{width:390,height:740},hasTouch:true,isMobile:true});const t=await touchContext.newPage();await t.goto(url);await t.getByTestId('default').tap();await t.waitForTimeout(700);run.touchEvents=await t.evaluate(()=>window.qaEvents);await touchContext.close();
 const story=await context.newPage();await story.goto('http://127.0.0.1:6106/iframe.html?id=components-button--variants&viewMode=story');await story.locator('[data-md3-button]').first().waitFor();await story.screenshot({path:path.join(dir,'storybook-variants.png'),fullPage:true});await story.close();
 }
 results.runs.push(run);await context.close();
 }catch(e){results.errors.push({name,error:String(e),stack:e.stack});}finally{await browser?.close();}
 await fs.writeFile(path.join(dir,'firefox-results.json'),JSON.stringify(results,null,2));
}
console.log(JSON.stringify({browsers:results.browsers,runs:results.runs.map(r=>({name:r.name,events:r.events,largeText:r.largeText,axe:r.axe,motion:r.motion})),errors:results.errors},null,2));
