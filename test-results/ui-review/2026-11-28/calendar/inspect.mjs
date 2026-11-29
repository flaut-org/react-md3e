import { chromium,firefox,webkit } from '@playwright/test';
import fs from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/calendar';
const results={time:new Date().toISOString(),browsers:{}};
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
 try{await fs.mkdir(`/private/tmp/react-md3e-qa-firefox-calendar`,{recursive:true});const browser=await type.launch({headless:true,env:name==='firefox'?{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-calendar'}:undefined});
 const page=await browser.newPage({viewport:{width:1000,height:850}});const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('http://127.0.0.1:6206/'+dir+'/harness.html');await page.waitForTimeout(700);
 results.browsers[name]={version:browser.version(),capabilities:await page.evaluate(()=>({Temporal:typeof Temporal,weekInfo:typeof Intl.Locale.prototype.getWeekInfo})),errors,html:await page.locator('#parent').innerHTML(),marker:await page.locator('[data-harness-version]').getAttribute('data-harness-version')};
 await page.screenshot({path:`${dir}/${name}-initial.png`});await browser.close();
 }catch(e){results.browsers[name]={error:String(e)}}
}
await fs.writeFile(`${dir}/inspection.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
