import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root='test-results/ui-review/2026-11-28/dialog-content';
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content/harness-v2.html';
const result={at:new Date().toISOString(),cases:[],failures:[]};
const attempt=async(name,fn)=>{try{result.cases.push({name,value:await fn()});console.log('DONE',name);}catch(error){result.failures.push({name,message:error.message,stack:error.stack});console.log('ERROR',name,error.message);}await writeFile(`${root}/raw/supplement-v2.json`,JSON.stringify(result,null,2));};
const b=await chromium.launch({headless:true});
await attempt('v2-no-title-empty-keyboard-geometry',async()=>{
 const ctx=await b.newContext({viewport:{width:1000,height:720}});const p=await ctx.newPage();await p.goto(`${base}?mode=short&noTitle`);await p.locator('[data-harness-version="dialog-content-v2"]').waitFor();await p.getByTestId('open').click();await p.waitForTimeout(650);
 const label=await p.getByTestId('popup').getAttribute('aria-label');const axe=await new AxeBuilder({page:p}).include('[data-testid="popup"]').analyze();await p.screenshot({path:`${root}/images/no-title-v2.png`});
 await p.goto(`${base}?mode=empty`);await p.getByTestId('open').click();await p.waitForTimeout(650);const empty=await p.getByTestId('content').evaluate(n=>({children:n.childElementCount,height:n.getBoundingClientRect().height,padding:getComputedStyle(n).padding}));await p.screenshot({path:`${root}/images/empty-v2.png`});
 await p.goto(`${base}?mode=long`);await p.getByTestId('open').focus();await p.keyboard.press('Enter');await p.waitForTimeout(650);const focus=[];
 for(const key of ['Tab','Tab','Tab']){await p.keyboard.press(key);focus.push({key,active:await p.evaluate(()=>document.activeElement?.getAttribute('data-testid'))});}
 await p.keyboard.press('Enter');await p.keyboard.press('Shift+Tab');focus.push({key:'Shift+Tab',active:await p.evaluate(()=>document.activeElement?.getAttribute('data-testid'))});
 await p.keyboard.press('Shift+Tab');const scrollBefore=await p.getByTestId('content').evaluate(n=>n.scrollTop);await p.keyboard.press('Home');await p.keyboard.press('End');await p.waitForTimeout(350);const scrollAfter=await p.getByTestId('content').evaluate(n=>({top:n.scrollTop,max:n.scrollHeight-n.clientHeight}));
 const events=await p.evaluate(()=>window.qaEvents);await p.screenshot({path:`${root}/images/keyboard-focus-v2.png`});
 await p.goto(`${base}?mode=short`);await p.getByTestId('open').click();await p.waitForTimeout(650);
 const geometry=await p.evaluate(()=>{const pop=document.querySelector('[data-testid="popup"]');const title=document.querySelector('[data-testid="title"]');const first=document.querySelector('[data-testid="first"]');const content=document.querySelector('[data-testid="content"]');const t=getComputedStyle(title),c=getComputedStyle(content);const pb=pop.getBoundingClientRect(),tb=title.getBoundingClientRect(),fb=first.getBoundingClientRect(),cb=content.getBoundingClientRect();return {horizontalInsets:[fb.left-pb.left,pb.right-fb.right],titleLineBoxBottom:tb.y+parseFloat(t.paddingTop)+parseFloat(t.lineHeight),bodyFirstLineTop:fb.y,titleBodyLineBoxGap:fb.y-(tb.y+parseFloat(t.paddingTop)+parseFloat(t.lineHeight)),bodyFont:[c.fontSize,c.lineHeight,c.fontFamily],color:c.color,themeColor:c.getPropertyValue('--md-sys-color-on-surface-variant'),rects:{popup:pb.toJSON(),title:tb.toJSON(),content:cb.toJSON(),first:fb.toJSON()}};});await p.close();return {label,axe:axe.violations.map(v=>v.id),empty,focus,scrollBefore,scrollAfter,events,geometry};
});

await b.close();
