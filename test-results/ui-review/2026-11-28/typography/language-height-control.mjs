import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from '@playwright/test';
const dir=new URL('./',import.meta.url);
const hypothesis=JSON.parse(await readFile(new URL('language-height-hypothesis.json',dir),'utf8'));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1280,height:1000}});
const result={hypothesisSavedAt:hypothesis.savedAt,firstNewComponentUiAt:new Date().toISOString(),browser:{name:'Chromium',version:browser.version()},url:'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/language-height.html',cases:[],logs:[]};
page.on('pageerror',e=>result.logs.push(e.message));
await page.goto(result.url);
await page.waitForSelector('[data-harness-version="typography-language-v1"]');
await page.evaluate(()=>document.fonts.ready);
const session=await page.context().newCDPSession(page);
const {root}=await session.send('DOM.getDocument');
for(const lang of ['th','hi']) {
  const measurements=[];
  for(const kind of ['type','native-fixed','native-normal']) {
    const id=`${lang}-${kind}`;
    const value=await page.locator(`#${id}`).evaluate(n=>{
      const b=n.getBoundingClientRect(),p=n.parentElement.getBoundingClientRect(),s=getComputedStyle(n);
      const rect=r=>({x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right});
      const lines=[...n.childNodes].filter(x=>x.nodeType===Node.TEXT_NODE).map(x=>{const r=document.createRange();r.selectNode(x);return {text:x.textContent,rects:[...r.getClientRects()].map(rect)};});
      return {id:n.id,text:n.textContent,tag:n.tagName,lang:n.lang,box:rect(b),parent:rect(p),computed:{fontFamily:s.fontFamily,fontSize:s.fontSize,lineHeight:s.lineHeight,fontWeight:s.fontWeight,letterSpacing:s.letterSpacing,overflow:s.overflow},lines};
    });
    try {
      const {nodeId}=await session.send('DOM.querySelector',{nodeId:root.nodeId,selector:`#${id}`});
      value.platformFonts=(await session.send('CSS.getPlatformFontsForNode',{nodeId})).fonts;
    } catch(e) {value.platformFontsUnavailable=e.message;}
    measurements.push(value);
  }
  const type=measurements[0],native=measurements[1];
  result.cases.push({lang,measurements,domContentEqual:type.text===native.text,explicitMetricsEqual:JSON.stringify(type.computed)===JSON.stringify(native.computed),paragraphHeightEqual:Math.abs(type.box.height-native.box.height)<=.5,withinAutoHeightParent:measurements.every(m=>m.box.x>=m.parent.x-.5&&m.box.y>=m.parent.y-.5&&m.box.right<=m.parent.right+.5&&m.box.bottom<=m.parent.bottom+.5),inkLegibilityStatus:'PENDING_ACTUAL_IMAGE_REVIEW',automaticLanguageAdaptation:'UNVERIFIED; no promised detection or numeric enlargement inferred'});
}
await page.screenshot({path:new URL('language-height-chromium.png',dir).pathname,fullPage:true,animations:'allow'});
result.completedAt=new Date().toISOString();
await writeFile(new URL('language-height-results.json',dir),JSON.stringify(result,null,2));
await browser.close();
console.log(JSON.stringify({savedAt:hypothesis.savedAt,firstNewComponentUiAt:result.firstNewComponentUiAt,cases:result.cases.map(c=>({lang:c.lang,domContentEqual:c.domContentEqual,explicitMetricsEqual:c.explicitMetricsEqual,paragraphHeightEqual:c.paragraphHeightEqual,withinAutoHeightParent:c.withinAutoHeightParent,platformFonts:c.measurements[0].platformFonts})),logs:result.logs}));
