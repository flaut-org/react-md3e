import { chromium, firefox, webkit } from 'playwright';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);const rows=[];
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
  const b=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-fab-menu-item'}}:{})});const p=await b.newPage();
  await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/harness-v2.html?mode=hidden');await p.waitForSelector('[data-harness-version="fab-menu-item-v2"]');await p.getByRole('button',{name:'Create actions',exact:true}).click();await p.waitForTimeout(800);const steps=[];
  for(const key of['Home','ArrowDown','ArrowDown','ArrowUp']){await p.keyboard.press(key);await p.waitForTimeout(50);steps.push({key,active:await p.evaluate(()=>document.activeElement.id)});}
  rows.push({browser:name,steps,events:await p.evaluate(()=>window.audit.events),snapshot:await p.getByRole('menu',{name:'Create actions'}).ariaSnapshot()});await b.close();
}await writeFile(path.join(dir,'hidden-keyboard.json'),JSON.stringify(rows,null,2));console.log(JSON.stringify(rows));
