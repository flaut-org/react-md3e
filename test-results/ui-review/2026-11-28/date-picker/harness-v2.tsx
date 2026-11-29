import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { DatePicker, ThemeProvider, Dialog, DialogTitle, DialogContent, Button } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';

const p = new URLSearchParams(location.search);
const flag = (name:string) => p.get(name)==='true';
const events:any[] = [];
(window as any).__events=events;
const log=(type:string,data:any={})=>events.push({type,...data,time:performance.now()});
document.addEventListener('focusin',e=>log('focus',{target:(e.target as HTMLElement).outerHTML.slice(0,250)}));
document.addEventListener('reset',e=>{log('reset-capture',{trusted:e.isTrusted,prevented:e.defaultPrevented});if(p.get('cancel')==='capture'){e.preventDefault();}},true);
document.addEventListener('reset',e=>{if(p.get('cancel')==='native'){e.preventDefault();}log('reset-bubble',{trusted:e.isTrusted,prevented:e.defaultPrevented});queueMicrotask(()=>log('reset-final',{prevented:e.defaultPrevented}));});

function App(){
  const initial = flag('empty') ? null : '2024-02-28';
  const [value,setValue]=useState(initial);
  const [open,setOpen]=useState(false);
  const [outer,setOuter]=useState(flag('nested'));
  const formRef=useRef<HTMLFormElement>(null);
  const hostRef=useRef<HTMLDivElement>(null);
  const [host,setHost]=useState(p.get('host')==='early');
  const stableContainer=useRef(()=>hostRef.current).current;
  const themeName=p.get('theme')??'material';
  const motionName=p.get('motion')??'expressive';
  const base=(themes as any)[themeName]??themes.material;
  const motion=(motions as any)[motionName]??motions.expressive;
  const theme={...base,...motion,cssVariables:{...base.cssVariables,...motion.cssVariables}};
  const controlled=p.get('controlled');
  const picker=<DatePicker
    label={p.get('label')??'Departure date'}
    name="departure"
    {...(p.has("host")?{container:stableContainer}:{})}
    valueFormat="iso"
    {...(controlled?{value}:{defaultValue:initial})}
    {...(flag('opencontrol')?{open,onOpen:()=>{log('open');setOpen(true);},onClose:(reason:any)=>{log('close',{reason});setOpen(false);}}:{onOpen:()=>log('open'),onClose:(reason:any)=>log('close',{reason})})}
    variant={(p.get('variant')??'modal') as any}
    {...(p.has('close')?{closeOnSelect:flag('close')}: {})}
    defaultMode={(p.get('mode')??'calendar') as any}
    today="2024-02-29" referenceDate="2024-02-29"
    locale={p.get('locale')??'en-US'}
    {...(p.has('min')?{minDate:p.get('min')!}:{})}
    {...(p.has('max')?{maxDate:p.get('max')!}:{})}
    {...(flag('reduce')?{reduceAnimations:true}:{})}
    disabled={flag('disabled')} readOnly={flag('readonly')} required={flag('required')}
    clearable
    onChange={(next,context)=>{log('change',{value:next,context});if(controlled==='echo'){setValue(next);}}}
    onAccept={(next,context)=>log('accept',{value:next,context})}
    onError={(error,next)=>log('error',{error,value:next})}
    slotProps={{textField:{variant:(p.get('field')??'outlined') as any,helperText:'MM/DD/YYYY'}}}
    style={{width:flag('long')?'100%':260}}
  />;
  const form=<form id="date-form" ref={formRef} onReset={e=>{log('reset-react',{trusted:e.nativeEvent.isTrusted,prevented:e.defaultPrevented});if(p.get('cancel')==='react'){e.preventDefault();}}} onSubmit={e=>{e.preventDefault();log('submit',{data:Object.fromEntries(new FormData(e.currentTarget))});}}>
    <fieldset disabled={flag('fieldset')} style={{border:0,padding:0,margin:0}}>
      <legend>Travel dates</legend>
      <div data-testid="anchor-parent" style={flag('constrained')?{height:100,width:280,overflow:'hidden',transform:'translateZ(0)'}:{}}>{picker}</div>
      <label>Bare date <input id="bare-date" name="bare" defaultValue="02/28/2024" /></label>
      <input type="hidden" id="bare-hidden" name="bare-hidden" defaultValue="2024-02-28" />
    </fieldset>
    <div style={{display:'flex',gap:16,marginTop:12}}><button type="reset">Native reset</button><button type="submit">Submit date</button></div>
  </form>;
  return <ThemeProvider theme={theme} colorScheme={(p.get('scheme')??'light') as any} dir={p.get('dir')??'ltr'} data-harness-version="date-picker-v2" style={{minHeight:'100vh',padding:24,boxSizing:'border-box'}}>
    <main style={{fontFamily:'Roboto,sans-serif',fontSize:flag('long')?'24px':'16px',maxWidth:'100%'}}>
      <h1 style={{fontSize:20}}>DatePicker independent diagnostic</h1>
      <input aria-label="Before sentinel" id="before" style={{width:100}}/>
      {flag('nested')?<><Button onClick={()=>setOuter(true)}>Open booking</Button><Dialog open={outer} onClose={()=>setOuter(false)} role="dialog"><DialogTitle>Booking</DialogTitle><DialogContent>{form}<button onClick={()=>setOuter(false)}>Close booking</button></DialogContent></Dialog></>:form}
      <input aria-label="After sentinel" id="after" style={{width:100}}/>
      <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:16}}>
        <button onClick={()=>{setValue('2024-03-10');log('external',{value:'2024-03-10'});}}>External value</button>
        <button onClick={()=>setTimeout(()=>{setValue('2024-03-10');log('external-timed',{value:'2024-03-10'});},2000)}>Schedule external value</button>
        <button onClick={()=>setHost(true)}>Mount portal host</button>
        <button onClick={()=>{setOpen(v=>!v);log('external-open');}}>External open</button>
        <button onClick={()=>{events.length=0;}}>Clear event log</button>
        <button onClick={()=>log('snapshot',{data:Object.fromEntries(new FormData(formRef.current!))})}>Snapshot form</button>
      </div>
      {host&&<ThemeProvider colorScheme="dark"><div id="custom-host" ref={hostRef}/></ThemeProvider>}
      <output id="controlled-state">{value}</output><output id="open-state">{String(open)}</output>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
