import { chromium, firefox, webkit } from 'playwright';
import { writeFile } from 'node:fs/promises';

const root = 'test-results/ui-review/2026-11-28/navigation-item';
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-item/harness-v1.html';
const result = { startedAt: new Date().toISOString(), checks: [], observations: [], errors: [] };
for (const [engineName, engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]) {
  const browser = await engine.launch({ headless: true, ...(engineName === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-navigation-item' } } : {}) });
  const context = await browser.newContext({ viewport: { width: 960, height: 720 } });
  const page = await context.newPage();
  page.on('pageerror', (e) => result.errors.push({engine:engineName,text:e.message}));
  const events = () => page.evaluate(() => window.qaEvents);
  async function load(params) { await page.goto(`${base}?${new URLSearchParams(params)}`, {waitUntil:'networkidle'}); await page.locator('[data-harness-version="navigation-item-v1"]').waitFor(); if (await page.locator('vite-error-overlay').count()) {throw Error('Vite overlay');} }
  const check = (name, pass, evidence) => result.checks.push({ engine: engineName, name, pass, evidence });
  try {
    await load({mode:'boundary',family:'rail',expanded:'true',large:'true',dir:'rtl',color:'dark'});
    await page.waitForTimeout(700);
    const boundary = await page.evaluate(() => {
      const nav = document.querySelector('nav'); const box=(n)=>{const r=n.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height};};
      return { nav: box(nav), expanded: nav.getAttribute('data-expanded'), marker: document.querySelector('[data-harness-version]').getAttribute('data-harness-version'), width: innerWidth, labels:[...nav.querySelectorAll('[data-md3-navigation-inline-label]>span')].map(n=>({text:n.textContent,box:box(n),scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,scrollHeight:n.scrollHeight,clientHeight:n.clientHeight,fontSize:getComputedStyle(n).fontSize,whiteSpace:getComputedStyle(n).whiteSpace})),items:[...nav.querySelectorAll('[data-md3-navigation-item]')].map(n=>({id:n.dataset.testid,box:box(n),surface:box(n.querySelector('[data-md3-navigation-surface]')),badge:n.querySelector('[data-md3-navigation-badge]')?box(n.querySelector('[data-md3-navigation-badge]')):null})) };
    });
    check('corrected expanded 2x font fixture', boundary.nav.width === 220 && boundary.labels.every(l=>l.fontSize==='28px'), boundary);
    check('corrected 2x full labels wrap without clipping', boundary.labels.every(l=>l.scrollWidth<=l.clientWidth+.5 && l.scrollHeight<=l.clientHeight+.5), boundary);
    await page.screenshot({path:`${root}/artifacts/${engineName}-corrected-boundary.png`});
    for (const dir of ['ltr','rtl']) {
      await load({family:'rail',expanded:'true',dir});
      const nav=await page.getByTestId('nav').boundingBox(); const target=await page.getByTestId('account').boundingBox();
      const point={x:dir==='ltr'?nav.x+nav.width-25:nav.x+25,y:target.y+target.height/2};
      const outsideTarget=point.x>target.x+target.width||point.x<target.x;
      const hit=await page.evaluate(({x,y})=>{const n=document.elementFromPoint(x,y);return {tag:n?.tagName,item:n?.closest('[data-md3-navigation-item]')?.getAttribute('data-testid')};},point);
      await page.mouse.click(point.x,point.y);
      const afterSpace=await page.locator('[aria-current="page"]').getAttribute('data-testid');
      await page.getByTestId('account').click();
      const afterPill=await page.locator('[aria-current="page"]').getAttribute('data-testid');
      check(`official full-row unused area ${dir}`,outsideTarget&&afterSpace==='account',{nav,target,point,outsideTarget,hit,afterSpace,afterPill,events:await events()});
      await page.screenshot({path:`${root}/artifacts/${engineName}-hit-area-${dir}.png`});
    }
    await load({mode:'poly',family:'bar'});
    const disabled=await page.getByTestId('functionDisabled').evaluate(n=>({tag:n.tagName,role:n.getAttribute('role'),ariaDisabled:n.getAttribute('aria-disabled'),tabIndex:n.tabIndex,disabled:n.getAttribute('disabled'),dataDisabled:n.getAttribute('data-disabled'),color:getComputedStyle(n).color}));
    await page.getByTestId('before').click();
    const ordinaryTabs=[];
    for(let i=0;i<8;i++){await page.keyboard.press('Tab');ordinaryTabs.push(await page.evaluate(()=>document.activeElement.getAttribute('data-testid')??document.activeElement.tagName));}
    await page.getByTestId('functionDisabled').focus();await page.keyboard.press('Enter');await page.keyboard.press('Space');
    const box=await page.getByTestId('functionDisabled').boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
    const blocked=(await events()).filter(e=>e.type==='change'||e.type==='click');
    await page.getByTestId('nativeFunction').focus();await page.keyboard.press('Space');
    check('disabled function control semantic suppression',disabled.ariaDisabled==='true'&&disabled.tabIndex===-1,{disabled,ordinaryTabs,disabledClickEvents:blocked,nativeFunctionEvents:await events(),snapshot:await page.locator('nav').ariaSnapshot()});
    await page.screenshot({path:`${root}/artifacts/${engineName}-poly-disabled-control.png`});

    await load({mode:'links',family:'bar'});
    await page.evaluate(()=>{const control=document.createElement('a');control.href='#bare';control.textContent='Bare anchor';control.id='bare-anchor-control';document.querySelector('main').append(control);const spacer=document.createElement('div');spacer.style.height='2200px';spacer.textContent='Native Space scrolling control';document.querySelector('main').append(spacer);});
    await page.getByTestId('saved').focus();await page.keyboard.press('Space');await page.waitForTimeout(400);
    const navSpace=await page.evaluate(()=>({scroll:scrollY,events:window.qaEvents,current:document.querySelector('[aria-current="page"]').getAttribute('data-testid')}));
    await page.evaluate(()=>scrollTo(0,0));await page.locator('#bare-anchor-control').focus();await page.keyboard.press('Space');await page.waitForTimeout(400);
    const bareSpace=await page.evaluate(()=>({scroll:scrollY}));
    check('native link Space scrolls without activation',navSpace.scroll>0&&bareSpace.scroll>0&&navSpace.current==='home'&&!navSpace.events.some(e=>e.type==='change'),{navSpace,bareSpace});

    await page.emulateMedia({forcedColors:'active'});
    await load({family:'bar'});
    await page.evaluate(()=>{const button=document.createElement('button');button.textContent='Native forced-color auto';button.id='native-auto';button.style.cssText='color:rgb(255,0,0);background:rgb(0,255,0);';document.querySelector('main').append(button);const other=button.cloneNode(true);other.id='native-none';other.style.forcedColorAdjust='none';document.querySelector('main').append(other);});
    const forced=await page.evaluate(()=>({media:matchMedia('(forced-colors:active)').matches,supports:CSS.supports('forced-color-adjust','auto'),auto:{color:getComputedStyle(document.querySelector('#native-auto')).color,background:getComputedStyle(document.querySelector('#native-auto')).backgroundColor},none:{color:getComputedStyle(document.querySelector('#native-none')).color,background:getComputedStyle(document.querySelector('#native-none')).backgroundColor}}));
    result.observations.push({engine:engineName,name:'forced-colors actual UA substitution control',...forced});
    await page.screenshot({path:`${root}/artifacts/${engineName}-forced-control.png`});
    await page.emulateMedia({forcedColors:'none'});
    console.log(`${engineName} corrections complete`);
  } catch(error){result.errors.push({engine:engineName,text:error.stack});}
  finally{await context.close();await browser.close();await writeFile(`${root}/corrected-v1-results.json`,JSON.stringify(result,null,2));}
}
const response=await fetch('http://127.0.0.1:3100/navigation');const html=await response.text();await writeFile(`${root}/artifacts/next-server.html`,html);
const rscResponse=await fetch('http://127.0.0.1:3100/navigation',{headers:{RSC:'1'}});const rsc=await rscResponse.text();await writeFile(`${root}/artifacts/next-rsc.txt`,rsc);
result.observations.push({name:'Next source composition responses',htmlStatus:response.status,serverHome:html.includes('Server navigation'),rscStatus:rscResponse.status,rscType:rscResponse.headers.get('content-type'),clientReferences:rsc.includes('NavigationItem'),streamed:rsc.includes('streamed-navigation-item')});
const browser=await chromium.launch({headless:true});const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:960,height:720}});const page=await context.newPage();await page.goto('http://127.0.0.1:3100/navigation',{waitUntil:'networkidle'});const ssr=await page.getByTestId('server-navigation').evaluate(n=>({display:getComputedStyle(n).display,items:[...n.querySelectorAll('button')].map(b=>({name:b.textContent,current:b.getAttribute('aria-current'),height:b.getBoundingClientRect().height}))}));result.checks.push({engine:'chromium',name:'SSR without JavaScript initial item styles/current',pass:ssr.items.some(i=>i.current==='page'&&i.height>=48),evidence:ssr});await page.screenshot({path:`${root}/artifacts/chromium-ssr-nojs.png`});await context.close();await browser.close();
result.completedAt=new Date().toISOString();await writeFile(`${root}/corrected-v1-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({failed:result.checks.filter(c=>!c.pass).map(c=>({engine:c.engine,name:c.name})),errors:result.errors}));
