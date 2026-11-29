import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const dir=new URL('../',import.meta.url).pathname;
const rows=[];
for(const engine of ['chromium','firefox','webkit']){
 const b=await ({chromium,firefox,webkit})[engine].launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button-group'}}:{})});
 const p=await b.newPage({viewport:{width:1280,height:1000}});const entry={engine,version:b.version(),at:new Date().toISOString(),checks:[]};
 const load=async(query)=>{await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/button-group/harness-v2.html?'+new URLSearchParams(query));await p.locator('[data-harness-version="button-group-v2"]').waitFor();await p.evaluate(()=>document.fonts.ready);};
 await load({long:'true',longControl:'true',width:'640'});
 entry.long=await p.evaluate(()=>{
  const inspect=b=>{const box=b.getBoundingClientRect(),s=getComputedStyle(b),label=b.querySelector('span:last-child'),r=label.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(label);const t=range.getBoundingClientRect();return {id:b.id,text:b.textContent,box:{x:box.x,y:box.y,width:box.width,height:box.height},label:{x:r.x,width:r.width},textRange:{x:t.x,width:t.width},overflowLeft:Math.max(0,box.x-t.x),overflowRight:Math.max(0,t.right-box.right),padding:s.paddingInline,flex:s.flex,font:s.fontSize}};
  return {group:[...document.querySelectorAll('#subject button')].map(inspect),plain:[...document.querySelectorAll('#plain-controls button')].map(inspect),parentWidth:document.querySelector('#frame').getBoundingClientRect().width};
 });
 await p.screenshot({path:dir+`artifacts/${engine}-long-label-control.png`,fullPage:true});
 await load({scenario:'native'});
 await p.locator('#before').focus();await p.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
 entry.hidden={focus:await p.evaluate(()=>document.activeElement.id),before:await p.locator('#hidden-child').getAttribute('aria-pressed')};
 await p.locator('#hidden-child').click();entry.hidden.after=await p.locator('#hidden-child').getAttribute('aria-pressed');
 await load({scenario:'integration'});await p.locator('#open-dialog').click();await p.locator('#open-popover').click();await p.locator('#nested-b').click();
 entry.nested={focusBefore:await p.evaluate(()=>document.activeElement.id)};
 await p.keyboard.press('Escape');await p.getByRole('dialog',{name:'Group popover',exact:true}).waitFor({state:'hidden'});await p.waitForTimeout(450);
 entry.nested.afterFirst={focus:await p.evaluate(()=>document.activeElement.id),dialogVisible:await p.getByRole('alertdialog',{name:'Group dialog',exact:true}).isVisible()};
 await p.keyboard.press('Escape');await p.getByRole('alertdialog',{name:'Group dialog',exact:true}).waitFor({state:'hidden'});await p.waitForTimeout(450);
 entry.nested.afterSecond={focus:await p.evaluate(()=>document.activeElement.id),dialogVisible:await p.getByRole('alertdialog',{name:'Group dialog',exact:true}).isVisible()};
 await load({scenario:'geometry',shape:'square'});
 entry.square=await p.locator('[data-group-variant="connected"]').evaluateAll(ns=>ns.map(n=>({id:n.id,first:[...n.querySelectorAll('button')].map(b=>({id:b.id,shape:b.dataset.shape,tl:getComputedStyle(b).borderTopLeftRadius,tr:getComputedStyle(b).borderTopRightRadius,br:getComputedStyle(b).borderBottomRightRadius,bl:getComputedStyle(b).borderBottomLeftRadius}))})));
 await p.screenshot({path:dir+`artifacts/${engine}-square-connected.png`,fullPage:true});
 rows.push(entry);await p.close();await b.close();await writeFile(dir+'investigation-results.json',JSON.stringify(rows,null,2));console.log(JSON.stringify({engine,hidden:entry.hidden,nested:entry.nested,long:entry.long}));
}
