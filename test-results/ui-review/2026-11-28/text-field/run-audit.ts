import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.resolve('test-results/ui-review/2026-11-28/text-field');
await mkdir(dir, { recursive:true });
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/harness.html';
const results = {firstUiCheckAt:new Date().toISOString(), environments:[], failures:[], console:[], screenshots:[]};
const check = (name, actual, expected, env) => {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (!pass) results.failures.push({name,actual,expected,env});
  return {name,actual,expected,pass};
};
const geometry = async (page) => page.evaluate(() => {
  const box = (e) => { if (!e) return null; const r=e.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
  return Object.fromEntries([...document.querySelectorAll('[data-md3-text-field]')].map(root => {
    const input=root.querySelector('[data-md3-field-input]'); const label=root.querySelector('label');
    const leading=root.querySelector('[data-md3-field-leading]'); const trailing=root.querySelector('[data-md3-field-trailing]');
    return [input.id,{root:box(root),input:box(input),label:box(label),leading:box(leading),trailing:box(trailing),container:box(root.querySelector('[data-md3-field-container]')),labelText:label?.textContent,labelFont:label&&getComputedStyle(label).fontSize,grid:getComputedStyle(root.querySelector('[data-md3-field-container]')).gridTemplateColumns,overflow:getComputedStyle(root).overflow}];
  }));
});
const shot = async (page,name,fullPage=true) => { const file=`${name}.png`; await page.screenshot({path:path.join(dir,file),fullPage,animations:'allow'}); results.screenshots.push(file); };

for (const [name, engine] of Object.entries({chromium,firefox,webkit})) {
  let browser;
  try {
    if(name==='firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-text-field',{recursive:true});
    browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-text-field'}}:{});
    for (const reducedMotion of ['no-preference','reduce']) {
      const context=await browser.newContext({viewport:{width:1000,height:800},reducedMotion,locale:'en-US',timezoneId:'UTC',colorScheme:'light'});
      const page=await context.newPage(); const env=`${name}-${reducedMotion}`; const row={name,version:browser.version(),reducedMotion,checks:[],motion:null};
      results.environments.push(row);
      page.on('console',m=> {if(m.type()==='error'||m.type()==='warning')results.console.push({env,type:m.type(),text:m.text()});});
      page.on('pageerror',e=>results.console.push({env,type:'pageerror',text:e.message}));
      await page.goto(base);
      await page.locator('#outlined').waitFor(); await page.evaluate(()=>document.fonts.ready);
      row.initialGeometry=await geometry(page);
      await page.locator('#outlined').fill('Bob'); row.checks.push(check('edit',await page.locator('#outlined').inputValue(),'Bob',env));
      await page.locator('#refused').fill('Changed'); row.checks.push(check('controlled refusal',await page.locator('#refused').inputValue(),'Fixed',env));
      row.checks.push(check('disabled native',await page.locator('#disabled').isDisabled(),true,env));
      row.checks.push(check('readonly native',await page.locator('#readonly').getAttribute('readonly'),'',env));
      row.checks.push(check('required validity',await page.locator('#required').evaluate(e=>e.validity.valueMissing),true,env));
      await page.locator('#required').fill('not-email'); row.checks.push(check('type email',await page.locator('#required').evaluate(e=>e.validity.typeMismatch),true,env));
      await page.locator('#required').fill('alice@example.com');
      await page.locator('#textarea').fill('First\nSecond\nThird\nFourth'); row.checks.push(check('textarea newline',(await page.locator('#textarea').inputValue()).includes('\n'),true,env));
      await page.locator('#native').pressSequentially('1234567'); row.checks.push(check('slot precedence',await page.locator('#native').inputValue(),'12345',env));
      row.checks.push(check('slot accessible label',await page.locator('#native').getAttribute('aria-label'),'Final label',env));
      row.formData=await page.locator('#qa-form').evaluate(e=>Object.fromEntries(new FormData(e)));
      row.checks.push(check('disabled omitted',Object.hasOwn(row.formData,'disabled'),false,env));
      row.checks.push(check('readonly submitted',row.formData.readonly,'Retained',env));
      await page.getByRole('button',{name:'Reset form'}).click(); row.checks.push(check('native reset',await page.locator('#outlined').inputValue(),'Alice',env));
      await page.getByRole('button',{name:'Toggle error'}).click(); row.checks.push(check('error invalid',await page.locator('#required').getAttribute('aria-invalid'),'true',env));
      row.checks.push(check('helper association',await page.locator('#required').getAttribute('aria-describedby'),'required-helper',env));
      await page.locator('#filled').scrollIntoViewIfNeeded();
      const recorder=await recordMotion(page,{container:'[data-md3-text-field]:has(#filled) [data-md3-field-container]',label:'label[for="filled"]',field:'#filled',root:'[data-md3-text-field]:has(#filled)'},180);
      await page.locator('#filled').click();
      if(name==='chromium'&&reducedMotion==='no-preference') {await shot(page,'focus-intermediate-0',false); await shot(page,'focus-intermediate-1',false);}
      await page.waitForTimeout(500);
      const info={outputDir:dir,outputPath:f=>path.join(dir,f),attach:async()=>{}};
      const recording=await recorder.stop(info,`${env}-motion`);
      const first=recording.frames.find(f=>f.elements.field)?.elements.field;
      row.motion=analyzeSpatialConstraints(recording,[{id:'TF03-control-width',kind:'range',target:'field',metric:'width',min:first.width-1,max:first.width+1},{id:'TF03-control-height',kind:'range',target:'field',metric:'height',min:first.height-1,max:first.height+1}],{tolerancePx:1,maxFrameGapMs:100,minSamples:2});
      row.motion.labelDistinctY=[...new Set(recording.frames.map(f=>f.elements.label?.y).filter(v=>v!==undefined))].length;
      row.motion.labelDistinctHeights=[...new Set(recording.frames.map(f=>f.elements.label?.height).filter(v=>v!==undefined))].length;
      await page.locator('#filled').fill('Readable value'); await page.locator('#filled').blur();
      await page.getByRole('button',{name:'Open nested field'}).click(); await page.locator('#nested').fill('Nested works'); row.checks.push(check('nested input',await page.locator('#nested').inputValue(),'Nested works',env));
      await page.getByRole('button',{name:'Close nested'}).click();
      if(reducedMotion==='no-preference') {
        row.axe=await new AxeBuilder({page}).include('main').analyze().then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));
        await shot(page,`${name}-normal`);
      }
      if(name==='chromium'&&reducedMotion==='no-preference') {
        await page.goto('http://127.0.0.1:6106/iframe.html?id=components-textfield--playground&viewMode=story&globals=brand:material;motionScheme:expressive;colorScheme:light');
        await page.locator('[data-md3-field-input]').waitFor(); await shot(page,'storybook-playground',false);
        row.storybookInputName=await page.locator('[data-md3-field-input]').getAttribute('aria-labelledby');
      }
      await context.close();
    }
    if(name==='chromium') {
      const context=await browser.newContext({viewport:{width:320,height:700},hasTouch:true,isMobile:true}); const page=await context.newPage();
      for(const [label,params] of [['compact','width=280'],['rtl-large','width=280&dir=rtl&scale=2'],['narrow','width=160'],['dark','scheme=dark'],['large','scale=2']]) {
        await page.goto(`${base}?${params}`); await page.locator('#filled').waitFor(); await page.evaluate(()=>document.fonts.ready);
        const row={name:label,geometry:await geometry(page),pageOverflow:await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth}))};
        results.environments.push(row); await shot(page,`boundary-${label}`);
        await page.locator('#filled').tap(); await page.locator('#filled').pressSequentially('Touch'); row.touchValue=await page.locator('#filled').inputValue();
        await page.locator('#adorned').scrollIntoViewIfNeeded(); await page.getByRole('button',{name:'Show password'}).tap();
        row.adornmentFocus=await page.evaluate(()=>({active:document.activeElement?.getAttribute('aria-label'),label:getComputedStyle(document.querySelector('label[for="adorned"]')).fontSize,inputFocused:document.activeElement?.id==='adorned'}));
      }
      await page.emulateMedia({forcedColors:'active'}); await page.goto(base); await page.locator('#filled').click(); await shot(page,'forced-colors',false);
      await context.close();
    }
    await browser.close();
  } catch(e) {results.failures.push({name,stage:'execution',message:e.stack}); if(browser) await browser.close();}
  await writeFile(path.join(dir,'results.json'),JSON.stringify(results,null,2));
}
await writeFile(path.join(dir,'results.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify({firstUiCheckAt:results.firstUiCheckAt,environments:results.environments.map(e=>({name:e.name,version:e.version,reducedMotion:e.reducedMotion,motion:e.motion,axe:e.axe,overflow:e.pageOverflow})),failures:results.failures,screenshots:results.screenshots},null,2));
