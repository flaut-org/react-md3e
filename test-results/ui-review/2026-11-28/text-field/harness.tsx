import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TextField, ThemeProvider, Dialog, DialogTitle, DialogContent, Button } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const query = new URLSearchParams(location.search);
const scheme = query.get('scheme') === 'dark' ? 'dark' : 'light';
const direction = query.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const width = Number(query.get('width') || 280);
const scale = Number(query.get('scale') || 1);
document.documentElement.style.fontSize = `${16 * scale}px`;
document.body.style.margin = '0';
document.body.style.fontFamily = 'Roboto, sans-serif';

window.auditEvents = [];
const log = (event) => window.auditEvents.push(event);
function App() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('Initial');
  const [submitted, setSubmitted] = useState('');
  const [error, setError] = useState(false);
  const end = <button type="button" aria-label="Show password" onClick={() => log('endAction')}>◉</button>;

  return <ThemeProvider colorScheme={scheme} dir={direction} style={{padding: 16, minHeight:'100vh', boxSizing:'border-box'}}>
    <main>
      <h1 style={{fontSize:'1.25rem'}}>TextField independent audit</h1>
      <form id="qa-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(JSON.stringify([...new FormData(event.currentTarget)])); }}>
        <div style={{display:'flex', flexWrap:'wrap', gap:24, alignItems:'flex-start'}}>
          <section id="outlined-section" style={{width,maxWidth:'100%'}}><TextField id="outlined" label="Outlined traveler name" name="traveler" helperText="Name shown on booking" fullWidth defaultValue="Alice" onChange={(e) => log(`outlined:${e.target.value}`)}/></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="filled" variant="filled" label="Filled traveler name" name="filled" helperText="Supporting text" fullWidth /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="controlled" label="Controlled" value={value} onChange={(e) => {setValue(e.target.value); log(`controlled:${e.target.value}`);}} /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="refused" label="Fixed controlled" value="Fixed" onChange={(e) => log(`refused:${e.target.value}`)} /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="disabled" label="Disabled" name="disabled" defaultValue="Unavailable" disabled /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="readonly" label="Read only" name="readonly" defaultValue="Retained" readOnly /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="required" label="Email" name="email" type="email" required helperText={error ? 'Invalid email address' : 'A working email'} error={error} /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="native" label="Native limits" name="limits" inputProps={{maxLength:3,'aria-label':'Low priority'}} slotProps={{htmlInput:{maxLength:5,'aria-label':'Final label'}}} /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="textarea" label="Multiline request" name="notes" multiline rows={3} helperText="Supports native resizing" defaultValue="Line 1\nLine 2" /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="adorned" label="Very long traveler password label with meaningful content" type="password" InputProps={{startAdornment:<svg width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>,endAdornment:end}} helperText="Leading icon and trailing control" /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="wide-start" label="Website address" InputProps={{startAdornment:<span>https://</span>}} helperText="Text prefix adornment" /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="wide-start-filled" variant="filled" label="Website address" InputProps={{startAdornment:<span>https://</span>}} helperText="Filled text prefix adornment" /></section>
          <section style={{width,maxWidth:'100%'}}><TextField id="long-helper" label="Long helper" helperText={'VeryLongUnbrokenSupportingText'.repeat(12)} /></section>
        </div>
        <div style={{display:'flex',gap:12,marginBlock:20}}>
          <button type="submit">Submit form</button><button type="reset">Reset form</button><button type="button" onClick={() => setError(!error)}>Toggle error</button>
        </div>
        <output id="submission">{submitted}</output>
      </form>
      <Button onClick={() => setOpen(true)}>Open nested field</Button>
      <Dialog open={open} onClose={() => setOpen(false)}><DialogTitle>Nested form</DialogTitle><DialogContent><TextField id="nested" label="Nested field" helperText="Dialog theme inheritance"/><button onClick={() => setOpen(false)}>Close nested</button></DialogContent></Dialog>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
