import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs, TabList, Tab, TabPanel } from '@flaut-travel/react-md3e/tabs';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const q = new URLSearchParams(location.search);
const events: unknown[] = [];
Object.assign(window, { qaEvents: events });

function App() {
  const [direction, setDirection] = useState(q.get('initial') || 'ltr');
  const [hidden, setHidden] = useState(q.get('mode') === 'hidden');
  const custom = q.get('custom') || 'none';
  return <ThemeProvider><main data-harness-version="tab-list-controls-v2" dir={direction} style={{ padding: 20, fontFamily: 'Roboto,sans-serif' }}>
    <h1>TabList discriminating controls</h1>
    <p id="status">mode={q.get('mode') || 'ids'}; custom IDs={custom}; HTML direction={direction}; hidden={String(hidden)}</p>
    <input id="before" aria-label="Before list" />
    <Tabs defaultValue={0} dir={q.get('mode') === 'explicitlive' ? direction : undefined} style={{ maxWidth: 600 }} onChange={(event,next)=>events.push({event:event.type,next})}>
      <TabList id="qa-list" aria-label="Control destinations" hidden={hidden} selectionFollowsFocus>
        {[0,1,2].map((i)=><Tab key={i} value={i} id={(custom==='tab'||custom==='both')?`custom-tab-${i}`:undefined} data-value={i}>{['Flights','Hotels','Cars'][i]}</Tab>)}
      </TabList>
      {[0,1,2].map((i)=><TabPanel key={i} value={i} id={(custom==='panel'||custom==='both')?`custom-panel-${i}`:undefined} data-value={i}><p>Destination {i+1} content</p><input aria-label={`Panel ${i} input`} /></TabPanel>)}
    </Tabs>
    <input id="after" aria-label="After list" />
    <p>Equivalent bare HTML hidden div:</p>
    <div id="bare-hidden" hidden={hidden}><button type="button" id="bare-hidden-button">Bare native control</button></div>
    <button id="toggle-hidden" type="button" onClick={()=>setHidden(!hidden)}>Toggle hidden</button>
    <button id="toggle-dir" type="button" onClick={()=>setDirection(direction==='ltr'?'rtl':'ltr')}>Toggle HTML dir</button>
  </main></ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
