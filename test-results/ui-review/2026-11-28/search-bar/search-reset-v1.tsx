import React from 'react';
import {createRoot} from 'react-dom/client';
import {Search,ThemeProvider} from '@flaut-travel/react-md3e';
(window as any).sharedResetLog=[];
createRoot(document.querySelector('#root')!).render(<ThemeProvider data-harness-version="search-shared-reset-v1"><main style={{padding:24}}><h1>Shared query reset control</h1><form id="shared-form" onReset={e=>{e.preventDefault();(window as any).sharedResetLog.push({kind:'cancel reset',prevented:e.defaultPrevented});}}><Search label="Bounded shared Search query" name="q" defaultValue="Initial" onChange={(e,value,reason)=>(window as any).sharedResetLog.push({kind:'change',event:e.type,value,reason})}><p>Bounded comparator only</p></Search><label>Bare input <input id="shared-native" name="native" defaultValue="Initial"/></label><button type="reset" id="shared-reset">Cancel reset</button></form></main></ThemeProvider>);
