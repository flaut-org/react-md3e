import { readFile, writeFile } from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/extended-fab/';
const audit=JSON.parse(await readFile(dir+'audit-results.json','utf8'));
const ctl=JSON.parse(await readFile(dir+'control-results.json','utf8'));
const elevation=JSON.parse(await readFile(dir+'elevation-state-control.json','utf8'));
const rows=[];
const near=(a,b)=>Math.abs(a-b)<=0.75;
const add=(id,browser,pass,evidence)=>rows.push({id,browser,status:pass?'PASS':'FAIL',evidence});
const get=(browser,name)=>audit.steps.find(s=>s.name===browser+':'+name)?.value;
const lum=(rgb)=>rgb.map(n=>n/255).map(n=>n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4).reduce((v,n,i)=>v+n*[0.2126,0.7152,0.0722][i],0);
const rgb=(s)=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const ratio=(a,b)=>{const x=lum(rgb(a)),y=lum(rgb(b));return(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
for(const browser of['chromium','firefox','webkit']){
 const expanded=get(browser,'geometry-expanded');
 const collapsed=get(browser,'collapsed-name-and-geometry');
 for(let i=0;i<3;i++){
  const height=[56,80,96][i],icon=[24,28,36][i],inset=[16,26,28][i],gap=[8,12,16][i],corner=[16,20,28][i];
  const e=expanded.measurements[i],c=collapsed.measurements[i];
  add('EF-01',browser,near(e.rect.height,height)&&e.rect.width>=height-0.75&&near(e.icon.width,icon)&&near(e.icon.height,icon)&&near(parseFloat(e.style.paddingInlineStart),inset)&&near(parseFloat(e.style.gap),gap)&&near(parseFloat(e.style.borderRadius),corner)&&near(e.label.x-e.icon.right,gap),{size:i,measured:e});
  add('EF-02',browser,near(c.rect.width,height)&&near(c.rect.height,height)&&near(c.icon.x+c.icon.width/2,c.rect.x+c.rect.width/2)&&near(c.icon.y+c.icon.height/2,c.rect.y+c.rect.height/2)&&c.labelOpacity==='0',{size:i,measured:c});
  const minimum=i===2?3:4.5;
  add('EF-04-contrast-A6',browser,ratio(e.style.color,e.style.background)>=minimum,{size:i,ratio:ratio(e.style.color,e.style.background),minimum});
 }
 const native=get(browser,'native-input');
 add('EF-06',browser,native.defaultLog==='default-click\ndefault-click\ndefault-click'&&!native.log.includes('DISABLED')&&(native.log.match(/submit:save/g)||[]).length===2&&(native.log.match(/link-click/g)||[]).length===2,{log:native.log,defaultLog:native.defaultLog});
 add('EF-07',browser,native.disabledLink.attrs.href===null&&native.disabledLink.attrs.ariaDisabled==='true'&&native.disabledLink.attrs.tabIndex===-1&&native.afterTab==='native-submit'&&native.ref==='true',{attrs:native.disabledLink.attrs,afterTab:native.afterTab,ref:native.ref});
 add('EF-05',browser,get(browser,'interrupt').interrupted.every((n,i)=>near(n.rect.width,[56,80,96][i]))&&get(browser,'interrupt').final.every((n,i)=>near(n.rect.width,expanded.measurements[i].rect.width)),{finalWidths:get(browser,'interrupt').final.map(x=>x.rect.width)});
 const rtl=get(browser,'dark-rtl');
 add('EF-12-RTL',browser,rtl.recording.before.every(n=>n.icon.x>n.label.x+n.label.width-0.75)&&rtl.recording.analysis.violations.length===0&&rtl.recording.analysis.samplingAdequate,{rtlGeometry:rtl.recording.before.map(x=>({icon:x.icon,label:x.label})),spatial:rtl.recording.analysis});
 for(const color of rtl.colors){add('EF-04-contrast-A6',browser,ratio(color.style.color,color.style.background)>=4.5,{role:color.id,ratio:ratio(color.style.color,color.style.background),minimum:4.5});}
 for(const name of['motion-collapse','motion-expand']){const r=get(browser,name);add('EF-10',browser,r.analysis.samplingAdequate&&r.analysis.violations.length===0,{name,analysis:r.analysis});}
 const reduced=get(browser,'reduced-forced');
 add('EF-11',browser,reduced.collapsed.interpolation.every(x=>x.runningFrames===0)&&reduced.expanded.interpolation.every(x=>x.runningFrames===0)&&reduced.collapsed.analysis.violations.length===0&&reduced.expanded.analysis.violations.length===0,{collapse:reduced.collapsed.analysis,expand:reduced.expanded.analysis});
 const control=ctl.runs.find(x=>x.engine===browser);
 add('EF-05-focus',browser,control.collapse.focus==='motion-small'&&control.expand.focus==='motion-small',{collapse:control.collapse.focus,expand:control.expand.focus});
 add('EF-08-axe',browser,[control.axeLight,control.axeExpandedAfter,control.axeDark,control.axeDarkCollapsed].every(x=>x.violations.length===0),{scans:[control.axeLight,control.axeExpandedAfter,control.axeDark,control.axeDarkCollapsed]});
 for(const record of elevation.runs.filter(r=>r.engine===browser)){add('EF-04-pressed-elevation',browser,record.rest.shadow===record.press.shadow&&record.press.active===true,{id:record.id,rest:record.rest.shadow,pressed:record.press.shadow,hover:record.hover.shadow,active:record.press.active});}
}
const out={at:new Date().toISOString(),criteria:'initial-inventory v1 with amendments A1–A6',summary:{pass:rows.filter(x=>x.status==='PASS').length,fail:rows.filter(x=>x.status==='FAIL').length},rows};
await writeFile(dir+'verification-results.json',JSON.stringify(out,null,2));console.log(out.summary);console.log(rows.filter(x=>x.status==='FAIL').map(x=>({id:x.id,browser:x.browser,evidence:x.evidence})));
