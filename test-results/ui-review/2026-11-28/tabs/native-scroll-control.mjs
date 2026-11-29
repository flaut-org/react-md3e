import{chromium}from'playwright';import{writeFile}from'node:fs/promises';import path from'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:320,height:680}});
try{
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tabs/harness.html?case=layout&rtl=1&large=1');await page.locator('[data-harness-version=tabs-v1]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.getByTestId('scroll-tab-0').click();await page.keyboard.press('End');await page.waitForTimeout(450);
 const data=await page.getByTestId('scroll-list').evaluate(list=>{
  const originalTabs=[...list.querySelectorAll('[role=tab]')],widths=originalTabs.map(n=>n.getBoundingClientRect().width);
  const native=document.createElement('div');native.id='native-scroll-control';native.dir='rtl';native.style.cssText='display:flex;position:absolute;left:55px;top:200px;width:240px;box-sizing:border-box;padding-inline-start:52px;overflow-x:auto;scrollbar-width:none;';
  for(const[index,width]of widths.entries()){const b=document.createElement('button');b.type='button';b.textContent=originalTabs[index].textContent;b.style.cssText=`flex:0 0 auto;width:${width}px;box-sizing:border-box;`;native.append(b);}
  document.body.append(native);native.scrollLeft=-1e9;
  const measure=(l,t)=>{const r=l.getBoundingClientRect(),s=t.getBoundingClientRect();return{list:r.toJSON(),last:s.toJSON(),excessLeft:r.x-s.x,scrollLeft:l.scrollLeft,scrollWidth:l.scrollWidth,clientWidth:l.clientWidth};};
  return{devicePixelRatio,widths,library:measure(list,originalTabs.at(-1)),native:measure(native,native.lastElementChild)};
 });await writeFile(path.join(dir,'raw/native-scroll-control.json'),JSON.stringify(data,null,2));console.log(JSON.stringify(data,null,2));
}finally{await browser.close();}
