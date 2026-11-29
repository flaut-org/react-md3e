import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const b=await chromium.launch({headless:true});const rows=[];
try{
 for(const source of ['storybook','next']){
 const c=await b.newContext({viewport:{width:1100,height:850}});const p=await c.newPage();const consoleRows=[];p.on('console',m=>{if(['error','warning'].includes(m.type()))consoleRows.push({type:m.type(),text:m.text()});});p.on('pageerror',e=>consoleRows.push({type:'pageerror',text:e.message}));
 const row={source,startedAt:new Date().toISOString()};try{
 if(source==='storybook'){
 const r=await p.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--submenus&viewMode=story',{waitUntil:'networkidle'});row.status=r.status();await p.getByRole('button',{name:'Open menu',exact:true}).press('ArrowDown');await p.waitForTimeout(550);await p.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');await p.waitForTimeout(550);row.snapshot=await p.getByRole('menu',{name:'Share',exact:true}).ariaSnapshot();await p.getByRole('menuitem',{name:'Export',exact:true}).press('ArrowRight');await p.waitForTimeout(550);row.deepFocus=await p.evaluate(()=>document.activeElement?.textContent);await p.screenshot({path:new URL('artifacts/storybook-deep-submenu.png',root).pathname});await p.keyboard.press('Escape');await p.waitForTimeout(550);row.afterEscape={share:await p.getByRole('menu',{name:'Share',exact:true}).isVisible(),focus:await p.evaluate(()=>document.activeElement?.textContent)};
 }else{
 const response=await p.request.get('http://127.0.0.1:3100/menus');const html=await response.text();row.httpStatus=response.status();row.serverEvidence={triggerMarkup:/Vertical menu with gap/.test(html),rscPayload:html.includes('self.__next_f.push'),submenuLabelInPayload:html.includes('Item 4'),clientReferences:html.includes('MenuSubmenu')};await writeFile(new URL('source-local/next-menus-response.html',root),html);
 await p.goto('http://127.0.0.1:3100/menus',{waitUntil:'networkidle'});await p.getByRole('button',{name:'Vertical menu with gap',exact:true}).press('ArrowDown');await p.waitForTimeout(550);await p.getByRole('menuitem',{name:'Item 4',exact:true}).press('ArrowRight');await p.waitForTimeout(550);row.snapshot=await p.getByTestId('gap-submenu').ariaSnapshot();row.focus=await p.evaluate(()=>document.activeElement?.textContent);await p.screenshot({path:new URL('artifacts/next-server-authored-submenu.png',root).pathname});await p.getByRole('menuitem',{name:'Send to device',exact:true}).press('Enter');await p.waitForTimeout(550);row.closed=!(await p.getByTestId('gap-submenu').isVisible());
 }
 }catch(e){row.error=e.message;}row.console=consoleRows;await c.close();rows.push(row);
 }
}finally{await b.close();}await writeFile(new URL('integration-results-v1.json',root),JSON.stringify(rows,null,2));console.log(JSON.stringify(rows,null,2));
