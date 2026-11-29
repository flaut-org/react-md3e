import { chromium,firefox,webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile,mkdir } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir='test-results/ui-review/2026-11-28/list-item';
const base=`http://127.0.0.1:6206/${dir}/harness-v3.html`;
const out:any={startedAt:new Date().toISOString(),browsers:[],checks:[],console:[]};
const save=()=>writeFile(`${dir}/raw/investigate-v3.json`,JSON.stringify(out,null,2));
const focus=(p:any)=>p.evaluate(()=>({id:document.activeElement?.id,role:document.activeElement?.getAttribute('role'),name:document.activeElement?.getAttribute('aria-label')}));
const events=(p:any)=>p.evaluate(()=>window.events);
const load=async(p:any,q:string)=>{await p.goto(base+q,{waitUntil:'networkidle'});await p.locator('[data-harness-version="v3"]').waitFor();await p.evaluate(()=>document.fonts.ready);};
const shot=(p:any,n:string,fullPage=true)=>p.screenshot({path:`${dir}/images/${n}.png`,fullPage,animations:'allow'});
for(const [name,type] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const){
  await mkdir('/private/tmp/react-md3e-qa-firefox-list-item',{recursive:true});
  const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-list-item'}}:{})});
  out.browsers.push({name,version:browser.version()});
  const ctx=await browser.newContext({viewport:{width:850,height:850}});
  const p=await ctx.newPage();p.setDefaultTimeout(10000);
  p.on('pageerror',(e:any)=>out.console.push({browser:name,type:'pageerror',message:e.message}));
  p.on('console',(m:any)=>{if(['warning','error'].includes(m.type()))out.console.push({browser:name,type:m.type(),message:m.text()});});
  try{
    await load(p,'?case=input');
    const tabState=()=>p.locator('#input-list button,#input-list input').evaluateAll((ns:any[])=>ns.map((n:any)=>({id:n.id,tabIndex:n.tabIndex,type:n.type,hidden:n.hidden,disabled:n.disabled})));
    const record:any={browser:name,initial:await tabState(),journey:[]};
    await p.locator('#before').focus();
    for(const key of ['Tab','ArrowRight','ArrowRight','Home','End','Tab','Shift+Tab']){await p.keyboard.press(key);record.journey.push({key,focus:await focus(p),tabs:await tabState()});}
    await p.locator('#ordinary-input').click();await p.keyboard.press('ArrowLeft');await p.keyboard.type('X');
    record.pointerControl={focus:await focus(p),value:await p.locator('#ordinary-input').inputValue()};
    await p.locator('#native-before').focus();record.nativeJourney=[];
    for(const key of ['Tab','Tab','Tab','Tab','Shift+Tab']){await p.keyboard.press(key);record.nativeJourney.push({key,focus:await focus(p)});}
    if(name==='webkit'){await p.locator('#native-before').focus();await p.keyboard.press('Alt+Tab');record.nativeAltTab=await focus(p);}
    out.checks.push({id:`${name}-supplementary-input`,...record});
    await shot(p,`${name}-supplementary-input`);

    await load(p,'?case=actions&omitHidden');
    const link:any={browser:name,activations:[]};
    for(const key of ['Space','Enter']){await p.locator('#link').focus();const before=(await events(p)).filter((e:any)=>e.type==='link').length;await p.keyboard.press(key);link.activations.push({key,before,after:(await events(p)).filter((e:any)=>e.type==='link').length,focus:await focus(p),hash:await p.evaluate(()=>location.hash)});}
    await p.locator('#link').click();link.events=await events(p);
    link.aria=await p.locator('#link').ariaSnapshot();
    out.checks.push({id:`${name}-link-control`,...link});
    if(name==='chromium'){out.actionAxe=await new AxeBuilder({page:p}).include('#allocated-parent').analyze();await p.locator('#primary').hover();await shot(p,'chromium-action-hover');await p.locator('#primary').focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');await p.keyboard.press('ArrowRight');await shot(p,'chromium-action-focus');}

    const hidden:any={browser:name,cases:[]};
    for(const q of ['?case=actions','?case=selection']){
      await load(p,q);
      const row=q.includes('actions')?'#hidden-action-row':'#hidden-option-row';
      const target=q.includes('actions')?'#hidden-action':'#hidden-option-row [role=option]';
      const geom=await p.locator(row).evaluate((n:any)=>({hidden:n.hidden,display:getComputedStyle(n).display,rendered:!!n.getClientRects().length,rect:n.getBoundingClientRect().toJSON()}));
      await p.locator(target).click();
      hidden.cases.push({q,geom,focus:await focus(p),events:await events(p),selected:q.includes('selection')?await p.locator('#single-value').textContent():undefined});
      await shot(p,`${name}-hidden-${q.includes('actions')?'action':'option'}`);
    }
    out.checks.push({id:`${name}-native-hidden-rows`,...hidden});

    if(name==='chromium'){
      await load(p,'?case=expansion&keep&width=240&clip&dir=rtl&scheme=dark');
      await p.locator('#expand-trigger').click();await p.waitForTimeout(600);await p.locator('#nested-action').click();await p.locator('#popover-trigger').click();await p.locator('#popover-action').click();
      out.checks.push({id:'chromium-constrained-rtl-overlay',events:await events(p),bounds:await p.locator('#popover-action').evaluate((n:any)=>{const r=n.getBoundingClientRect();return{rect:r.toJSON(),hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('#popover-action')?.id};})});
      await shot(p,'chromium-constrained-rtl-overlay',false);
      await p.keyboard.press('Escape');
      await load(p,'?case=expansion&fixed');await p.locator('#controlled-trigger').click();out.checks.push({id:'controlled-fixed',expanded:await p.locator('#controlled-trigger').getAttribute('aria-expanded'),events:await events(p)});
      await load(p,'?case=selection&dir=rtl&scheme=dark&brand=expressive');
      await p.emulateMedia({forcedColors:'active'});await p.locator('#select-b [role=option]').focus();await p.keyboard.press('Space');await p.waitForTimeout(400);await shot(p,'chromium-forced-colors-rtl');
      out.checks.push({id:'forced-colors',aria:await p.locator('#single').ariaSnapshot(),styles:await p.locator('#select-b').evaluate((n:any)=>({bg:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color}))});
      await p.emulateMedia({forcedColors:'none'});
    }
  }catch(e:any){out.checks.push({id:`${name}-error`,error:e.stack});await shot(p,`${name}-v3-error`).catch(()=>{});}
  await ctx.close();await save();

  if(name==='chromium'){
    const touch=await browser.newContext({viewport:{width:320,height:640},isMobile:true,hasTouch:true,deviceScaleFactor:1});const t=await touch.newPage();t.setDefaultTimeout(10000);
    await load(t,'?case=actions&omitHidden&width=288');
    const actualViewport=await t.evaluate(()=>({innerWidth,client:document.documentElement.clientWidth,screen:screen.width}));
    await t.getByRole('checkbox',{name:'Offline',exact:true}).tap();await t.locator('#save').tap();await t.locator('#primary').tap();
    out.checks.push({id:'touch-actions',actualViewport,events:await events(t),targets:await t.locator('#multi [role=checkbox],#save,#primary').evaluateAll((ns:any[])=>ns.map((n:any)=>({role:n.getAttribute('role'),id:n.id,rect:n.getBoundingClientRect().toJSON()})))});
    await shot(t,'chromium-touch-actions',false);
    await load(t,'?case=selection&width=288');await t.locator('#select-b [role=option]').tap();out.checks.push({id:'touch-selection',selected:await t.locator('#single-value').textContent(),events:await events(t)});
    await load(t,'?case=expansion&width=288&keep');await t.locator('#expand-trigger').tap();await t.waitForTimeout(600);await t.locator('#panel-input').fill('Touch note');await t.locator('#expand-trigger').tap();out.checks.push({id:'touch-disclosure',expanded:await t.locator('#expand-trigger').getAttribute('aria-expanded'),inert:await t.locator('#expand-panel').getAttribute('inert'),events:await events(t)});
    await touch.close();

    const reduced=await browser.newContext({viewport:{width:850,height:700},reducedMotion:'reduce',recordVideo:{dir:`${dir}/videos`,size:{width:850,height:700}}});const r=await reduced.newPage();await load(r,'?case=selection');
    await r.evaluate(()=>{window.radioSamples=[];let count=0;const sample=()=>{const n=document.querySelector('#select-b [data-indicator="radio"]');const s=getComputedStyle(n,'::after');window.radioSamples.push({time:performance.now(),opacity:s.opacity,transition:s.transition,selected:document.querySelector('#select-b [role=option]').getAttribute('aria-selected')});if(++count<55)requestAnimationFrame(sample);};sample();});
    const recorder=await recordMotion(r,{row:'#select-b',control:'#select-b [role=option]',indicator:'#select-b [data-indicator="radio"]'},150);
    await r.locator('#select-b [role=option]').click();await r.waitForTimeout(850);
    const data=await recorder.stop({outputDir:`${dir}/raw`,outputPath:(f:string)=>`${dir}/raw/reduced-radio-${f}`,attach:async()=>{}} as any,'geometry');
    const samples=await r.evaluate(()=>window.radioSamples);out.checks.push({id:'reduced-radio',media:await r.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),samples,geometry:analyzeSpatialConstraints(data,[{id:'control-row-x',kind:'relative',target:'control',other:'row',metric:'x',min:0,max:0},{id:'control-row-width',kind:'relative',target:'control',other:'row',metric:'width',min:0,max:0}],{tolerancePx:.5,maxFrameGapMs:100,minSamples:2})});
    await shot(r,'chromium-reduced-radio-final');const video=r.video();await reduced.close();out.checks.push({id:'reduced-radio-video',path:await video.path()});

    const ssr=await browser.newContext({viewport:{width:1100,height:850}});const s=await ssr.newPage();const errors=[];s.on('pageerror',(e:any)=>errors.push(e.message));s.on('console',(m:any)=>{if(m.type()==='error')errors.push(m.text());});
    const response=await s.request.get('http://127.0.0.1:3100/lists');const html=await response.text();await writeFile(`${dir}/raw/next-lists-server.html`,html);
    await s.goto('http://127.0.0.1:3100/lists',{waitUntil:'networkidle'});await s.locator('[data-testid=static-list]').waitFor();await shot(s,'production-next-lists');
    out.checks.push({id:'ssr-hydration',status:response.status(),serverStaticList:html.includes('data-testid="static-list"'),serverOneLine:html.includes('One-line row'),hydratedStaticItems:await s.locator('[data-testid=static-list] > li').count(),errors});await ssr.close();
  }
  await browser.close();await save();
}
out.finishedAt=new Date().toISOString();await save();console.log(JSON.stringify({browsers:out.browsers,checks:out.checks.map((x:any)=>({id:x.id,error:x.error,path:x.path})),console:out.console,finishedAt:out.finishedAt},null,2));
