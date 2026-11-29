import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness.html';
const results={startedAt:new Date().toISOString(),checks:[],scenarios:[],browsers:[],errors:[]};
let page,context;
const check=(id,condition,detail)=>{results.checks.push({id,status:condition?'PASS':'FAIL',detail});console.log(id,condition?'PASS':'FAIL');};
const get=async()=>page.evaluate(()=>({
  field:document.querySelector('#date-form input[data-md3-field-input]')?.value,
  hidden:document.querySelector('input[name="departure"]')?.value,
  bare:document.querySelector('#bare-date')?.value,
  bareHidden:document.querySelector('#bare-hidden')?.value,
  form:Object.fromEntries(new FormData(document.querySelector('#date-form'))),
  state:document.querySelector('#controlled-state')?.textContent,
  expanded:document.querySelector('[aria-haspopup="dialog"]')?.getAttribute('aria-expanded'),
  dialog:[...document.querySelectorAll('[data-picker-mode]')].map(e=>({mode:e.getAttribute('data-picker-mode'),modal:e.getAttribute('data-picker-modal'),rect:e.getBoundingClientRect().toJSON()})),
  active:{tag:document.activeElement?.tagName,label:document.activeElement?.getAttribute('aria-label'),date:document.activeElement?.getAttribute('data-date'),id:document.activeElement?.id},
  events:window.__events,
  viewport:{innerWidth,innerHeight,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth},
}));
const snapshot=async(name)=>{const s=await get();results.scenarios.push({name,...s});return s;};
async function fresh(query='',opts={}){
  if(context){await context.close();}
  context=await browser.newContext({viewport:{width:1280,height:900},locale:'en-US',timezoneId:'UTC',...opts});
  page=await context.newPage();
  page.on('pageerror',e=>results.errors.push({query,error:String(e)}));
  page.on('console',m=>{if(m.type()==='error'){results.errors.push({query,error:m.text()});}});
  await page.goto(`${base}?${query}`,{waitUntil:'domcontentloaded'});
  await page.locator('[data-harness-version="date-picker-v1"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const gate=await page.evaluate(()=>({marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),overlay:!!document.querySelector('vite-error-overlay'),vw:innerWidth,dw:document.documentElement.clientWidth}));
  if(gate.overlay||gate.marker!=='date-picker-v1'||gate.vw!==((opts.viewport??{}).width??1280)){throw new Error(`invalid harness ${JSON.stringify(gate)}`);}
  return gate;
}
const open=async()=>{await page.locator('#date-form [aria-haspopup="dialog"]').click();await page.locator('[data-picker-mode]').waitFor();await page.waitForTimeout(450);};
const select=async(day)=>page.locator(`[data-calendar-current] [data-date="${day}"]`).click();
const events=s=>s.events.filter(e=>['change','accept','close','open'].includes(e.type));
const image=async(name)=>page.screenshot({path:path.join(dir,name+'.png'),animations:'allow'});
const browser=await chromium.launch({headless:true});
results.browsers.push({name:'chromium',version:browser.version()});
try {
  await fresh();await open();await select('2024-02-29');
  let s=await snapshot('modal draft');check('modal-draft-saved-form',s.field==='02/29/2024'&&s.form.departure==='2024-02-28'&&s.expanded==='true',s);
  await page.getByRole('button',{name:'OK',exact:true}).click();await page.waitForTimeout(300);
  s=await snapshot('modal accept');check('modal-accept',s.field==='02/29/2024'&&s.hidden==='2024-02-29'&&s.events.filter(e=>e.type==='accept').length===1&&s.events.some(e=>e.type==='close'&&e.reason==='accept'),events(s));
  for(const kind of ['Cancel','Escape','outside']){
    await fresh();await open();await select('2024-02-29');
    if(kind==='Cancel'){await page.getByRole('button',{name:'Cancel',exact:true}).click();}
    else if(kind==='Escape'){await page.keyboard.press('Escape');}
    else{await page.mouse.click(20,880);}
    await page.waitForTimeout(350);s=await snapshot('cancel '+kind);
    check('cancel-'+kind,s.field==='02/28/2024'&&s.form.departure==='2024-02-28'&&!s.events.some(e=>e.type==='accept')&&s.events.some(e=>e.type==='change'&&e.context.source==='cancel'),events(s));
  }
  for(const query of ['variant=docked','variant=docked&close=false','variant=modal&close=true']){
    await fresh(query);await open();await select('2024-02-29');s=await snapshot(query);
    check('close-default-'+query,query.includes('close=false')?s.expanded==='true'&&s.form.departure==='2024-02-28':s.expanded==='false'&&s.form.departure==='2024-02-29'&&s.events.filter(e=>e.type==='accept').length===1,events(s));
    if(query.includes('close=false')){await page.getByRole('button',{name:'OK',exact:true}).click();}
  }
  await fresh('mode=input&required=true');await open();
  const input=page.locator('[data-picker-input] input[data-md3-field-input]');
  await input.fill('02/30/2024');s=await snapshot('invalid modal input');
  check('invalid-blocks-accept',await page.getByRole('button',{name:'OK',exact:true}).isDisabled(),s);
  await page.getByRole('button',{name:'Switch to calendar'}).click();await page.waitForTimeout(350);
  check('invalid-blocks-after-mode',await page.getByRole('button',{name:'OK',exact:true}).isDisabled(),await get());
  await page.getByRole('button',{name:'Switch to text input'}).click();
  check('invalid-raw-retained',(await input.inputValue())==='02/30/2024',await get());
  await input.fill('02/29/2024');await page.getByRole('button',{name:'OK',exact:true}).click();await page.waitForTimeout(300);s=await snapshot('corrected input accept');
  check('corrected-input-accept',s.form.departure==='2024-02-29',events(s));
  await fresh('required=true');await open();await page.getByRole('button',{name:'Clear',exact:true}).click();
  check('required-clear-invalid',await page.getByRole('button',{name:'OK',exact:true}).isDisabled(),await snapshot('required clear'));
  for(const ownership of ['echo','frozen']){
    await fresh('controlled='+ownership);await open();await select('2024-02-29');s=await snapshot('controlled '+ownership+' draft');
    check('controlled-'+ownership+'-ownership',s.state===(ownership==='echo'?'2024-02-29':'2024-02-28')&&s.form.departure===(ownership==='echo'?'2024-02-29':'2024-02-28'),events(s));
    await page.keyboard.press('Escape');await page.waitForTimeout(300);s=await snapshot('controlled '+ownership+' cancel');
    check('controlled-'+ownership+'-cancel',s.field==='02/28/2024'&&s.state==='2024-02-28'&&s.events.some(e=>e.type==='change'&&e.context.source==='cancel'),events(s));
  }
  await fresh('controlled=echo&variant=docked&close=false');await open();await select('2024-02-29');
  await page.getByRole('button',{name:'External value',exact:true}).click();await page.waitForTimeout(200);s=await snapshot('external controlled value');
  await page.keyboard.press('Escape');await page.waitForTimeout(300);s=await snapshot('external controlled baseline cancel');
  check('external-baseline',s.field==='03/10/2024'&&s.state==='2024-03-10',events(s));
  await fresh('opencontrol=true');await page.getByRole('button',{name:'External open',exact:true}).click();await page.waitForTimeout(500);s=await snapshot('external open');
  check('external-open-no-callback',s.expanded==='true'&&!s.events.some(e=>e.type==='open'||e.type==='close'),events(s));
  await page.keyboard.press('Escape');await page.waitForTimeout(200);
  for(const cancel of ['none','react','native','capture']){
    await fresh('cancel='+cancel);
    await page.locator('#date-form input[data-md3-field-input]').fill('03/10/2024');
    await page.locator('#bare-date').fill('03/10/2024');
    await page.evaluate(()=>{document.querySelector('#bare-hidden').value='2024-03-10';window.__events.length=0;});
    const before=await snapshot('before reset '+cancel);
    await page.getByRole('button',{name:'Native reset',exact:true}).click();await page.waitForTimeout(250);
    s=await snapshot('reset '+cancel);
    check('form-reset-'+cancel,cancel==='none'?s.field==='02/28/2024'&&s.form.departure==='2024-02-28'&&s.bare==='02/28/2024':s.field===before.field&&s.form.departure===before.form.departure&&s.bare===before.bare,s);
    check('reset-no-synthetic-'+cancel,!s.events.some(e=>e.type==='change'||e.type==='accept'),events(s));
    if(cancel==='react'){await image('cancelled-reset-after');}
  }
  await fresh('fieldset=true');s=await snapshot('disabled fieldset');
  const disableds=await page.locator('#date-form input,#date-form [aria-haspopup="dialog"]').evaluateAll(es=>es.map(e=>({tag:e.tagName,name:e.getAttribute('name'),type:e.getAttribute('type'),disabled:e.matches(':disabled')})));
  check('fieldset-form-disabled',!('departure' in s.form)&&!('bare' in s.form),{s,disableds});
  await fresh('readonly=true');await open();await page.getByRole('button',{name:'Next month',exact:true}).click();await page.waitForTimeout(350);s=await snapshot('readonly navigation');
  check('readonly-preserves',s.field==='02/28/2024'&&!s.events.some(e=>e.type==='change'||e.type==='accept')&&await page.getByRole('button',{name:'OK',exact:true}).isDisabled(),s);
  await fresh('disabled=true');check('disabled-no-open',await page.locator('#date-form [aria-haspopup="dialog"]').isDisabled(),await snapshot('disabled'));

  for(const entry of ['pointer','keyboard']){
    await fresh('empty=true');
    if(entry==='pointer'){await open();}
    else{await page.locator('#before').focus();await page.keyboard.press('Tab');await page.keyboard.press('Alt+ArrowDown');await page.waitForTimeout(500);}
    s=await snapshot('focus '+entry+' entry');
    const tabStops=await page.locator('[data-calendar-current] [data-date][tabindex="0"]').count();
    check('entry-focus-'+entry,s.active.date==='2024-02-29'&&tabStops===1,s);
    const focusTrail=[];
    for(let i=0;i<8;i++){await page.keyboard.press('Tab');focusTrail.push((await get()).active);}
    for(let i=0;i<3;i++){await page.keyboard.press('Shift+Tab');focusTrail.push((await get()).active);}
    check('modal-tab-contained-'+entry,await page.evaluate(()=>!!document.activeElement?.closest('[data-picker-mode]')),focusTrail);
    await page.keyboard.press('Escape');await page.waitForTimeout(350);s=await snapshot('focus '+entry+' escape');
    check('focus-return-'+entry,s.active.label==='Choose date',s.active);
  }
  await fresh('variant=docked&close=false');await page.locator('#date-form [aria-haspopup="dialog"]').focus();await page.keyboard.press('Space');await page.waitForTimeout(450);s=await snapshot('docked keyboard space');
  check('docked-space-open',s.expanded==='true'&&s.active.date==='2024-02-28',s);
  await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');s=await snapshot('docked keyboard day');
  check('docked-keyboard-draft',s.field==='02/29/2024',events(s));
  await page.keyboard.press('Escape');
  await fresh('nested=true&variant=docked&close=false');await open();await image('nested-docked');
  await page.keyboard.press('Escape');await page.waitForTimeout(350);
  check('nested-dismiss-top',await page.getByRole('dialog',{name:'Booking',exact:true}).isVisible()&&await page.locator('[data-picker-mode]').count()===0,await snapshot('nested escape'));
  await fresh('variant=docked&constrained=true');await open();s=await snapshot('constrained docked');await image('constrained-docked');
  const hit=await page.locator('[data-date="2024-02-29"]').evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));});
  check('constrained-visible-hit',hit&&s.dialog[0].rect.x>=0&&s.dialog[0].rect.y>=0,s);await select('2024-02-29');

  for(const [name,query,opts] of [
    ['dark-rtl','dir=rtl&locale=ar-EG&scheme=dark&theme=expressive',{}],
    ['long-uk','locale=uk-UA&long=true&label='+encodeURIComponent('Дуже довга назва дати вильоту для родинної подорожі'),{viewport:{width:600,height:700}}],
    ['compact','variant=responsive',{viewport:{width:320,height:640},isMobile:true,hasTouch:true}],
    ['short','variant=docked',{viewport:{width:900,height:360}}],
    ['boundary','variant=responsive',{viewport:{width:600,height:480}}],
  ]){
    await fresh(query,opts);await open();s=await snapshot(name);await image(name);
    const g=s.dialog[0]?.rect;
    check('usable-'+name,!!g&&g.x>=-.5&&g.y>=-.5&&g.right<=s.viewport.innerWidth+.5&&g.bottom<=s.viewport.innerHeight+.5&&s.viewport.scrollWidth<=s.viewport.clientWidth+.5,s);
    if(name==='compact'){
      await page.getByRole('button',{name:'Switch to text input'}).tap();await page.waitForTimeout(250);
      await page.locator('[data-picker-input] input[data-md3-field-input]').fill('03/10/2024');await page.getByRole('button',{name:'OK',exact:true}).tap();await page.waitForTimeout(250);
      check('touch-input-accept',(await get()).form.departure==='2024-03-10',await snapshot('touch accepted'));
    }
    if(name==='short'){
      check('short-input-fallback',s.dialog[0].mode==='input'&&await page.getByRole('button',{name:'Switch to calendar'}).isDisabled(),s);
      await page.setViewportSize({width:1280,height:900});await page.waitForTimeout(450);s=await snapshot('resized short to tall');
      check('resize-calendar-recovery',s.dialog[0].mode==='calendar',s);
    }
  }
  await fresh();await open();
  const axe=await new AxeBuilder({page}).analyze();
  await writeFile(path.join(dir,'axe-modal.json'),JSON.stringify(axe,null,2));
  check('axe-modal',axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length})));
  const controls=await page.locator('[data-picker-mode] button,#date-form [aria-haspopup="dialog"]').evaluateAll(es=>es.filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {name:e.getAttribute('aria-label')||e.textContent,date:e.getAttribute('data-date'),width:r.width,height:r.height,color:s.color,background:s.backgroundColor};}));
  await writeFile(path.join(dir,'control-targets.json'),JSON.stringify(controls,null,2));
  check('picker-owned-targets-48',controls.filter(c=>!c.date).every(c=>c.width>=47.5&&c.height>=47.5),controls.filter(c=>!c.date));
  await image('focused-modal');
}catch(error){results.fatal=String(error);console.log('fatal',String(error));}
finally{if(context){await context.close();}await browser.close();}
await writeFile(path.join(dir,'audit-v1.json'),JSON.stringify(results,null,2));

const cross=[];
for(const [name,engine] of [['firefox',firefox],['webkit',webkit]]){
  let b;
  try{
    await mkdir(`/private/tmp/react-md3e-qa-firefox-date-picker`,{recursive:true});
    b=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-date-picker'}}:{})});
    const c=await b.newContext({viewport:{width:1280,height:900},locale:'en-US',timezoneId:'UTC'});const p=await c.newPage();const errors=[];
    p.on('pageerror',e=>errors.push(String(e)));
    await p.goto(base);await p.locator('[data-harness-version="date-picker-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);
    await p.locator('[aria-haspopup="dialog"]').click();await p.waitForTimeout(600);
    const focus=await p.evaluate(()=>document.activeElement?.outerHTML);
    await p.locator('[data-date="2024-02-29"]').click();await p.getByRole('button',{name:'OK',exact:true}).click();await p.waitForTimeout(350);
    const accepted=await p.locator('input[name="departure"]').inputValue();
    await p.locator('#date-form input[data-md3-field-input]').fill('03/10/2024');await p.locator('#bare-date').fill('03/10/2024');
    await p.evaluate(()=>{document.querySelector('#date-form').addEventListener('reset',e=>e.preventDefault());window.__events.length=0;});
    await p.getByRole('button',{name:'Native reset',exact:true}).click();await p.waitForTimeout(250);
    const reset=await p.evaluate(()=>({field:document.querySelector('#date-form input[data-md3-field-input]').value,iso:document.querySelector('input[name="departure"]').value,bare:document.querySelector('#bare-date').value,form:Object.fromEntries(new FormData(document.querySelector('#date-form'))),events:window.__events}));
    await p.locator('[aria-haspopup="dialog"]').click();await p.waitForTimeout(600);await p.screenshot({path:path.join(dir,`${name}-modal.png`)});
    await p.keyboard.press('Escape');await p.waitForTimeout(350);
    const returnFocus=await p.evaluate(()=>({id:document.activeElement?.id,label:document.activeElement?.getAttribute('aria-label')}));
    cross.push({name,version:b.version(),accepted,focus,returnFocus,reset,errors,gate:await p.evaluate(()=>({overlay:!!document.querySelector('vite-error-overlay'),marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),vw:innerWidth,dw:document.documentElement.clientWidth}))});
    await c.close();
  }catch(error){cross.push({name,error:String(error)});}
  finally{if(b){await b.close();}}
}
await writeFile(path.join(dir,'cross-browser-v1.json'),JSON.stringify(cross,null,2));
console.log(JSON.stringify({checks:results.checks.map(({id,status})=>({id,status})),fatal:results.fatal,cross:cross.map(x=>({name:x.name,version:x.version,error:x.error,accepted:x.accepted,reset:x.reset}))},null,2));
