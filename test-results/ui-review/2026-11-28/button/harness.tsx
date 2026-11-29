import React, {useState, useRef, forwardRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Button, ThemeProvider, Dialog, DialogTitle, DialogContent, DialogActions} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import '@fontsource/roboto/700.css';
const icon=<svg viewBox="0 0 24 24" aria-label="decorative star"><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>;
const CustomDiv=forwardRef<HTMLDivElement,React.ComponentProps<'div'>>((props,ref)=><div {...props} ref={ref}/>);
const CustomLink=forwardRef<HTMLAnchorElement,React.ComponentProps<'a'>>((props,ref)=><a {...props} ref={ref}/>);
function Demo(){
 const [loading,setLoading]=useState(false),[open,setOpen]=useState(false),[mounted,setMounted]=useState(true),[selected,setSelected]=useState(false);
 const [mode,setMode]=useState<'light'|'dark'>('light');
 const log=(name:string)=>(e:any)=>{window.qaEvents.push({name,type:e.type,time:performance.now()}); if(name.includes('link')) e.preventDefault();};
 Object.assign(window,{qaEvents:window.qaEvents??[],setLoading,setMode,setMounted,setSelected});
 return <ThemeProvider colorScheme={mode} style={{fontFamily:'Roboto',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',minHeight:'100vh',padding:24,boxSizing:'border-box'}}>
 <h1>Button independent QA</h1><section id="matrix"><h2>Variants and sizes</h2>{(['filled','tonal','outlined','text','elevated'] as const).map(variant=><div key={variant} style={{display:'flex',gap:16,alignItems:'center',marginBottom:24,flexWrap:'wrap'}}>{(['extraSmall','small','medium','large','extraLarge'] as const).map(size=><Button key={size} data-testid={`${variant}-${size}`} variant={variant} size={size} startIcon={icon}>{size}</Button>)}</div>)}</section>
 <section id="controls"><h2>Behavior</h2><form onSubmit={e=>{e.preventDefault();window.qaEvents.push({name:'submit'});}}><Button data-testid="default" onClick={log('default')}>Default type</Button><Button data-testid="submit" type="submit" onClick={log('submit-click')}>Submit</Button></form>
 <div style={{display:'flex',gap:20,marginTop:24,alignItems:'center',flexWrap:'wrap'}}><Button data-testid="frozen" selected={false} onClick={log('frozen')}>Frozen selection</Button><Button data-testid="toggle" selected={selected} onClick={()=>setSelected(s=>!s)}>Selection</Button><Button data-testid="disabled" disabled onClick={log('disabled')}>Disabled</Button><Button data-testid="loading" loading={loading} startIcon={icon} endIcon={icon} onClick={log('loading')}>Find available flights</Button><span data-testid="neighbor">Neighbor position</span></div>
 <div style={{display:'flex',gap:20,marginTop:24,flexWrap:'wrap'}}><Button href="#destination" data-testid="link" onClick={log('link')}>Native link</Button><Button href="#destination" disabled data-testid="disabled-link" onClick={log('disabled-link')}>Disabled link</Button><Button component={CustomLink} href="#destination" data-testid="custom-link" onClick={log('custom-link')}>Custom link</Button><Button component="div" data-testid="div-button" onClick={log('div')}>Div button</Button><Button component={CustomDiv} data-testid="custom-div" onClick={log('custom-div')}>Custom div</Button><Button data-testid="no-ripple" disableRipple>No ripple</Button></div>
 <div style={{marginTop:32}}><Button data-testid="dialog-trigger" onClick={()=>setOpen(true)}>Open dialog</Button><Dialog open={open} onClose={()=>setOpen(false)}><DialogTitle>Button integration</DialogTitle><DialogContent>Check actions</DialogContent><DialogActions><Button data-testid="dialog-close" onClick={()=>setOpen(false)}>Close</Button></DialogActions></Dialog></div>
 </section><section id="stack" style={{display:'flex',flexDirection:'column',alignItems:'flex-start',gap:16,marginTop:32}}><Button data-testid="target-one" size="extraSmall" onClick={log('target-one')}>Upper xsmall target</Button><Button data-testid="target-two" size="extraSmall" onClick={log('target-two')}>Lower xsmall target</Button></section>
 <section id="boundary" style={{marginTop:32}}><h2>Constrained label</h2><div data-testid="boundary-parent" style={{width:280,border:'2px dashed red',margin:'24px 0'}}><Button data-testid="full-long" fullWidth>Search available flights</Button><div style={{paddingTop:12}}>280px containing block; fullWidth</div></div><div style={{width:180,border:'2px dashed red',margin:'24px 0'}}><Button data-testid="full-unbroken" fullWidth>Supercalifragilisticexpialidocious</Button></div></section>
 <section id="motion" style={{marginTop:36,display:'flex',gap:32,alignItems:'center'}}>{mounted&&<Button data-testid="motion-button" size="medium" selected={selected} onClick={log('motion')}>Motion button</Button>}<span data-testid="motion-neighbor">Stable neighbor</span></section>
 </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<Demo/>);
