import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { NavigationRail, NavigationItem } from '@flaut-travel/react-md3e/navigation-rail';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { IconButton } from '@flaut-travel/react-md3e/icon-button';
import { Button } from '@flaut-travel/react-md3e/button';
import { Popover, PopoverClose } from '@flaut-travel/react-md3e/popover';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import '@fontsource/roboto/700.css';

const q = new URLSearchParams(location.search);
const mode = q.get('mode') || 'standard';
const scale = Number(q.get('scale') || 1);
const dir = q.get('dir') || 'ltr';
const color = q.get('color') || 'light';
const brand = q.get('brand') || 'material';
const scheme = q.get('scheme') || 'expressive';
const theme = {...themes[brand], ...motions[scheme], cssVariables: {...themes[brand].cssVariables,...motions[scheme].cssVariables}};
const textVars = scale === 1 ? {} : {'--md-sys-typescale-label-large-size':`${14*scale}px`,'--md-sys-typescale-label-large-line-height':`${20*scale}px`,'--md-sys-typescale-label-medium-size':`${12*scale}px`,'--md-sys-typescale-label-medium-line-height':`${16*scale}px`};
const log = (type,detail={}) => {window.qaEvents.push({time:performance.now(),type,...detail});};
window.qaEvents = [];
function Icon({filled=false}) {return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.5"/></svg>;}
const shortNames=['Home','Saved','Disabled','Account','Trips','Messages','Settings'];
const longNames=['Home','Saved journeys and reservations','Disabled','Account settings and preferences','Upcoming trips to distant destinations','Messages and notifications','إعدادات الحساب الشخصي'];
function App(){
 const [expanded,setExpanded]=useState(q.get('expanded')==='true'||mode==='long'||mode==='fullWidth');
 const [open,setOpen]=useState(q.get('open')==='true');
 const [cancel,setCancel]=useState(false);
 const [cancelClose,setCancelClose]=useState(false);
 const [hold,setHold]=useState(q.get('hold')==='true');
 const [value,setValue]=useState('Home');
 const ref=useRef(null);
 const controlled=q.get('controlled')==='true';
 const selection={...(controlled?{value}:{defaultValue:'Home'}),onChange:(event,next)=>{log('change',{next,prevented:event.defaultPrevented}); if(cancel){if(q.get('cancelMode')==='prevent'){event.preventDefault();return;} return false;} if(!hold){setValue(next);} return true;}};
 const footer=<div><input id="footer-input" aria-label="Rail footer note" defaultValue="initial"/><Popover aria-label="Rail help" trigger={<Button id="inner-trigger">Help</Button>}><p>Nested rail help</p><PopoverClose>Close help</PopoverClose></Popover></div>;
 const header=mode==='modal'?<Button id="modal-close" onClick={()=>setOpen(false)}>Close rail</Button>:<IconButton id="toggle" aria-label="Toggle rail" aria-expanded={expanded} aria-controls="audit-rail" onClick={()=>setExpanded(x=>!x)}><Icon/></IconButton>;
 const railProps={id:'audit-rail','aria-label':'Audit destinations','data-testid':'rail',ref,header,footer: q.get('footer')==='false'?undefined:footer,...selection,alignment:q.get('alignment')||'start',indicator: mode==='fullWidth'?'fullWidth':'content'};
 const children=(mode==='long'?longNames:shortNames.slice(0,q.get('seven')==='true'?7:4)).map((name,i)=><NavigationItem key={name} value={shortNames[i]} disabled={i===2} icon={<Icon/>} selectedIcon={<Icon filled/>} data-testid={`item-${i}`} badge={i===1?'3':undefined}>{name}</NavigationItem>);
 const rail=mode==='modal'?<NavigationRail {...railProps} variant="modal" open={open} trigger={<Button id="modal-trigger">Open rail</Button>} keepMounted={q.get('keep')!=='false'} onOpenChange={(next,e)=>{log('open',{next,event:e.type});setOpen(next);}} onClose={(e,reason)=>{log('close',{reason,event:e.type});if(cancelClose){return false;}}} onOpenChangeComplete={next=>log('complete',{next})}>{children}</NavigationRail>:<NavigationRail {...railProps} expanded={mode==='baseline'?false:expanded} appearance={mode==='baseline'?'baseline':'expressive'} hideWhenCollapsed={q.get('hide')==='true'} hidden={q.get('hidden')==='true'}>{children}</NavigationRail>;
 return <ThemeProvider theme={theme} colorScheme={color} dir={dir} data-harness-version="v3" style={{...textVars,minHeight:'100vh',color:'var(--md-sys-color-on-surface)',background:'var(--md-sys-color-surface)'}}>
 <style>{`*{box-sizing:border-box}body{margin:0;font:16px Roboto}button,input{font:inherit}.controls{display:flex;flex-wrap:wrap;gap:12px;padding:12px}#stage{display:flex;max-width:100%;height:${Number(q.get('height')||560)}px;${q.get('width')?`width:${q.get('width')}px;`:''}}#body{flex:1;min-width:0;padding:16px;background:var(--md-sys-color-surface-container-low)}#footer-input{width:100%;min-width:0}#constraint{overflow:hidden;transform:translateZ(0);width:250px;height:120px;border:1px dashed}#after{display:block;margin:12px}[data-testid="rail"]{${q.get('railWidth')?`--md-navigation-rail-expanded-width:${q.get('railWidth')}px;`:''}}`}</style>
 <h1 style={{fontSize:20,margin:12}}>NavigationRail audit</h1>
 <div className="controls"><input id="before" aria-label="Before rail"/><button id="external-toggle" onClick={()=>setExpanded(x=>!x)}>External expand</button><label><input id="cancel" type="checkbox" checked={cancel} onChange={e=>setCancel(e.target.checked)}/>Cancel selection</label><label><input id="cancel-close" type="checkbox" checked={cancelClose} onChange={e=>setCancelClose(e.target.checked)}/>Cancel close</label><label><input id="hold" type="checkbox" checked={hold} onChange={e=>setHold(e.target.checked)}/>Hold controlled</label><button id="clear" onClick={()=>setValue(null)}>Clear controlled</button><button id="ref" onClick={()=>{log('ref',{tag:ref.current?.tagName});}}>Check ref</button></div>
 {mode==='modal'?<div id="constraint">{rail}</div>:<div id="stage">{rail}<section id="body"><h2>Body content</h2><p>Changes width beside the rail.</p><button id="native">Native button control</button></section></div>}
 <input id="after" aria-label="After rail"/><nav id="bare-nav" hidden={q.get('hidden')==='true'} aria-label="Bare navigation"><button type="button">Native nav target</button></nav><output id="value">{String(value)}</output>
 </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
