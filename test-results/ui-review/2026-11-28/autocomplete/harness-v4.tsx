import React,{useState,useRef} from 'react';
import { createRoot } from 'react-dom/client';
import { Autocomplete,TextField,ThemeProvider,Dialog,DialogTitle,DialogContent } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const params=new URLSearchParams(location.search);
const mode=params.get('mode')||'single';
const words=[{id:'PAR',label:'Paris'},{id:'ROM',label:'Rome'},{id:'OFF',label:'Reserved city'},{id:'BER',label:'Berlin'},{id:'SAN1',label:'San José'},{id:'SAN2',label:'San José'},{id:'TOK',label:'東京'},{id:'CAI',label:'القاهرة'}];
const long=Array.from({length:35},(_,i)=>({id:`L${i}`,label:`${i+1}. ${i<8?'Very long destination name with international airport terminal '+(i+1):'Destination '+(i+1)}`}));
const log=(type:string,data:any={})=>{const w=window as any;w.__qa=w.__qa||[];w.__qa.push({type,at:performance.now(),...data});};
const serial=(v:any)=>Array.isArray(v)?v.map(x=>x?.id||x):v?.id||v;
const base={getOptionLabel:(o:any)=>o.label,getOptionKey:(o:any)=>o.id,getOptionValue:(o:any)=>o.id,isOptionEqualToValue:(a:any,b:any)=>a.id===b.id,getOptionDisabled:(o:any)=>o.id==='OFF'};
function CustomOption(props:any){return <section {...props} data-renderer="function-section"/>;}
function App(){
 const [value,setValue]=useState<any>(words[0]);const [query,setQuery]=useState('Paris');const [isOpen,setIsOpen]=useState(false);
 const [options,setOptions]=useState(words);const [loading,setLoading]=useState(false);const [dialog,setDialog]=useState(false);
 const [count,setCount]=useState(0);const outsideRef=useRef<HTMLInputElement>(null);
 const controlled=mode==='controlled';const remote=mode==='remote';const multi=mode==='multi';const nested=mode==='nested';const custom=mode==='custom';
 const changes=(event:Event,next:any,reason:string)=>{log('change',{value:serial(next),reason,eventType:event.type,native:event instanceof Event});if(controlled&&params.get('accept')!=='0'){setValue(next);}};
 const inputs=(event:Event,next:string,reason:string)=>{log('input',{value:next,reason,eventType:event.type,native:event instanceof Event});if((controlled||remote)&&params.get('accept')!=='0'){setQuery(next);}};
 const open=(event:Event)=>{log('open',{eventType:event.type});if(controlled&&params.get('accept')!=='0'){setIsOpen(true);}};
 const close=(event:Event,reason:string)=>{log('close',{reason,eventType:event.type});if(controlled&&params.get('accept')!=='0'){setIsOpen(false);}};
 const appearance:any={label:multi?'Departure destinations with exceptionally long localized label':'Destination',helperText:'Select a predefined city',variant:params.get('filled')==='1'?'filled':'outlined',error:params.get('error')==='1',fullWidth:true};
 const flags:any={disabled:params.get('disabled')==='1',readOnly:params.get('readonly')==='1',required:params.get('required')==='1',disableClearable:params.get('noclear')==='1',clearOnEscape:params.get('escape')==='1',selectOnFocus:params.get('selectfocus')==='1',autoHighlight:params.get('auto')==='1',disableListWrap:params.get('nowrap')==='1',filterSelectedOptions:params.get('filterselected')==='1',openOnFocus:params.get('focusopen')==='1'};
 const field=(extra:any={})=><Autocomplete {...base} {...appearance} {...flags} data-testid="ac-root" ref={(node)=>{if(node){node.dataset.refTarget=node.tagName;}}} inputRef={(node)=>{if(node){node.dataset.inputRefTarget=node.tagName;}}} options={multi||params.get('many')==='1'?long:options} multiple={multi} defaultValue={controlled?undefined:multi?long.slice(0,7):params.get('default')==='1'?words[0]:undefined} defaultInputValue={params.get('initialquery')||undefined} defaultOpen={params.get('defaultopen')==='1'} name="destination" form={params.get('extform')==='1'?'external':undefined} {...(params.get('container')==='1'?{container:()=>document.getElementById('custom-container')}: {})} {...(controlled?{value,inputValue:query,open:isOpen}:remote?{inputValue:query,filterOptions:(x:any)=>x,loading}: {})} onChange={changes} onInputChange={inputs} onOpen={open} onClose={close} dir={params.get('rtl')==='1'?'rtl':'ltr'} hidden={params.get('hidden')==='1'} {...(custom?{renderInput:(p:any)=><TextField {...p} label="Custom destination" InputProps={{...p.InputProps,startAdornment:<span aria-hidden="true">✈</span>}}/>,renderOption:(p:any,o:any)=>params.get('fn')==='1'?<CustomOption {...p} data-custom-option={o.id}><strong>{o.label}</strong><span> ({o.id})</span></CustomOption>:<div {...p} data-custom-option={o.id}><strong>{o.label}</strong><span> ({o.id})</span></div>}: {})} {...extra}/>;
 const formField=(testid:string,extra:any)=><Autocomplete {...base} options={words} label={testid} data-testid={testid} {...extra} onChange={(e,v,r)=>log(testid,{value:serial(v),reason:r,eventType:e.type})} onInputChange={(e,v,r)=>log(testid+'-input',{value:v,reason:r,eventType:e.type})}/>;
 const forms=<form id="qa-form" onSubmit={e=>{e.preventDefault();log('submit',{entries:[...new FormData(e.currentTarget)]});}} onReset={()=>log('native-reset')}>
  <div style={{display:'grid',gap:24,maxWidth:400}}>
  {formField('single-form',{name:'single',defaultValue:words[0],required:true})}
  {formField('multi-form',{name:'multi',multiple:true,defaultValue:[words[0],words[1]]})}
  {formField('required-form',{name:'required',required:true})}
  <label>Native single<select name="native-single" defaultValue="PAR"><option value="PAR">Paris</option><option value="ROM">Rome</option><option value="BER">Berlin</option></select></label>
  <label>Native multiple<select name="native-multi" multiple defaultValue={['PAR','ROM']}><option value="PAR">Paris</option><option value="ROM">Rome</option><option value="BER">Berlin</option></select></label>
  <label>Native text<input name="native-text" defaultValue="Paris" /></label>
  <button type="reset" data-testid="reset">Native reset</button><button type="submit">Submit form</button>
  </div>
 </form>;
 const fieldsets=<form id="qa-form"><fieldset disabled><legend>Disabled group first legend {formField('legend-ac',{name:'legend-ac',defaultValue:words[0]})}<label>Legend native<input defaultValue="Paris" name="legend-native"/></label></legend>{formField('fieldset-ac',{name:'fieldset-ac',defaultValue:words[0]})}<label>Disabled native input<input defaultValue="Paris" name="fieldset-native"/></label><label>Disabled native select<select name="fieldset-select" defaultValue="PAR"><option value="PAR">Paris</option><option value="ROM">Rome</option></select></label></fieldset></form>;
 const fontVars=params.get('large')==='1'?{'--md-sys-typescale-body-large-size':'24px','--md-sys-typescale-body-large-line-height':'36px','--md-sys-typescale-label-large-size':'21px','--md-sys-typescale-label-large-line-height':'30px','--md-sys-typescale-body-small-size':'18px','--md-sys-typescale-body-small-line-height':'24px'}:{};
 const width=Number(params.get('width')||360);const bottom=params.get('bottom')==='1';
 return <ThemeProvider colorScheme={params.get('dark')==='1'?'dark':'light'} style={{...fontVars,minHeight:'100vh',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',fontFamily:'Roboto, sans-serif'}} data-harness-version="autocomplete-v4">
 <main style={{padding:params.get('compact')==='1'?8:24}} dir={params.get('rtl')==='1'?'rtl':'ltr'}>
 <h1 style={{fontSize:20}}>Autocomplete QA: {mode}</h1><input aria-label="Before control" data-testid="before"/><div style={{height:20}}/>
 {mode==='forms'?forms:mode==='fieldset'?fieldsets:nested?<><button onClick={()=>setDialog(true)} data-testid="dialog-open">Open dialog</button><Dialog open={dialog} onClose={(_,reason)=>{log('dialog-close',{reason});setDialog(false);}} initialFocus={outsideRef}><DialogTitle>Choose destination</DialogTitle><DialogContent><input aria-label="Dialog sentinel" ref={outsideRef}/><ThemeProvider colorScheme="dark"><div style={{width:'min(360px,100%)',padding:12}}>{field()}</div></ThemeProvider><button onClick={()=>setDialog(false)}>Done</button></DialogContent></Dialog></>:<div data-testid="boundary" style={{width:`min(${width}px,100%)`,...(bottom?{position:'absolute',bottom:30}:{}),...(params.get('clip')==='1'?{height:80,overflow:'hidden',transform:'translateZ(0)'}:{})}}>{field()}</div>}
 <div data-testid="sentinel" style={{marginTop:20}}><input aria-label="After control" data-testid="after"/></div>
 {(controlled||remote)&&<div style={{display:'flex',flexWrap:'wrap',gap:8,position:'absolute',left:480,top:24,maxWidth:600}}><button onClick={()=>{setOptions(words.map(x=>({...x})));setCount(x=>x+1);}}>Recreate options</button><button onClick={()=>{setQuery('new authoritative query');setIsOpen(false);}}>Replace query and close</button><button onClick={()=>{setQuery('');setLoading(true);setOptions([]);}}>Load empty</button><button onClick={()=>{setLoading(false);setOptions([{id:'NEW',label:'New result'},{id:'TOK',label:'東京'}]);}}>Resolve results</button><button onClick={()=>{setIsOpen(x=>!x);}}>Toggle controlled open</button></div>}
 <output data-testid="controlled-state">{JSON.stringify({value:serial(value),query,open:isOpen,count})}</output>
 <form id="external" data-testid="external-form" onSubmit={e=>{e.preventDefault();log('external-submit',{entries:[...new FormData(e.currentTarget)]});}}><button type="submit">Submit external</button></form><label>Native external<input form="external" name="native-external" defaultValue="PAR" disabled={flags.disabled} readOnly={flags.readOnly}/></label><div hidden data-testid="native-hidden">Native hidden root</div>
 <div id="custom-container" data-testid="custom-container"/>
 </main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
