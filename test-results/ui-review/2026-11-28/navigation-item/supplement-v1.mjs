import {chromium,firefox,webkit}from'playwright';
import AxeBuilder from'@axe-core/playwright';
import{writeFile}from'node:fs/promises';
const root='test-results/ui-review/2026-11-28/navigation-item';
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-item/harness-v1.html';
const result={startedAt:new Date().toISOString(),checks:[],errors:[]};
for(const[name,engine]of[['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-navigation-item'}}:{})});
 const context=await browser.newContext({viewport:{width:960,height:720}});const page=await context.newPage();
 const add=(test,pass,evidence)=>result.checks.push({engine:name,name:test,pass,evidence});
 async function load(params){await page.goto(`${base}?${new URLSearchParams(params)}`,{waitUntil:'networkidle'});await page.locator('[data-harness-version="navigation-item-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(650);if(await page.locator('vite-error-overlay').count()){throw Error('Vite overlay');}}
 try{
  await load({family:'bar'});
  await page.getByTestId('account').hover();await page.waitForTimeout(250);
  const hover=await page.getByTestId('account').locator('[data-md3-navigation-surface]').evaluate(n=>getComputedStyle(n,'::before').opacity);
  const b=await page.getByTestId('account').boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.waitForTimeout(250);
  const press=await page.getByTestId('account').locator('[data-md3-navigation-surface]').evaluate(n=>({opacity:getComputedStyle(n,'::before').opacity,ink:Boolean(n.querySelector('[data-md3-ripple-ink]'))}));
  await page.screenshot({path:`${root}/artifacts/${name}-held-disableRipple.png`});await page.mouse.up();await page.waitForTimeout(650);
  add('hover and disableRipple pressed feedback',Number(hover)===.08&&Number(press.opacity)===.1&&!press.ink,{hover,press});
  const settled=await page.locator('[data-md3-navigation-item]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.testid,current:n.getAttribute('aria-current'),opacity:getComputedStyle(n.querySelector('[data-md3-navigation-indicator]')).opacity})));
  add('settled visual indicator corresponds to single current',settled.filter(n=>n.opacity==='1').length===1&&settled.find(n=>n.opacity==='1').current==='page',settled);
  await page.screenshot({path:`${root}/artifacts/${name}-settled-bar.png`});
  await load({family:'drawer',color:'dark',brand:'forest',dir:'rtl'});
  const axe=await new AxeBuilder({page}).include('nav').analyze();add('dark forest RTL axe',axe.violations.length===0,axe.violations);
  await page.getByTestId('account').focus();await page.keyboard.press('Enter');await page.waitForTimeout(650);await page.screenshot({path:`${root}/artifacts/${name}-settled-dark-drawer-focus.png`});
  await load({mode:'boundary',family:'rail',expanded:'true',large:'true',dir:'rtl',color:'dark'});
  const before=await page.getByTestId('nav').evaluate(n=>({scroll:n.scrollTop,height:n.clientHeight,scrollHeight:n.scrollHeight}));
  await page.getByTestId('localized').click();await page.waitForTimeout(300);
  const after=await page.getByTestId('nav').evaluate(n=>({scroll:n.scrollTop,height:n.clientHeight,scrollHeight:n.scrollHeight,current:n.querySelector('[aria-current="page"]').getAttribute('data-testid')}));
  add('2x boundary native scrolling reaches final destination',after.current==='localized'&&after.scroll>before.scroll,{before,after});await page.screenshot({path:`${root}/artifacts/${name}-boundary-scrolled.png`});
  await load({family:'rail'});await page.getByTestId('expand').click();await page.keyboard.press(name==='webkit'?'Alt+Shift+Tab':'Shift+Tab');
  const initialFocus=await page.evaluate(()=>document.activeElement.getAttribute('data-testid'));await page.waitForTimeout(650);const finalFocus=await page.evaluate(()=>document.activeElement.getAttribute('data-testid'));
  add('focus acquired during expansion is retained',initialFocus==='account'&&finalFocus==='account',{initialFocus,finalFocus});
  await page.goto('http://127.0.0.1:3100/navigation',{waitUntil:'networkidle'});const router=page.getByRole('navigation',{name:'Route-controlled navigation',exact:true});await router.getByRole('link',{name:'Another route',exact:true}).click();add('router selected presentation stays consumer-owned',await router.getByRole('link',{name:'Current route',exact:true}).getAttribute('aria-current')==='page',{snapshot:await router.ariaSnapshot(),url:page.url()});
  const touch=await browser.newContext({viewport:{width:360,height:640},hasTouch:true,...(name!=='firefox'?{isMobile:true}:{})});const tp=await touch.newPage();await tp.goto(`${base}?family=rail&expanded=true`,{waitUntil:'networkidle'});await tp.getByTestId('ready').waitFor();await tp.waitForTimeout(650);const nav=await tp.getByTestId('nav').boundingBox();const target=await tp.getByTestId('account').boundingBox();const point={x:nav.x+nav.width-25,y:target.y+target.height/2};await tp.touchscreen.tap(point.x,point.y);const afterSpace=await tp.locator('[aria-current="page"]').getAttribute('data-testid');await tp.getByTestId('account').tap();const afterPill=await tp.locator('[aria-current="page"]').getAttribute('data-testid');add('touch expanded spare-row hit target',afterSpace==='account',{nav,target,point,outside:point.x>target.x+target.width,afterSpace,afterPill,width:await tp.evaluate(()=>innerWidth)});await touch.close();
 }catch(error){result.errors.push({engine:name,text:error.stack});}
 finally{await context.close();await browser.close();await writeFile(`${root}/supplement-v1-results.json`,JSON.stringify(result,null,2));}
 console.log(`${name} supplement complete`);
}
result.completedAt=new Date().toISOString();await writeFile(`${root}/supplement-v1-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({failed:result.checks.filter(c=>!c.pass),errors:result.errors}));
