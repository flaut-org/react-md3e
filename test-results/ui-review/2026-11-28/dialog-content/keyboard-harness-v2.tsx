import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
const params=new URLSearchParams(location.search);
const control=params.get('control')||'component';
const focusable=control.includes('focusable');
const native=control.includes('native');
const Body=native?'div':DialogContent;
function App(){const [open,setOpen]=useState(false);return <ThemeProvider><main data-harness-version="keyboard-v2" style={{padding:24,fontFamily:'Roboto'}}><h1>Default body keyboard access</h1><button tabIndex={0} data-testid="open" onClick={()=>setOpen(true)}>Open scroll dialog</button><Dialog open={open} onClose={()=>setOpen(false)} fullScreen={params.has('fullscreen')} data-testid="popup"><DialogTitle>Read all details</DialogTitle><Body data-testid="content" tabIndex={focusable?0:undefined} style={native?{minHeight:0,overflowY:'auto',padding:'0 24px 24px'}:undefined}>{Array.from({length:32},(_,i)=><p key={i}>Detail {i+1}: ordinary dialog information should be reachable using a keyboard as well as a mouse.</p>)}<p data-testid="last">END OF IMPORTANT DETAILS</p></Body><DialogActions><button tabIndex={0} data-testid="cancel" onClick={()=>setOpen(false)}>Cancel</button><button tabIndex={0} data-testid="save" onClick={()=>setOpen(false)}>Save</button></DialogActions></Dialog></main></ThemeProvider>}
createRoot(document.getElementById('root')!).render(<App/>);
