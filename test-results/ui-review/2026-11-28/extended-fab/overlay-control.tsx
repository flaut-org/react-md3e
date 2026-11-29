import React, { useState } from 'react';
import {createRoot} from 'react-dom/client';
import { ExtendedFab, Dialog, DialogTitle, DialogContent, Popover, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const native=new URLSearchParams(location.search).has('native');
const icon=<svg viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></svg>;
function App(){const[open,setOpen]=useState(false);const[count,setCount]=useState(0);return <ThemeProvider theme={themes.material} colorScheme="light"><main data-harness-version="overlay-1" style={{fontFamily:'Roboto',padding:24,minHeight:'100vh'}}><h1>Overlay comparison</h1><button id="open" onClick={()=>setOpen(true)}>Open task</button><output id="count">{count}</output><Dialog open={open} onClose={()=>setOpen(false)}><DialogTitle>Document task</DialogTitle><DialogContent><Popover aria-label="Document options" trigger={native?<button id="trigger">More options</button>:<ExtendedFab id="trigger" startIcon={icon}>More options</ExtendedFab>}>{native?<button id="action" onClick={()=>setCount(v=>v+1)}>Create inside</button>:<ExtendedFab id="action" startIcon={icon} onClick={()=>setCount(v=>v+1)}>Create inside</ExtendedFab>}</Popover></DialogContent></Dialog></main></ThemeProvider>;}createRoot(document.getElementById('root')!).render(<App/>);
