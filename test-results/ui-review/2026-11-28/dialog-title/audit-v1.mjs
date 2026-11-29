import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = path.resolve('test-results/ui-review/2026-11-28/dialog-title');
const raw = path.join(out, 'raw');
const images = path.join(out, 'images');
const harness = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-title/harness-v1.html';
await mkdir(raw, { recursive: true });
await mkdir(images, { recursive: true });
const results = { startedAt: new Date().toISOString(), browsers: {}, cases: [], errors: [], motion: [] };
const save = async () => writeFile(path.join(raw, 'audit-v1.json'), JSON.stringify(results, null, 2));
const snap = async (page) => page.evaluate(() => {
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
  };
  const el = (testId) => document.querySelector(`[data-testid="${testId}"]`);
  const title = el('title');
  const popup = el('popup');
  const text = el('headline-text');
  const icon = el('icon-svg')?.parentElement;
  const style = title && getComputedStyle(title);
  const range = document.createRange();
  if (text) range.selectNodeContents(text);
  return {
    version: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),
    viewport: { innerWidth, innerHeight, clientWidth: document.documentElement.clientWidth },
    title: title && { tag: title.tagName, id: title.id, text: title.textContent, hidden: title.hidden, tabIndex: title.tabIndex, lang: title.lang, className: title.className, native: title.getAttribute('data-native-prop'), tooltip: title.title, display: style.display, rect: rect(title), clientRects: title.getClientRects().length, scrollWidth: title.scrollWidth, clientWidth: title.clientWidth, scrollHeight: title.scrollHeight, clientHeight: title.clientHeight },
    popup: popup && { rect: rect(popup), labelledby: popup.getAttribute('aria-labelledby'), label: popup.getAttribute('aria-label'), scrollWidth: popup.scrollWidth, clientWidth: popup.clientWidth, scrollHeight: popup.scrollHeight, clientHeight: popup.clientHeight, background: getComputedStyle(popup).backgroundColor, transform: getComputedStyle(popup).transform },
    text: text && { rect: rect(text), lines: [...range.getClientRects()].map((r) => ({x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom})) },
    icon: icon && { rect: rect(icon), color: getComputedStyle(icon).color, hidden: icon.getAttribute('aria-hidden') },
    content: rect(el('content')),
    body: rect(el('body-text')),
    nativeHidden: el('native-hidden') && { hidden: el('native-hidden').hidden, display: getComputedStyle(el('native-hidden')).display, rects: el('native-hidden').getClientRects().length },
    style: style && Object.fromEntries(['fontFamily','fontSize','lineHeight','fontWeight','letterSpacing','textAlign','direction','color','paddingTop','paddingRight','paddingBottom','paddingLeft','fontStyle','transitionProperty','animationName'].map((key) => [key, style[key]])),
    active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.tagName,
    ref: window.__dialogTitleQA?.currentRef(),
    events: window.__dialogTitleQA?.log,
  };
});
const watch = (page, label) => {
  page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') results.errors.push({label, type:msg.type(), message:msg.text()}); });
  page.on('pageerror', (error) => results.errors.push({label, type:'pageerror', message:error.message}));
};
const prepare = async (browser, label, query='', viewport={width:1280,height:800}, options={}) => {
  const context = await browser.newContext({ viewport, locale:'en-US', timezoneId:'UTC', deviceScaleFactor:1, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  watch(page,label);
  await page.goto(`${harness}?${query}`, {waitUntil:'networkidle'});
  await page.locator('[data-harness-version="dialog-title-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.getByTestId('open').click();
  await page.getByTestId('popup').waitFor({state:'visible'});
  await page.waitForTimeout(650);
  return {context,page};
};
const addCase = async (engine, name, fn) => {
  try { const data=await fn(); results.cases.push({engine,name,status:'executed',...data}); }
  catch(error) { results.cases.push({engine,name,status:'runner-error',message:error.stack}); }
  await save();
};

for (const [engine, browserType] of Object.entries({chromium,firefox,webkit})) {
  const launch = {};
  if (engine==='firefox') {
    await mkdir('/private/tmp/react-md3e-qa-firefox-dialog-title',{recursive:true});
    launch.env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-dialog-title'};
  }
  const browser = await browserType.launch(launch);
  results.browsers[engine]=browser.version();
  if (engine==='chromium') {
    await addCase(engine,'built-storybook',async()=>{
      const order=JSON.parse(await readFile(path.join(raw,'discovery-order.json'),'utf8'));
      order.firstUiCheckAt=new Date().toISOString();
      await writeFile(path.join(raw,'discovery-order.json'),JSON.stringify(order,null,2));
      const page=await browser.newPage({viewport:{width:1280,height:800}});
      watch(page,'built-storybook');
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-dialog--with-icon&viewMode=story',{waitUntil:'networkidle'});
      await page.getByRole('button',{name:'Open dialog',exact:true}).click();
      await page.getByRole('heading',{name:'Save this collection?',exact:true}).waitFor();
      await page.waitForTimeout(650);
      const aria=await page.getByRole('alertdialog').ariaSnapshot();
      await page.screenshot({path:path.join(images,'chromium-storybook-icon.png')});
      await page.close();
      return {aria};
    });
  }
  await addCase(engine,'native-naming-update-nested',async()=>{
    const {context,page}=await prepare(browser,`${engine}-basic`);
    const initial=await snap(page);
    const aria=await page.getByTestId('popup').ariaSnapshot();
    await page.getByTestId('title').click();
    const clicked=await snap(page);
    await page.getByTestId('update').click();
    const updated=await snap(page);
    const updatedAria=await page.getByTestId('popup').ariaSnapshot();
    await page.getByTestId('remount').click();
    const remounted=await snap(page);
    await page.getByTestId('nested-open').click();
    await page.getByTestId('nested-popup').waitFor({state:'visible'});
    const nested=await page.evaluate(()=>[...document.querySelectorAll('[data-md3-dialog]')].map((el)=>({testId:el.getAttribute('data-testid'),labelledby:el.getAttribute('aria-labelledby'),titleText:document.getElementById(el.getAttribute('aria-labelledby'))?.textContent})));
    const nestedAria=await page.getByTestId('nested-popup').ariaSnapshot();
    await page.getByTestId('nested-close').click();
    await page.waitForTimeout(600);
    await page.getByTestId('cancel').click();
    await page.waitForTimeout(600);
    await page.getByTestId('open').click();
    await page.waitForTimeout(600);
    const reopened=await snap(page);
    const axe=await new AxeBuilder({page}).include('[data-testid="popup"]').analyze();
    await page.screenshot({path:path.join(images,`${engine}-basic-updated.png`)});
    await context.close();
    return {initial,aria,clicked,updated,updatedAria,remounted,nested,nestedAria,reopened,axe:axe.violations};
  });
  await addCase(engine,'focused-title-keyboard',async()=>{
    const {context,page}=await prepare(browser,`${engine}-focus`,'mode=focus');
    const initial=await snap(page);
    await page.keyboard.press('Tab');
    const afterTab=await snap(page);
    await page.keyboard.press('Shift+Tab');
    const afterShiftTab=await snap(page);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
    const close=await snap(page);
    await context.close();
    return {initial,afterTab,afterShiftTab,close};
  });
  for (const query of ['icon','icon&scheme=dark&theme=expressive','mode=long&scale=2','mode=cjk','rtl&scheme=dark','mode=unbroken','mode=hidden','mode=full-hidden','mode=full','mode=full-long&scale=2']) {
    await addCase(engine,query,async()=>{
      const compact=/long|cjk|rtl|full|unbroken/.test(query);
      const {context,page}=await prepare(browser,`${engine}-${query}`,query,compact?{width:320,height:740}:{width:1280,height:800});
      const initial=await snap(page);
      const aria=await page.getByTestId('popup').ariaSnapshot();
      const axe=await new AxeBuilder({page}).include('[data-testid="popup"]').analyze();
      const name=query.replaceAll(/[=&]/g,'-');
      await page.screenshot({path:path.join(images,`${engine}-${name}.png`)});
      let afterResize;
      if (query==='mode=long&scale=2') {
        await page.setViewportSize({width:640,height:480});
        await page.waitForTimeout(300);
        afterResize=await snap(page);
        await page.screenshot({path:path.join(images,`${engine}-long-scale2-resize.png`)});
      }
      let activated;
      if(query==='mode=full') {
        await page.getByTestId('header-close').focus();
        await page.keyboard.press('Enter');
        await page.waitForTimeout(600);
        activated=await snap(page);
      }
      await context.close();
      return {query,initial,aria,axe:axe.violations,afterResize,activated};
    });
  }
  await addCase(engine,'paper-scroll-short-resize',async()=>{
    const {context,page}=await prepare(browser,`${engine}-scroll`,'mode=scroll',{width:440,height:400});
    const before=await snap(page);
    await page.getByTestId('content').hover();
    await page.mouse.wheel(0,600);
    await page.waitForTimeout(250);
    const afterScroll=await snap(page);
    await page.setViewportSize({width:320,height:600});
    await page.waitForTimeout(250);
    const resized=await snap(page);
    await page.screenshot({path:path.join(images,`${engine}-paper-scroll.png`)});
    await context.close();
    return {before,afterScroll,resized};
  });
  if(engine==='chromium') {
    await addCase(engine,'forced-colors',async()=>{
      const {context,page}=await prepare(browser,'forced-colors','icon',{width:440,height:600},{forcedColors:'active'});
      const initial=await snap(page);
      await page.screenshot({path:path.join(images,'chromium-forced-colors.png')});
      await context.close();
      return {initial};
    });
    await addCase(engine,'touch',async()=>{
      const {context,page}=await prepare(browser,'touch','mode=full',{width:320,height:740},{isMobile:true,hasTouch:true});
      const initial=await snap(page);
      await page.getByTestId('headline-text').tap();
      const afterTitleTap=await snap(page);
      await page.getByTestId('header-close').tap();
      await page.waitForTimeout(650);
      const closed=await snap(page);
      await context.close();
      return {initial,afterTitleTap,closed};
    });
    for(const reducedMotion of ['no-preference','reduce']) {
      await addCase(engine,`motion-${reducedMotion}`,async()=>{
        const videoDir=path.join(out,`video-${reducedMotion}`);
        const context=await browser.newContext({viewport:{width:640,height:600},reducedMotion,recordVideo:{dir:videoDir,size:{width:640,height:600}}});
        const page=await context.newPage();
        watch(page,`motion-${reducedMotion}`);
        await page.goto(`${harness}?icon&theme=expressive`,{waitUntil:'networkidle'});
        await page.evaluate(()=>document.fonts.ready);
        const adapter={outputDir:raw,outputPath:(name)=>path.join(raw,name),attach:async()=>{}};
        const recorder=await recordMotion(page,{popup:'[data-testid="popup"]',title:'[data-testid="title"]',text:'[data-testid="headline-text"]',icon:'[data-testid="icon-svg"]'});
        const actionTime=await page.evaluate(()=>performance.now());
        await page.getByTestId('open').click();
        await page.waitForTimeout(800);
        await page.getByTestId('cancel').click();
        await page.waitForTimeout(800);
        await page.getByTestId('open').click();
        await page.waitForTimeout(800);
        const recording=await recorder.stop(adapter,`motion-${reducedMotion}`);
        const rules=[{id:'DT-05-title-contained',kind:'containment',target:'title',boundary:'popup'},{id:'DT-05-text-contained',kind:'containment',target:'text',boundary:'title'},{id:'DT-05-icon-contained',kind:'containment',target:'icon',boundary:'title'},{id:'DT-05-icon-before-text',kind:'gap',target:'icon',other:'text',axis:'y',min:0,max:200}];
        const spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.75,minSamples:20,maxFrameGapMs:50});
        const poses=[...new Set(recording.frames.filter(f=>f.elements.popup?.rendered).map(f=>[f.elements.popup.x,f.elements.popup.y,f.elements.popup.width,f.elements.popup.height].map(n=>n.toFixed(3)).join(',')))];
        await page.screenshot({path:path.join(images,`chromium-motion-${reducedMotion}-final.png`)});
        const video=await page.video().path();
        const final=await snap(page);
        await context.close();
        const row={reducedMotion,actionTime,spatial,poses,video,frames:recording.frames.length,final};
        results.motion.push(row);
        return row;
      });
    }
    await addCase(engine,'production-next',async()=>{
      const context=await browser.newContext({viewport:{width:1280,height:800}});
      const page=await context.newPage();
      watch(page,'production-next');
      const response=await page.goto('http://127.0.0.1:3100/dialog',{waitUntil:'networkidle'});
      const html=await response.text();
      await writeFile(path.join(raw,'next-dialog.html'),html);
      await page.getByRole('button',{name:'Open basic dialog',exact:true}).click();
      await page.getByRole('heading',{name:'Dialog demonstration',exact:true}).waitFor();
      await page.waitForTimeout(650);
      const popup=page.getByTestId('fixture-dialog');
      const aria=await popup.ariaSnapshot();
      const meta=await popup.evaluate(el=>({title:el.querySelector('h2')?.outerHTML,labelledby:el.getAttribute('aria-labelledby'),serverContent:el.querySelector('[data-fixture="server-dialog-content"]')?.textContent}));
      await page.screenshot({path:path.join(images,'chromium-next-dialog.png')});
      await context.close();
      return {status:response.status(),serverHtmlHasPortalTitle:html.includes('<h2')&&html.includes('Dialog demonstration'),aria,meta};
    });
  }
  await browser.close();
}
results.finishedAt=new Date().toISOString();
await save();
console.log(JSON.stringify({browsers:results.browsers,cases:results.cases.map(c=>({engine:c.engine,name:c.name,status:c.status,message:c.message})),errors:results.errors,motion:results.motion.map(m=>({mode:m.reducedMotion,spatial:m.spatial,poses:m.poses.length,video:m.video}))},null,2));
