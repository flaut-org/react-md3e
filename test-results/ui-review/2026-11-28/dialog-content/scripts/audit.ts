import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = 'test-results/ui-review/2026-11-28/dialog-content';
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content/harness.html';
const results: any = { startedAt: new Date().toISOString(), browsers: {}, cases: [], failures: [], console: [] };
const save = async () => writeFile(`${root}/raw/audit.json`, JSON.stringify(results, null, 2));
const rects = async (page: any) => page.evaluate(() => {
  const boxes: any = {};
  for (const id of ['popup', 'title', 'content', 'actions', 'first', 'last', 'field', 'nested-open']) {
    const node = document.querySelector<HTMLElement>(`[data-testid="${id}"]`);
    if (node) {
      const cs = getComputedStyle(node);
      boxes[id] = { rect: node.getBoundingClientRect().toJSON(), clientWidth: node.clientWidth, scrollWidth: node.scrollWidth, clientHeight: node.clientHeight, scrollHeight: node.scrollHeight, scrollTop: node.scrollTop, overflowY: cs.overflowY, padding: cs.padding, borderTop: cs.borderTopWidth, borderBottom: cs.borderBottomWidth, borderColor: cs.borderTopColor, fontSize: cs.fontSize, lineHeight: cs.lineHeight, color: cs.color, direction: cs.direction, transitionDuration: cs.transitionDuration };
    }
  }
  const ancestors = [];
  let node = document.querySelector<HTMLElement>('[data-testid="content"]')?.parentElement;
  for (; node; node = node.parentElement) {
    ancestors.push({ tag: node.tagName, cls: node.className, scrollTop: node.scrollTop, scrollHeight: node.scrollHeight, clientHeight: node.clientHeight, overflowY: getComputedStyle(node).overflowY });
  }
  return { boxes, ancestors, width: innerWidth, docWidth: document.documentElement.clientWidth, active: document.activeElement?.getAttribute('data-testid'), events: (window as any).qaEvents, ref: (window as any).qaRef?.getAttribute('data-testid') };
});
const watch = (page: any, name: string) => {
  page.on('console', (message: any) => { if (['error', 'warning'].includes(message.type())) results.console.push({ name, type: message.type(), text: message.text() }); });
  page.on('pageerror', (error: any) => results.console.push({ name, type: 'pageerror', text: error.message }));
};
const capture = async (page: any, name: string) => page.screenshot({ path: `${root}/images/${name}.png`, animations: 'allow' });
const attempt = async (name: string, fn: () => Promise<unknown>) => {
  try { const value = await fn(); results.cases.push({ name, value }); console.log(`DONE ${name}`); }
  catch (error: any) { results.failures.push({ name, message: error.message, stack: error.stack }); console.log(`ERROR ${name}: ${error.message}`); }
  await save();
};

const chronology = JSON.parse(await readFile(`${root}/raw/chronology.json`, 'utf8'));
const browser = await chromium.launch({ headless: true });
results.browsers.chromium = browser.version();
const context = await browser.newContext({ viewport: { width: 1000, height: 720 }, locale: 'en-US', timezoneId: 'UTC', deviceScaleFactor: 1 });
const page = await context.newPage();
watch(page, 'chromium');

await attempt('built-storybook-long-content', async () => {
  chronology.firstUiCheckAt = new Date().toISOString();
  await writeFile(`${root}/raw/chronology.json`, JSON.stringify(chronology, null, 2));
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-dialog--long-content&viewMode=story');
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();
  await page.waitForTimeout(650);
  const content = page.locator('[data-md3-dialog-content]').first();
  const before = await content.evaluate((node: HTMLElement) => ({ rect: node.getBoundingClientRect().toJSON(), scrollHeight: node.scrollHeight, clientHeight: node.clientHeight }));
  await capture(page, 'storybook-long-top');
  await content.hover(); await page.mouse.wheel(0, 3000); await page.waitForTimeout(300);
  await capture(page, 'storybook-long-bottom');
  return { before, scrollTop: await content.evaluate((node: HTMLElement) => node.scrollTop) };
});

await attempt('native-props-hidden-control', async () => {
  await page.goto(`${base}?mode=native`);
  await page.locator('[data-harness-version="dialog-content-v1"]').waitFor();
  const before = await page.evaluate(() => {
    const out: any = {};
    for (const id of ['native-hidden', 'bare-hidden', 'api']) {
      const node = document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
      out[id] = { rect: node.getBoundingClientRect().toJSON(), rectCount: node.getClientRects().length, display: getComputedStyle(node).display, attrs: Array.from(node.attributes).map((a) => [a.name, a.value]) };
    }
    out.refMatches = (window as any).qaRef === document.getElementById('api-body');
    return out;
  });
  await page.getByTestId('before').focus(); await page.keyboard.press('Tab');
  const tab = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
  await page.getByTestId('api-child').click();
  await capture(page, 'native-hidden-control');
  await page.getByTestId('toggle-hidden').click();
  const restored = await page.getByTestId('native-hidden').evaluate((node: HTMLElement) => ({ count: node.getClientRects().length, height: node.getBoundingClientRect().height }));
  return { before, tab, restored, events: await page.evaluate(() => (window as any).qaEvents) };
});

async function runHarness(targetPage: any, name: string, query: string, viewport = { width: 1000, height: 720 }) {
  await targetPage.setViewportSize(viewport);
  await targetPage.goto(`${base}?${query}`);
  await targetPage.locator('[data-harness-version="dialog-content-v1"]').waitFor();
  await targetPage.getByTestId('open').click(); await targetPage.waitForTimeout(650);
  const before = await rects(targetPage);
  await capture(targetPage, `${name}-top`);
  const content = targetPage.getByTestId('content');
  await content.hover(); await targetPage.mouse.wheel(0, 15000); await targetPage.waitForTimeout(350);
  const afterWheel = await rects(targetPage);
  await capture(targetPage, `${name}-bottom`);
  await targetPage.getByTestId('last').click();
  const lastHit = await targetPage.getByTestId('last').evaluate((node: HTMLElement) => { const b=node.getBoundingClientRect(); return node.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)); });
  await targetPage.getByTestId('field').fill('Traveler QA');
  await targetPage.getByTestId('submit').click();
  await content.focus(); await targetPage.keyboard.press('Home'); await targetPage.keyboard.press('PageDown');
  const afterKeyboard = await rects(targetPage);
  const axe = await new AxeBuilder({ page: targetPage }).include('[data-testid="popup"]').analyze();
  return { before, afterWheel, afterKeyboard, lastHit, axe: axe.violations.map((v: any) => ({ id:v.id, impact:v.impact, description:v.description, nodes:v.nodes.map((n:any)=>({target:n.target,summary:n.failureSummary})) })), events: await targetPage.evaluate(() => (window as any).qaEvents) };
}

for (const [name, query, viewport] of [
  ['basic-short', 'mode=short', {width:1000,height:720}],
  ['paper-divided', 'mode=long&dividers', {width:1000,height:720}],
  ['paper-dark-rtl-large', 'mode=long&dark&rtl&large&dividers', {width:320,height:568}],
  ['body-scroll', 'mode=body', {width:1000,height:720}],
  ['fullscreen-body-large', 'mode=fullscreen&body&large&dividers', {width:320,height:568}],
  ['constrained-parent', 'mode=long&constrained', {width:800,height:600}],
  ['no-title-short', 'mode=short&noTitle', {width:500,height:500}],
] as const) {
  await attempt(`chromium-${name}`, () => runHarness(page, name, query, viewport));
}

await attempt('chromium-resize-nested-keyboard', async () => {
  await page.setViewportSize({width:1000,height:720}); await page.goto(`${base}?mode=fullscreen&dividers`);
  await page.getByTestId('open').click(); await page.waitForTimeout(650);
  await page.getByTestId('content').focus();
  const keyboard = [];
  await page.keyboard.press('Tab'); keyboard.push(await page.evaluate(() => document.activeElement?.getAttribute('data-testid')));
  await page.keyboard.press('Tab'); keyboard.push(await page.evaluate(() => document.activeElement?.getAttribute('data-testid')));
  await page.keyboard.press('Shift+Tab'); keyboard.push(await page.evaluate(() => document.activeElement?.getAttribute('data-testid')));
  await page.getByTestId('field').fill('Persistent value');
  await page.getByTestId('nested-open').click(); const before = await rects(page);
  await page.getByTestId('nested').waitFor(); await page.getByTestId('nested-close').click(); await page.waitForTimeout(650);
  const afterNested = await rects(page);
  await page.setViewportSize({width:320,height:568}); await page.waitForTimeout(200); const narrow=await rects(page); await capture(page,'resize-narrow');
  await page.setViewportSize({width:800,height:600}); await page.waitForTimeout(200); const wide=await rects(page);
  await page.getByTestId('grow').click(); const grown=await rects(page);
  await page.getByTestId('action-submit').click();
  return {keyboard,before,afterNested,narrow,wide,grown,field:await page.getByTestId('field').inputValue(),events:await page.evaluate(()=>(window as any).qaEvents)};
});

await attempt('chromium-forced-colors', async () => {
  await page.emulateMedia({forcedColors:'active'}); const data=await runHarness(page,'forced-colors','mode=short&dividers'); await page.emulateMedia({forcedColors:'none'}); return data;
});

await context.close();

for (const reduction of ['no-preference', 'reduce'] as const) {
  await attempt(`motion-${reduction}`, async () => {
    const motionContext=await browser.newContext({viewport:{width:1000,height:720},reducedMotion:reduction,recordVideo:{dir:`${root}/video`,size:{width:1000,height:720}}});
    const p=await motionContext.newPage(); watch(p,`motion-${reduction}`); await p.goto(`${base}?mode=long&dividers`); await p.getByTestId('open').waitFor();
    const adapter:any={outputDir:`${root}/raw`,outputPath:(name:string)=>`${root}/raw/${name}`,attach:async()=>{}};
    const recorder=await recordMotion(p,{popup:'[data-testid="popup"]',title:'[data-testid="title"]',content:'[data-testid="content"]',actions:'[data-testid="actions"]'});
    await p.getByTestId('open').click(); await p.waitForTimeout(40); await capture(p,`motion-${reduction}-intermediate`); await p.waitForTimeout(650);
    await p.getByTestId('close').click({force:true}); await p.waitForTimeout(650);
    await p.getByTestId('open').click(); await p.waitForTimeout(80); await p.getByTestId('close').click({force:true}); await p.waitForTimeout(650);
    const recording=await recorder.stop(adapter,`motion-${reduction}`);
    const rules:any=[{id:'DC-10-contained',kind:'containment',target:'content',boundary:'popup'},{id:'DC-10-after-title',kind:'gap',target:'title',other:'content',axis:'y',min:0,max:720},{id:'DC-10-before-actions',kind:'gap',target:'content',other:'actions',axis:'y',min:0,max:720}];
    const spatial=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:2});
    const poses=recording.frames.filter((f:any)=>f.elements.content?.rendered).map((f:any)=>({time:f.time,content:f.elements.content,popup:f.elements.popup}));
    const uniquePoses=new Set(poses.map((f:any)=>[f.content.x.toFixed(2),f.content.y.toFixed(2),f.content.width.toFixed(2),f.content.height.toFixed(2)].join(','))).size;
    const videoPath=await p.video()!.path(); await motionContext.close();
    return {spatial,uniquePoses,frames:recording.frames.length,videoPath,firstPose:poses[0],lastPose:poses.at(-1)};
  });
}

await attempt('chromium-emulated-touch', async () => {
  const touch=await browser.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true}); const p=await touch.newPage(); watch(p,'touch'); await p.goto(`${base}?mode=long&dividers`);
  await p.getByTestId('open').tap(); await p.waitForTimeout(650); const before=await rects(p); const b=await p.getByTestId('content').boundingBox();
  const session=await touch.newCDPSession(p); const x=b!.x+b!.width/2, y=b!.y+b!.height-45;
  for(let gesture=0;gesture<12;gesture++) { await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]}); for(let step=1;step<=8;step++) {await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-step*35}]}); await p.waitForTimeout(15);} await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); await p.waitForTimeout(90); }
  const after=await rects(p); await capture(p,'touch-bottom'); await p.getByTestId('last').tap(); const events=await p.evaluate(()=>(window as any).qaEvents); await touch.close(); return {before,after,events};
});
await browser.close();

for(const [name,type] of [['firefox',firefox],['webkit',webkit]] as const) {
  await attempt(`${name}-matrix`,async()=>{
    const appHome=`/private/tmp/react-md3e-qa-firefox-dialog-content`; await mkdir(appHome,{recursive:true});
    const b=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:appHome}}:{})}); results.browsers[name]=b.version();
    const c=await b.newContext({viewport:{width:1000,height:720},locale:'en-US',timezoneId:'UTC'}); const p=await c.newPage();watch(p,name);
    const paper=await runHarness(p,`${name}-paper`,'mode=long&dividers');
    const compact=await runHarness(p,`${name}-rtl-fullscreen`,'mode=fullscreen&dark&rtl&dividers',{width:390,height:700});
    await p.goto(`${base}?mode=native`);const native=await p.getByTestId('native-hidden').evaluate((node:HTMLElement)=>({rectCount:node.getClientRects().length,display:getComputedStyle(node).display}));
    await c.close();await b.close();return {paper,compact,native};
  });
}

await attempt('production-next-server-composition',async()=>{
  const b=await chromium.launch({headless:true});const p=await b.newPage();watch(p,'production-next');await p.goto('http://127.0.0.1:3100/dialog');
  const buttons=await p.getByRole('button').allTextContents();await p.getByRole('button',{name:'Open basic dialog',exact:true}).click();await p.waitForTimeout(650);
  const serverContent=await p.locator('[data-fixture="server-dialog-content"]').textContent();await capture(p,'production-next-server-content');await b.close();return {buttons,serverContent};
});
results.finishedAt=new Date().toISOString();await save(); console.log(JSON.stringify({browsers:results.browsers,cases:results.cases.map((r:any)=>r.name),failures:results.failures,console:results.console},null,2));
