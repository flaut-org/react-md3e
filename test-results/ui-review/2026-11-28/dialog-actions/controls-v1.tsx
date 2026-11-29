import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DialogActions, Dialog, DialogTitle, DialogContent, ThemeProvider } from '@flaut-travel/react-md3e';
window.controlEvents = [];
const log = (type, id) => window.controlEvents.push({ type, id, active: document.activeElement.id });
function App() {
  const [nested, setNested] = useState(false);
  const params = new URLSearchParams(location.search);
  const Bare = params.has('bare');
  const Wrapper = Bare ? 'div' : DialogActions;
  return <ThemeProvider data-control-version="v1"><main><h1>Equivalent native control</h1><input id="before" aria-label="Before" /><Wrapper id="comparison-actions" stacked={Bare ? undefined : true} onClick={(e) => log('bubble', e.target.id)}><button id="cancel" type="button" onClick={() => log('cancel', 'cancel')}>Cancel</button><button id="confirm" type="button" onClick={() => log('confirm', 'confirm')}>Confirm</button><button id="disabled" type="button" disabled onClick={() => log('disabled', 'disabled')}>Disabled</button></Wrapper><input id="after" aria-label="After" />
  <Dialog open aria-label="Parent controls"><DialogTitle>Parent native controls</DialogTitle><DialogContent><button id="earlier" type="button">Earlier body button</button></DialogContent><Wrapper id="parent-actions"><button id="opener" type="button" onClick={() => { log('opener-click', 'opener'); setNested(true); }}>Open nested</button></Wrapper><Dialog open={nested} onClose={() => setNested(false)} aria-label="Child controls"><DialogTitle>Nested control</DialogTitle><DialogActions><button id="close-child" type="button" onClick={() => setNested(false)}>Close child</button></DialogActions></Dialog></Dialog>
  </main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
