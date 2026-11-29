import { readFile, writeFile } from 'node:fs/promises';
const root=new URL('./',import.meta.url);
let h=await readFile(new URL('harness-v2.tsx',root),'utf8');
h=h.replace('data-harness-version="date-picker-v2"','data-harness-version="date-picker-v3"');
const hostLine='{host&&<ThemeProvider colorScheme="dark"><div id="custom-host" ref={hostRef}/></ThemeProvider>}';
h=h.replace('      '+hostLine+'\n','');
h=h.replace('    <main style=',`    ${hostLine}\n    <main style=`);
await writeFile(new URL('harness-v3.tsx',root),h,{flag:'wx'});
await writeFile(new URL('harness-v4.html',root),(await readFile(new URL('harness-v3.html',root),'utf8')).replace('harness-v2.tsx','harness-v3.tsx'),{flag:'wx'});
let f=await readFile(new URL('followup-v1.mjs',root),'utf8');
f=f.slice(f.indexOf("import { chromium }"));
f=f.replace(/const html=[\s\S]*?const browser=/,'const browser=');
const start=f.indexOf('try{');const tail=f.indexOf("  for(const host of ['early','late']){");
f=f.slice(0,start)+f.slice(start,start+5)+f.slice(tail);
f=f.replaceAll('harness-v3.html','harness-v4.html').replaceAll('date-picker-v2','date-picker-v3').replaceAll('followup-v1.json','followup-v2.json');
f=f.replace("p.locator('#custom-host').waitFor()","p.locator('#custom-host').waitFor({state:'attached'})");
f=f.replace('const production=await browser.newPage',`for(const width of [320,359,360,376]){
    const c=await browser.newContext({viewport:{width,height:700},isMobile:true,hasTouch:true});pages.push(c);const p=await c.newPage();
    await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness-v4.html?variant=responsive');
    await p.locator('[data-harness-version="date-picker-v3"]').waitFor();await p.evaluate(()=>document.fonts.ready);
    await p.locator('[aria-haspopup="dialog"]').tap();await p.waitForTimeout(700);
    const actual=await p.evaluate(()=>{
      const cal=document.querySelector('[data-md3-calendar]');const panel=document.querySelector('[data-picker-mode]');
      const days=[...document.querySelectorAll('[data-date]')].filter(e=>e.getAttribute('data-date')>='2024-02-04'&&e.getAttribute('data-date')<='2024-02-10').map(e=>{
        const r=e.getBoundingClientRect(),found=[];
        for(let x=r.x-4;x<r.right+4;x+=.5){const hit=document.elementFromPoint(x,r.y+r.height/2);if(e===hit||e.contains(hit)){found.push(x);}}
        return {date:e.getAttribute('data-date'),rect:r.toJSON(),hitWidth:Math.max(...found)-Math.min(...found)+.5,hitMinX:Math.min(...found),hitMaxX:Math.max(...found)};
      });return {width:innerWidth,clientWidth:document.documentElement.clientWidth,mode:panel?.getAttribute('data-picker-mode'),cal:cal?.getBoundingClientRect().toJSON(),days};
    });
    if(width===320){await p.screenshot({path:path.join(dir,'compact-320-targets.png')});}
    rows.push({scenario:'narrow calendar targets '+width,actual});
    if(actual.days.length){await p.locator('[data-date="2024-02-29"]').tap();await p.getByRole('button',{name:'OK',exact:true}).tap();await p.locator('[data-picker-mode]').waitFor({state:'detached'});rows.push({scenario:'narrow selected '+width,value:await p.locator('input[name="departure"]').inputValue()});}
  }
  const production=await browser.newPage`);
f=f.replace("console.log(JSON.stringify(rows.map(r=>({...r,events:r.events?.filter(e=>['open','close','accept','change'].includes(e.type))})),null,2));","console.log(JSON.stringify(rows.map(r=>({scenario:r.scenario,actual:r.actual,value:r.value,status:r.status,errors:r.errors,fatal:r.fatal})),null,2));");
await writeFile(new URL('followup-v2.mjs',root),f,{flag:'wx'});
console.log(new Date().toISOString());
