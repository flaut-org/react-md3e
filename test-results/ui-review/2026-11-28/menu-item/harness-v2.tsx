import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Button, Menu, MenuItem, MenuSubmenu, Dialog, DialogTitle, DialogContent, ThemeProvider} from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motion from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params=new URLSearchParams(location.search);
const scenario=params.get('scenario') || 'basic';
const rtl=params.has('rtl');
const scheme=params.get('scheme') || 'light';
const theme={...themes.material,...motion[params.get('motion') || 'expressive'],cssVariables:{...themes.material.cssVariables,...motion[params.get('motion') || 'expressive'].cssVariables}};
const log=(type,detail={})=>{window.qaEvents.push({type,...detail,at:performance.now()});};
window.qaEvents=[];
document.addEventListener('focusin',e=>log('focus',{id:e.target.id,text:e.target.textContent?.slice(0,80)}));
document.addEventListener('click',e=>log('native-click',{id:e.target.closest('[data-testid]')?.getAttribute('data-testid'),prevented:e.defaultPrevented}),false);
function App(){
 const [dialog,setDialog]=useState(false);
 const action=(id,cancel)=>e=>{log('action',{id,key:e.nativeEvent.key,detail:e.detail,prevented:e.defaultPrevented}); if(cancel==='false')return false;if(cancel==='prevent')e.preventDefault();};
 const ref=e=>{if(e)window.qaRef={tag:e.tagName,testid:e.dataset.testid};};
 const basic=<>
  <MenuItem ref={ref} data-testid="action" leading={<svg aria-label="Decorative star" width="20" height="20" viewBox="0 0 20 20"><path d="M10 1 13 7 19 7 14 12 16 19 10 15 4 19 6 12 1 7 7 7Z" fill="currentColor"/></svg>} trailing="Ctrl+N" supportingText="Create a fresh document" onClick={action('action')}><span className="label-marker">New document</span></MenuItem>
  <MenuItem data-testid="disabled" disabled onClick={action('disabled')}>Unavailable command</MenuItem>
  <MenuItem data-testid="persistent" closeOnClick={false} onClick={action('persistent')}>Inspect without closing</MenuItem>
  <MenuItem data-testid="veto" onClick={action('veto','false')}>Vetoed action</MenuItem>
  <MenuItem data-testid="prevent" onClick={action('prevent','prevent')}>Prevented action</MenuItem>
  <MenuItem data-testid="link" href="#destination" target="_self" rel="noreferrer" download={false} onClick={action('link')}>Navigate destination</MenuItem>
  <MenuItem data-testid="disabled-link" href="#forbidden" disabled onClick={action('disabled-link')}>Disabled destination</MenuItem>
  <MenuItem data-testid="cancel-link" href="#forbidden" onClick={action('cancel-link','false')}>Canceled destination</MenuItem>
  <MenuItem data-testid="selected" selected leading="★" closeOnClick={false} onClick={action('selected')}>Current destination</MenuItem>
  <MenuItem data-testid="custom" textValue="Zebra" onClick={action('custom')}><b>Zebra</b> custom markup</MenuItem>
 </>;
 const visual=<>
  <MenuItem data-testid="action" leading="☆" trailing="Ctrl+N" supportingText="Create a fresh document" onClick={action('action')}><span className="label-marker">New document</span></MenuItem>
  <MenuItem data-testid="selected" selected leading="★" trailing="Ctrl+2" onClick={action('selected')}>Current destination</MenuItem>
  <MenuItem data-testid="disabled" disabled leading="↺">Unavailable command</MenuItem>
  <MenuItem data-testid="plain" onClick={action('plain')}>Plain command</MenuItem>
 </>;
 const layout=<>
  <MenuItem data-testid="long" leading={params.has('noLeading')?undefined:'☆'} trailing={params.has('noShortcut')?undefined:params.has('shortShortcut')?'Ctrl+N':'Ctrl+Shift+Alt+N'} supportingText="Supporting text must remain understandable when this command becomes narrow." onClick={action('long')}><span className="long-primary">A long command with several ordinary words that should wrap clearly</span></MenuItem>
  <MenuItem data-testid="unbroken" leading="☆" trailing="Ctrl+K" supportingText={'Description'.repeat(8)} onClick={action('unbroken')}>{'UnbrokenToken'.repeat(8)}</MenuItem>
  {Array.from({length:16},(_,index)=><MenuItem key={index} data-testid={`row-${index}`} onClick={action(`row-${index}`)}>Command {index+1}</MenuItem>)}
 </>;
 const hidden=<><MenuItem data-testid="hidden" hidden onClick={action('hidden')}>Hidden command</MenuItem><MenuItem data-testid="action" onClick={action('action')}>Visible command</MenuItem><div data-testid="bare-hidden" hidden>Bare hidden</div></>;
 const motionItems=<><MenuItem data-testid="action" leading="☆" trailing="Ctrl+N" supportingText="Create a fresh document"><span className="label-marker">New document</span></MenuItem><MenuItem data-testid="selected" selected leading="★">Current destination</MenuItem><MenuItem data-testid="plain">Plain command</MenuItem></>;
 const makeMenu=(nested=false)=><Menu trigger={<Button id={nested?'nested-opener':'opener'}>Open commands</Button>} modal={false} data-testid={nested?'nested-popup':'popup'} dir={rtl?'rtl':'ltr'} variant={params.get('variant') || 'standard'} density={Number(params.get('density')||0)} style={params.has('width')?{width:Number(params.get('width'))}:undefined} onOpenChange={(open,e)=>log('open',{open,event:e.type})} onClose={(e,reason)=>log('close',{reason,event:e.type})}>
 {scenario==='layout'?layout:scenario==='visual'?visual:scenario==='hidden'?hidden:scenario==='motion'?motionItems:basic}
 {scenario==='nested'&&<MenuSubmenu label="More actions"><MenuItem data-testid="nested-action" onClick={action('nested-action')}>Nested command</MenuItem></MenuSubmenu>}
 </Menu>;
 return <ThemeProvider theme={theme} colorScheme={scheme} dir={rtl?'rtl':'ltr'} data-harness-version="2" style={{minHeight:'100vh',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',fontFamily:'Roboto, sans-serif',padding:24,boxSizing:'border-box',...(params.has('largeText')?{'--md-sys-typescale-label-large-size':'28px','--md-sys-typescale-label-large-line-height':'40px','--md-sys-typescale-body-small-size':'24px','--md-sys-typescale-body-small-line-height':'32px'}:{})}}>
 <main><h1>MenuItem QA</h1><input id="before" aria-label="Before menu"/><div id="constraint" style={params.has('clipped')?{width:140,height:60,overflow:'hidden',transform:'translateZ(0)',border:'1px solid'}:{margin:'16px 0'}}>{makeMenu()}</div><input id="after" aria-label="After menu"/><p id="destination">Destination sentinel</p><button id="native-button">Native button</button><a id="native-link" href="#native">Native link</a><div id="forced-auto" style={{color:'#00aa00',backgroundColor:'#990000'}}>Native auto colors</div><div id="forced-none" style={{color:'#00aa00',backgroundColor:'#990000',forcedColorAdjust:'none'}}>Native none colors</div>
 {scenario==='nested'&&<><Button id="dialog-opener" onClick={()=>setDialog(true)}>Open dialog</Button><Dialog open={dialog} onClose={()=>setDialog(false)} data-testid="dialog"><DialogTitle>Commands in dialog</DialogTitle><DialogContent>{makeMenu(true)}<Button onClick={()=>setDialog(false)}>Close dialog</Button></DialogContent></Dialog></>}
 </main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
