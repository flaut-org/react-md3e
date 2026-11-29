import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {SegmentedButton,ButtonSegment,ThemeProvider,Dialog,DialogTitle,DialogContent,Popover} from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const q=new URLSearchParams(location.search), kind=q.get('case')||'main';
window.__audit=[];
const log=(kind,extra={})=>window.__audit.push({time:performance.now(),kind,...extra});
const change=id=>(event,value)=>log('change',{id,value,type:event.type,trusted:event.isTrusted,defaultPrevented:event.defaultPrevented});
const items=['day','week','month'];
const segments=(disabledFirst=false)=>items.map((v,i)=><ButtonSegment key={v} data-value={v} value={v} disabled={disabledFirst&&i===0}>{v[0].toUpperCase()+v.slice(1)}</ButtonSegment>);
function Group({id,...p}){return <SegmentedButton id={id} aria-label={id} onChange={change(id)} {...p}>{('children' in p?p.children:segments())}</SegmentedButton>}
function Forms(){
  useEffect(()=>{
    for(const f of document.querySelectorAll('form')){
      f.addEventListener('reset',e=>{
        log('nativeReset',{id:f.id,trusted:e.isTrusted,defaultPrevented:e.defaultPrevented});
        if(q.get('cancel')==='native'){e.preventDefault();}
        setTimeout(()=>log('resetFinal',{id:f.id,defaultPrevented:e.defaultPrevented,data:[...new FormData(f)]}),0);
      });
    }
  },[]);
  return <>
    <form id="form-main" onSubmit={e=>{e.preventDefault();log('submit');}} onReset={e=>{log('reactReset',{trusted:e.nativeEvent.isTrusted,defaultPrevented:e.defaultPrevented});if(q.get('cancel')==='react'){e.preventDefault();}}}>
      <h2>Native form comparison</h2>
      <Group id="form-single" name="view" defaultValue="day"/>
      <div><label><input type="radio" name="native" value="day" defaultChecked/>Native day</label><label><input type="radio" name="native" value="week"/>Native week</label></div>
      <Group id="form-multi" name="filters" selectionMode="multiple" defaultValue={['day','month']}>
        <ButtonSegment value="day">Day</ButtonSegment><ButtonSegment value="week">Week</ButtonSegment><ButtonSegment value="month" disabled>Month disabled</ButtonSegment>
      </Group>
      <Group id="form-controlled" name="frozen" value="week"/>
      <button type="submit">Submit form</button><button id="reset" type="reset">Reset form</button>
    </form>
    <Group id="external" name="external" form="form-main" defaultValue="day"/>
    <fieldset disabled id="disabled-fieldset"><legend>Disabled fieldset <Group id="legend" name="legend" form="form-main" defaultValue="day"/></legend>
      <Group id="fieldset" name="fieldset" form="form-main" defaultValue="day"/>
      <label><input id="bare-fieldset" type="radio" defaultChecked name="bare-fieldset" value="day" form="form-main"/>Bare fieldset</label>
    </fieldset>
    <Group id="root-disabled" name="disabled" form="form-main" defaultValue="day" disabled/>
  </>;
}
function Main(){
  const [controlled,setControlled]=useState('day');
  const [order,setOrder]=useState(items);
  const [empty,setEmpty]=useState(false);
  return <>
    <section><h2>Selection state</h2><Group id="single" defaultValue="week"/>
      <Group id="multiple" selectionMode="multiple" defaultValue={['day']}/>
      <Group id="allow-empty" allowEmpty defaultValue="day"/>
      <Group id="no-default"/>
      <Group id="frozen" value="day"/>
      <Group id="controlled" value={controlled} onChange={(e,v)=>{change('controlled')(e,v);setControlled(v);}}/>
      <Group id="veto" defaultValue="day" onChange={(e,v)=>{change('veto')(e,v);return false;}}/>
      <Group id="prevent" defaultValue="day" onChange={(e,v)=>{change('prevent')(e,v);e.preventDefault();}}/>
      <Group id="read-only" defaultValue="day" readOnly/>
      <Group id="disabled" defaultValue="day" disabled/>
      <Group id="all-disabled">{items.map(v=><ButtonSegment key={v} value={v} disabled>{v}</ButtonSegment>)}</Group>
    </section>
    <section><h2>Composition and native attributes</h2>
      <Group id="ref-props" title="Native title" data-probe="forwarded" ref={node=>{if(node){window.__rootRef=node.tagName;}}} defaultValue="day"/>
      <Group id="icon-only" defaultValue="day">{items.map(v=><ButtonSegment key={v} value={v} icon="◆" aria-label={v}/>)}</Group>
      <Group id="custom" defaultValue="day" selectedIcon={<span>◆</span>}/>
      <Group id="hidden" hidden defaultValue="day"/><div id="bare-hidden" hidden><button>Bare hidden</button></div>
      <Group id="dynamic" defaultValue="week">{!empty&&order.map(v=><ButtonSegment key={v} value={v}>{v}</ButtonSegment>)}</Group>
      <button id="reorder" onClick={()=>setOrder(v=>[...v].reverse())}>Reorder</button><button id="remove" onClick={()=>setOrder(v=>v.filter(s=>s!=='week'))}>Remove selected</button><button id="clear" onClick={()=>setEmpty(v=>!v)}>Empty / restore</button>
    </section>
  </>;
}
function Stress(){return <>
  <div id="constrained" style={{width:280,maxWidth:'100%',overflow:'auto',border:'1px dashed gray'}}><Group id="full" fullWidth defaultValue="week"/></div>
  <Group id="five" defaultValue="3">{['1','2','3','4','5'].map(v=><ButtonSegment key={v} value={v}>{v}</ButtonSegment>)}</Group>
  <Group id="two" defaultValue="a"><ButtonSegment value="a">Bus</ButtonSegment><ButtonSegment value="b">Train</ButtonSegment></Group>
  <div dir="rtl"><Group id="rtl" defaultValue="week">{segments()}</Group></div>
  <div id="enlarged" style={{'--md-sys-typescale-label-large-size':'28px','--md-sys-typescale-label-large-line-height':'40px'}}><Group id="large" defaultValue="week"/></div>
  <div style={{width:280,overflow:'auto',maxWidth:'100%'}}><Group id="long" fullWidth defaultValue="week"><ButtonSegment value="day">Abfahrtszeit am Vormittag</ButtonSegment><ButtonSegment value="week">Günstigste Verbindung</ButtonSegment><ButtonSegment value="month">Schnellste Verbindung</ButtonSegment></Group></div>
  <div style={{height:80,overflow:'auto',width:280,maxWidth:'100%'}}><div style={{height:60}}/><Group id="scroll" defaultValue="day"/><div style={{height:60}}/></div>
  <div style={{width:280,maxWidth:'100%',overflow:'hidden',padding:8}}><Group id="clip" fullWidth defaultValue="day"/></div>
  </>}
function Overlay(){const[open,setOpen]=useState(false);return <><button id="open-dialog" onClick={()=>setOpen(true)}>Open preferences</button><Dialog open={open} onClose={()=>setOpen(false)} role="dialog"><DialogTitle>View preferences</DialogTitle><DialogContent>{!q.has("withoutGroup")&&<Group id="dialog-group" defaultValue="week"/>}<Popover aria-label="Nested preferences" trigger={<button id="open-popover">More preferences</button>}>{!q.has("withoutGroup")&&<Group id="popover-group" defaultValue="day"/>}</Popover><button id="close-dialog" onClick={()=>setOpen(false)}>Close preferences</button></DialogContent></Dialog></>}
function App(){
 const scheme=q.get('motion')||'expressive';const theme={...themes[q.get('theme')||'material'],...motions[scheme],cssVariables:{...themes[q.get('theme')||'material'].cssVariables,...motions[scheme].cssVariables}};
 return <ThemeProvider theme={theme} colorScheme={q.get('dark')?'dark':'light'} style={{minHeight:'100vh',padding:16}} data-harness-version="segmented-button-v3"><main><h1>SegmentedButton independent QA</h1>
 {kind==='hidden'?<><h2>SegmentedButton hidden=true (expected no row)</h2><Group id="hidden-probe" hidden defaultValue="day"/><h2>Equivalent native div hidden=true (expected no row)</h2><div id="native-hidden-probe" hidden><button>Native hidden Day</button></div><input id="hidden-after" aria-label="After hidden"/></>:kind==='keyboard'?<><input id="before" aria-label="Before"/><Group id="keyboard" defaultValue="month" dir={q.get('rtl')?'rtl':undefined}>{segments(q.has('disabledFirst'))}</Group><input id="after" aria-label="After"/></>:kind==='forms'?<Forms/>:kind==='stress'?<Stress/>:kind==='overlay'?<Overlay/>:kind==='motion'?<><input id="before" aria-label="Before"/><Group id="motion" defaultValue="day"/><div id="sentinel">Stable following content</div></>:<Main/>}
 <div id="forced-auto" style={{color:'maroon',background:'white'}}>Native forced auto</div><div id="forced-none" style={{color:'maroon',background:'white',forcedColorAdjust:'none'}}>Native forced none</div></main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
const style=document.createElement('style');style.textContent='body{margin:0;font-family:Roboto,sans-serif}main{max-width:900px}h1{font-size:22px}section{margin-bottom:20px}section>[data-md3-segmented-button],main>[data-md3-segmented-button]{margin:4px 8px 4px 0}fieldset{margin:12px 0}button,input{font:inherit}';document.head.append(style);
