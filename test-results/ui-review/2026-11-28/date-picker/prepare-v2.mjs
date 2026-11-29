import { readFile, writeFile } from 'node:fs/promises';
const here=new URL('./',import.meta.url);
let harness=await readFile(new URL('harness-v1.tsx',here),'utf8');
harness=harness.replace('const formRef=useRef<HTMLFormElement>(null);',`const formRef=useRef<HTMLFormElement>(null);
  const hostRef=useRef<HTMLDivElement>(null);
  const [host,setHost]=useState(p.get('host')==='early');
  const stableContainer=useRef(()=>hostRef.current).current;`);
harness=harness.replace('    name="departure"','    name="departure"\n    {...(p.has("host")?{container:stableContainer}:{})}');
harness=harness.replace('<button onClick={()=>{setValue(\'2024-03-10\');log(\'external\',{value:\'2024-03-10\'});}}>External value</button>',`<button onClick={()=>{setValue('2024-03-10');log('external',{value:'2024-03-10'});}}>External value</button>
        <button onClick={()=>setTimeout(()=>{setValue('2024-03-10');log('external-timed',{value:'2024-03-10'});},2000)}>Schedule external value</button>
        <button onClick={()=>setHost(true)}>Mount portal host</button>`);
harness=harness.replace('data-harness-version="date-picker-v1"','data-harness-version="date-picker-v2"');
harness=harness.replace('      <output id="controlled-state">',`      {host&&<ThemeProvider colorScheme="dark"><div id="custom-host" ref={hostRef}/></ThemeProvider>}
      <output id="controlled-state">`);
await writeFile(new URL('harness-v2.tsx',here),harness,{flag:'wx'});
await writeFile(new URL('harness-v2.html',here),(await readFile(new URL('harness.html',here),'utf8')).replace('harness-v1.tsx','harness-v2.tsx'),{flag:'wx'});
let audit=await readFile(new URL('audit-v1.mjs',here),'utf8');
const tail=audit.slice(audit.indexOf("  await fresh('opencontrol=true');"));
audit=audit.slice(0,audit.indexOf('try {'))+`try {
  await fresh('controlled=echo&variant=docked&close=false');
  await page.getByRole('button',{name:'Schedule external value',exact:true}).click();
  await open();await select('2024-02-29');
  await page.waitForFunction(()=>document.querySelector('#controlled-state')?.textContent==='2024-03-10');
  let s=await snapshot('external controlled value while open');
  check('external-update-stays-open',s.expanded==='true'&&s.field==='03/10/2024',s);
  await page.keyboard.press('Escape');await page.waitForTimeout(350);s=await snapshot('external controlled baseline cancel');
  check('external-baseline',s.field==='03/10/2024'&&s.state==='2024-03-10',events(s));
`+tail;
audit=audit.replaceAll('harness.html','harness-v2.html').replaceAll('date-picker-v1','date-picker-v2').replaceAll('audit-v1.json','audit-v2.json').replaceAll('cross-browser-v1.json','cross-browser-v2.json');
await writeFile(new URL('audit-v2.mjs',here),audit,{flag:'wx'});
console.log(new Date().toISOString());
