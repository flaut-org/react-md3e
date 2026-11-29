import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir,writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir='test-results/ui-review/2026-11-28/navigation-bar';
const art=`${dir}/artifacts`;
const base='http://127.0.0.1:6206/'+dir+'/harness.html';
const output={startedAt:new Date().toISOString(),firstUiCheckAt:null,browsers:[],errors:[]};
await mkdir(art,{recursive:true});
await mkdir('/private/tmp/react-md3e-qa-firefox-navigation-bar',{recursive:true});
const engines={chromium,firefox,webkit};
const focus=page=>page.evaluate(()=>document.activeElement?.getAttribute('data-testid')||document.activeElement?.id||document.activeElement?.getAttribute('aria-label')||document.activeElement?.tagName);
async function snapshot(page){return page.evaluate(()=>{
  const r=(n)=>{if(!n)return null;const b=n.getBoundingClientRect();const s=getComputedStyle(n);return{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom,display:s.display,opacity:s.opacity,fontSize:s.fontSize,lineHeight:s.lineHeight,overflowX:s.overflowX,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,scrollLeft:n.scrollLeft,rendered:n.getClientRects().length>0};};
  const bar=document.querySelector('#audit-bar')||document.querySelector('nav[data-md3-navigation="bar"]');
  return {viewport:{innerWidth,clientWidth:document.documentElement.clientWidth,height:innerHeight,rootFont:getComputedStyle(document.documentElement).fontSize},ref:window.__qa?.refTag,events:window.__qa?.events||[],bar:r(bar),boundary:r(document.querySelector('#boundary')),neighbor:r(document.querySelector('#neighbor')),current:bar?[...bar.querySelectorAll('[aria-current]')].map(n=>n.getAttribute('data-testid')||n.textContent):[],items:bar?[...bar.querySelectorAll('[data-md3-navigation-item]')].map(n=>({testid:n.getAttribute('data-testid'),text:n.innerText,current:n.getAttribute('aria-current'),role:n.getAttribute('role'),tabIndex:n.tabIndex,disabled:n.disabled||n.getAttribute('aria-disabled'),target:r(n),surface:r(n.querySelector('[data-md3-navigation-surface]')),indicator:r(n.querySelector('[data-md3-navigation-indicator]')),icon:r(n.querySelector('[data-md3-navigation-icon]')),inline:r(n.querySelector('[data-md3-navigation-inline-label]')),bottom:r(n.querySelector('[data-md3-navigation-bottom-label]'))})):[],hiddenNative:r(document.querySelector('#native-hidden')),forced:{matches:matchMedia('(forced-colors: active)').matches,supported:CSS.supports('forced-color-adjust','auto'),auto:document.querySelector('#forced-auto')?getComputedStyle(document.querySelector('#forced-auto')).color:null,none:document.querySelector('#forced-none')?getComputedStyle(document.querySelector('#forced-none')).color:null}};
});}
async function harness(page,params={},width=800){await page.setViewportSize({width,height:700});await page.goto(base+'?'+new URLSearchParams(params));await page.locator('[data-harness-version="navigation-bar-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);return snapshot(page);}
async function shot(page,name){await page.screenshot({path:`${art}/${name}.png`,animations:'allow'});}
for(const [name,engine] of Object.entries(engines)){
  let browser;
  const result={name,version:null,console:[],cases:[],motion:[],errors:[]};
  output.browsers.push(result);
  try{
    browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-navigation-bar'}}:{})});
    result.version=browser.version();
    const context=await browser.newContext({viewport:{width:800,height:700},colorScheme:'light'});
    const page=await context.newPage();
    page.on('console',msg=>{if(['warning','error'].includes(msg.type()))result.console.push({type:msg.type(),text:msg.text(),url:page.url()});});
    page.on('pageerror',err=>result.console.push({type:'pageerror',text:String(err),url:page.url()}));
    if(!output.firstUiCheckAt){output.firstUiCheckAt=new Date().toISOString();await writeFile(`${dir}/run-start.json`,JSON.stringify({firstUiCheckAt:output.firstUiCheckAt},null,2));}
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-navigationbar--flexible&viewMode=story&globals=colorScheme:light;brand:material;motionScheme:expressive;a11y.manual:!true');
    await page.getByRole('navigation',{name:'Primary destinations'}).waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await shot(page,`${name}-storybook-flexible`);
    const ax=await new AxeBuilder({page}).include('main').analyze();
    result.cases.push({id:'storybook',url:page.url(),aria:await page.getByRole('navigation').ariaSnapshot(),axe:ax.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),snapshot:await snapshot(page)});
    const geometries=[
      ['auto599',{icons:'auto'},599],['auto600',{icons:'auto'},600],['top320',{icons:'top'},320],['five320',{icons:'top',count:'5'},320],['inline600',{icons:'start',count:'5'},600],['baseline320',{variant:'baseline',icons:'start'},320],['text2top',{icons:'top',scale:'2'},320],['text2inline',{icons:'start',scale:'2'},600],['darkRtl',{icons:'start',color:'dark',brand:'forest',dir:'rtl'},800],['longRtl',{icons:'start',dir:'rtl',parent:'240',overflow:'hidden',long:'1'},390],['longTop',{icons:'top',parent:'240',overflow:'hidden',long:'1'},390],['bare',{icons:'top',bare:'1'},390],['hidden',{hidden:'1'},800]
    ];
    for(const [id,params,width] of geometries){
      const state=await harness(page,params,width);
      if(['text2top','text2inline','darkRtl','longRtl','longTop','hidden','bare','baseline320'].includes(id))await shot(page,`${name}-${id}`);
      result.cases.push({id,params,state});
    }
    for(const mode of ['normal','freeze','cancel-return','cancel-event','cancel-click']){
      await harness(page,{icons:'top',mode,controlled:mode==='normal'?'1':'0'});
      await page.getByTestId('item-saved').click();await page.waitForTimeout(100);
      const once=await snapshot(page);
      await page.getByTestId('item-saved').click();
      result.cases.push({id:`selection-${mode}`,once,twice:await snapshot(page)});
    }
    await harness(page,{icons:'top',controlled:'1'});
    await page.getByTestId('item-saved').click();await page.getByText('Filter saved',{exact:true}).click();const filtered=await snapshot(page);await page.getByText('Filter saved',{exact:true}).click();result.cases.push({id:'filter-preserves',filtered,restored:await snapshot(page)});
    await page.getByText('Clear externally',{exact:true}).click();result.cases.push({id:'controlled-null',state:await snapshot(page)});
    for(const entry of ['keyboard-first','pointer-first']){
      await harness(page,{icons:'top',disabled:'1'});
      if(entry==='pointer-first')await page.getByTestId('item-home').click();
      else await page.locator('#before').click();
      const sequence=[];
      for(let i=0;i<4;i++){await page.keyboard.press('Tab');sequence.push(await focus(page));}
      const backwards=[];for(let i=0;i<3;i++){await page.keyboard.press('Shift+Tab');backwards.push(await focus(page));}
      const beforeState=await snapshot(page);
      await page.getByTestId('item-account').focus();await page.keyboard.press('Space');
      result.cases.push({id:entry,sequence,backwards,beforeState,afterSpace:await snapshot(page)});
      if(name==='webkit'){
        await page.locator('#native-keys input').first().click();const native=[];for(let i=0;i<3;i++){await page.keyboard.press('Tab');native.push(await focus(page));}
        await page.locator('#before').click();const option=[];for(let i=0;i<3;i++){await page.keyboard.press('Alt+Tab');option.push(await focus(page));}
        result.cases.push({id:`${entry}-native-platform`,native,option});
      }
    }
    await harness(page,{icons:'top',links:'1'});
    await page.getByTestId('item-saved').focus();await page.keyboard.press('Enter');result.cases.push({id:'link-enter',url:page.url(),state:await snapshot(page)});
    await harness(page,{icons:'top'});await page.locator('#before').click();await page.keyboard.press(name==='webkit'?'Alt+Tab':'Tab');await shot(page,`${name}-keyboard-focus`);
    const a=await new AxeBuilder({page}).include('main').analyze();result.cases.push({id:'harness-axe',violations:a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});
    await harness(page,{icons:'top',position:'fixed'});result.cases.push({id:'fixed',state:await snapshot(page)});await page.setViewportSize({width:390,height:350});result.cases.push({id:'fixed-resized',state:await snapshot(page)});
    await harness(page,{icons:'top',position:'sticky',overflow:'auto',parent:'360'});await page.locator('#boundary').evaluate(n=>{n.scrollTop=100;});result.cases.push({id:'sticky',state:await snapshot(page)});
    await harness(page,{icons:'top',parent:'240',overflow:'hidden'});await page.getByTestId('open-dialog').click();await page.getByRole('alertdialog').waitFor();await page.getByRole('navigation',{name:'Dialog destinations'}).getByRole('button',{name:'Second',exact:true}).click();await shot(page,`${name}-dialog-integration`);await page.keyboard.press('Escape');await page.getByTestId('item-saved').click();result.cases.push({id:'dialog-integration',state:await snapshot(page)});
    await page.emulateMedia({forcedColors:'active'});await page.getByTestId('item-account').focus();await shot(page,`${name}-forced-colors`);result.cases.push({id:'forced-colors',state:await snapshot(page)});await page.emulateMedia({forcedColors:'none'});
    await context.close();
    const touchContext=await browser.newContext({viewport:{width:390,height:700},hasTouch:true,...(name==='firefox'?{}:{isMobile:true})});const touch=await touchContext.newPage();await harness(touch,{icons:'top'},390);await touch.getByTestId('item-saved').tap();result.cases.push({id:'touch',state:await snapshot(touch)});await touchContext.close();
    for(const reduced of [false,true]){
      const ctx=await browser.newContext({viewport:{width:800,height:700},reducedMotion:reduced?'reduce':'no-preference',recordVideo:{dir:`${art}/videos`,size:{width:800,height:700}}});
      const mp=await ctx.newPage();
      for(const icons of ['top','start']){
        await harness(mp,{icons},800);await mp.waitForTimeout(650);
        const selectors={bar:'#audit-bar',neighbor:'#neighbor',home:'[data-testid="item-home"]',saved:'[data-testid="item-saved"]',account:'[data-testid="item-account"]',indicator:'[data-testid="item-saved"] [data-md3-navigation-indicator]',icon:'[data-testid="item-saved"] [data-md3-navigation-icon]',label:`[data-testid="item-saved"] [data-md3-navigation-${icons==='top'?'bottom':'inline'}-label]`};
        const initial=await snapshot(mp);const rec=await recordMotion(mp,selectors,300);
        await mp.getByTestId('item-saved').click();await mp.waitForTimeout(120);await mp.getByTestId('item-home').click();await mp.waitForTimeout(60);await mp.getByTestId('item-saved').click();await mp.waitForTimeout(800);
        const stem=`${name}-${reduced?'reduced':'normal'}-${icons}`;
        const adapter={outputDir:art,outputPath:f=>`${art}/${f}`,attach:async()=>{}};
        const data=await rec.stop(adapter,stem);
        const rules=[{id:'bar-height',kind:'range',target:'bar',metric:'height',min:64,max:64},{id:'bar-y',kind:'range',target:'bar',metric:'y',min:initial.bar.y,max:initial.bar.y},{id:'neighbor-y',kind:'range',target:'neighbor',metric:'y',min:initial.neighbor.y,max:initial.neighbor.y},{id:'indicator-item',kind:'containment',target:'indicator',boundary:'saved'},{id:'icon-item',kind:'containment',target:'icon',boundary:'saved'},{id:'label-item',kind:'containment',target:'label',boundary:'saved'},{id:'home-saved-gap',kind:'gap',target:'home',other:'saved',axis:'x',min:0,max:0},{id:'saved-account-gap',kind:'gap',target:'saved',other:'account',axis:'x',min:0,max:0}];
        const analysis=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:12});
        const widths=data.frames.map(f=>f.elements.indicator?.width).filter(v=>v!==undefined);const final=await snapshot(mp);const full=final.items[1].surface.width;
        result.motion.push({id:stem,rules,analysis,samples:data.frames.length,uniqueWidths:[...new Set(widths.map(w=>Math.round(w*100)/100))],intermediateSamples:widths.filter(w=>w>0.5&&w<full-0.5).length,expectedFullWidth:full,events:final.events});
      }
      await ctx.close();result.motion.push({video:await mp.video().path(),reduced});
    }
  }catch(error){result.errors.push(String(error));console.error(name,error);}
  finally{await browser?.close();await writeFile(`${dir}/raw-results-v1.json`,JSON.stringify(output,null,2));}
}
output.endedAt=new Date().toISOString();await writeFile(`${dir}/raw-results-v1.json`,JSON.stringify(output,null,2));console.log(JSON.stringify({browsers:output.browsers.map(b=>({name:b.name,version:b.version,cases:b.cases.length,motion:b.motion.length,errors:b.errors,violations:b.motion.filter(m=>m.analysis?.violations.length).map(m=>({id:m.id,count:m.analysis.violations.length})),consoleCount:b.console.length})),firstUiCheckAt:output.firstUiCheckAt}));
