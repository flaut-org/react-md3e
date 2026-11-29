import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { NavigationBar, NavigationItem } from '@flaut-travel/react-md3e/navigation-bar';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import schemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
const q=new URLSearchParams(location.search);
const scale=Number(q.get('scale')||1);
document.documentElement.style.fontSize=`${16*scale}px`;
document.body.style.cssText='margin:0;font-family:Roboto,system-ui,sans-serif';
const icon=<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
const selected=<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z" /></svg>;
window.__qa={events:[],refTag:null};
function App(){
  const [value,setValue]=useState(q.get('empty')==='1'?null:'home');
  const [filtered,setFiltered]=useState(false);
  const [open,setOpen]=useState(false);
  const brand=themes[q.get('brand')||'material']||themes.material;
  const scheme=schemes[q.get('motion')||'expressive']||schemes.expressive;
  const theme={...brand,...scheme,cssVariables:{...brand.cssVariables,...scheme.cssVariables}};
  const long=q.get('long')==='1';
  const labels=long?['International destinations','Previously saved itineraries','Account and preferences']:['Home','Saved','Account'];
  const values=['home','saved','account'];
  if(q.get('count')==='5'){labels.push('Updates','Help');values.push('updates','help');}
  const controlled=q.get('controlled')==='1'||q.get('mode')==='freeze';
  const nav=<NavigationBar id="audit-bar" aria-label="Audit destinations" className="qa-forwarded-class" title="Forwarded native title" style={{outlineOffset:2}} data-testid="audit-bar"
    ref={(node)=>{window.__qa.refTag=node?.tagName||null;}}
    hidden={q.get('hidden')==='1'}
    variant={q.get('variant')==='baseline'?'baseline':'flexible'}
    iconPosition={(q.get('icons')||'auto') as any}
    position={(q.get('position')||'static') as any}
    {...(controlled?{value}:{defaultValue:q.get('empty')==='1'?null:'home'})}
    onChange={(event,next)=>{
      window.__qa.events.push({type:'change',next,defaultPrevented:event.defaultPrevented,time:performance.now()});
      if(q.get('mode')==='cancel-return'){return false;}
      if(q.get('mode')==='cancel-event'){event.preventDefault();return;}
      if(controlled&&q.get('mode')!=='freeze'){setValue(next);}
    }}>
    {values.map((v,i)=>filtered&&i===1?null:<NavigationItem key={v} value={v} data-testid={`item-${v}`}
      disabled={q.get('disabled')==='1'&&i===1}
      {...(q.get('links')==='1'?{href:`#${v}`}:{})}
      icon={icon} selectedIcon={selected}
      onClick={(event)=>{
        window.__qa.events.push({type:'click',value:v,defaultPrevented:event.defaultPrevented,time:performance.now()});
        if(q.get('mode')==='cancel-click'){event.preventDefault();}
      }}>{labels[i]}</NavigationItem>)}
  </NavigationBar>;
  const content=<main data-harness-version="navigation-bar-v2" dir={q.get('dir')||'ltr'} style={{padding:16}}>
    <h1 style={{fontSize:20}}>NavigationBar independent QA</h1>
    <input id="before" aria-label="Before navigation" defaultValue="Before" />
    <section id="boundary" style={{width:q.has('parent')?Number(q.get('parent')):undefined,overflow:q.get('overflow')||'visible',height:q.get('position')==='sticky'?240:undefined,background:'var(--md-sys-color-surface)',marginBlock:12}}>
      {q.get('position')==='sticky'&&<div style={{height:400}}>Scrollable content above</div>}
      {nav}
      {q.get('position')==='sticky'&&<div style={{height:400}}>Scrollable content below</div>}
    </section>
    <input id="after" aria-label="After navigation" defaultValue="After" />
    <div id="neighbor" style={{paddingBlock:12}}>Adjacent content</div>
    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
      <button onClick={()=>setValue('saved')}>Set saved externally</button>
      <button onClick={()=>setValue(null)}>Clear externally</button>
      <button onClick={()=>setFiltered(!filtered)}>Filter saved</button>
      <Button data-testid="open-dialog" onClick={()=>setOpen(true)}>Open task dialog</Button>
    </div>
    <nav hidden aria-label="Bare hidden navigation" id="native-hidden"><button>Native hidden child</button></nav>
    <div id="native-keys"><input aria-label="Native before"/><button id="native-button">Native button</button><a href="#native" id="native-anchor">Native link</a><input aria-label="Native after"/></div>
    <div style={{marginBlock:12}}><span id="forced-auto" style={{color:'#ff0000',forcedColorAdjust:'auto'}}>Native auto color</span><span id="forced-none" style={{color:'#ff0000',forcedColorAdjust:'none'}}>Native none color</span></div>
    <output id="value">{String(value)}</output>
    <Dialog open={open} onClose={()=>setOpen(false)}>
      <DialogTitle>Destination task</DialogTitle><DialogContent><input aria-label="Dialog field"/><NavigationBar aria-label="Dialog destinations" iconPosition="top" defaultValue="a"><NavigationItem value="a" icon={icon}>First</NavigationItem><NavigationItem value="b" icon={icon}>Second</NavigationItem><NavigationItem value="c" icon={icon}>Third</NavigationItem></NavigationBar></DialogContent><DialogActions><Button onClick={()=>setOpen(false)}>Done</Button></DialogActions>
    </Dialog>
  </main>;
  return q.get('bare')==='1'?content:<ThemeProvider theme={theme as any} colorScheme={q.get('color')==='dark'?'dark':'light'} style={{minHeight:'100vh',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)'}}>{content}</ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
