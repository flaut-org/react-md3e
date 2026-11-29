import React, { useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from '/stories/themes.generated.json';
import motions from '/stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const scenario = params.get('scenario') || 'static';
const colorScheme = params.get('color') === 'dark' ? 'dark' : 'light';
const brand = params.get('brand') || 'material';
const motion = params.get('motion') || 'expressive';
const selected = themes[brand] || themes.material;
const motionTheme = motions[motion] || motions.expressive;
const theme = { ...selected, ...motionTheme, cssVariables: { ...selected.cssVariables, ...motionTheme.cssVariables } };

window.qaLog = [];
function log(type, details = {}) { window.qaLog.push({ type, ...details }); }
const nativeStyle = { font: '500 14px/20px Roboto, sans-serif', padding: '10px 16px', borderRadius: 20, border: '1px solid currentColor', background: 'transparent', color: 'inherit', whiteSpace: 'nowrap', minHeight: 40 };
function Native({ children, ...props }) { return <button type="button" {...props} style={{ ...nativeStyle, ...props.style }}>{children}</button>; }
function Pair({ id, labels = ['Cancel', 'Save'], native = false, enlarged = false }) {
  const Control = native ? Native : Button;
  return <>{labels.map((label, index) => <Control key={label} id={`${id}-${index ? 'confirm' : 'cancel'}`} data-child={index ? 'confirm' : 'cancel'} variant={native ? undefined : 'text'} style={enlarged ? { fontSize: 28, lineHeight: '40px' } : undefined}>{label}</Control>)}</>;
}
function Card({ id, width = 480, stacked = false, dir = 'ltr', labels, native, enlarged }) {
  return <section style={{ width, maxWidth: '100%', border: '1px solid #777', borderRadius: 12 }}><h2 style={{ fontSize: 16, padding: '8px 24px', margin: 0 }}>{id}</h2><DialogActions id={id} stacked={stacked} dir={dir}><Pair id={id} labels={labels} native={native} enlarged={enlarged} /></DialogActions></section>;
}
function Static() {
  return <main><h1>DialogActions isolated layouts</h1><div className="cards">
    <Card id="normal" /><Card id="stacked" stacked />
    <Card id="wrap240" width={240} labels={['Nicht speichern', 'Änderungen speichern']} native />
    <Card id="wrap320" width={320} labels={['Discard changes', 'Save changes']} />
    <Card id="rtl" width={320} labels={['ביטול', 'שמירה']} dir="rtl" />
    <Card id="enlarged" width={320} labels={['Discard changes', 'Save changes']} native enlarged />
    <Card id="native-medium" width={320} labels={['Discard changes', 'Save changes']} native />
    <section style={{ width: 240, border: '1px solid #777' }}><h2>Single/empty</h2><DialogActions id="single"><Native id="ack">Acknowledge</Native></DialogActions><DialogActions id="empty" /></section>
  </div></main>;
}
function NativeContract() {
  const [hidden, setHidden] = useState(true);
  const [stacked, setStacked] = useState(false);
  return <main><h1>DialogActions native contract</h1><Native id="before">Before</Native><Native id="toggle-hidden" onClick={() => setHidden(!hidden)}>Toggle hidden</Native>
    <section><h2>Accepted ordinary hidden</h2><DialogActions hidden={hidden} id="hidden-actions" title="native-title" aria-label="Hidden actions" data-probe="forwarded" className="custom-probe" ref={(node) => { if (node) { window.qaRef = { tag: node.tagName, id: node.id }; } }}><Native id="hidden-action" onClick={() => log('hidden-activation')}>Hidden component child</Native></DialogActions>
    <div hidden={hidden} id="hidden-bare"><Native id="hidden-control">Hidden bare div child</Native></div></section>
    <section><h2>Accepted inert</h2><DialogActions inert id="inert-actions"><Native id="inert-action">Inert component child</Native></DialogActions><div inert id="inert-bare"><Native id="inert-control">Inert native child</Native></div></section>
    <Native id="after">After</Native>
    <section><h2>Event/form semantics</h2><Native id="toggle-stacked" onClick={() => setStacked(!stacked)}>Toggle stacked</Native>
      <form id="probe-form" onSubmit={(event) => { event.preventDefault(); log('submit', { submitter: event.nativeEvent.submitter?.id, payload: new FormData(event.currentTarget).get('name') }); }}><input name="name" defaultValue="journey" aria-label="Name" id="form-name" />
      <DialogActions id="event-actions" stacked={stacked} onClick={(event) => log('bubble', { target: event.target.id })} style={{ width: 320 }}><Native id="event-cancel" onClick={() => log('cancel')}>Cancel</Native><button style={nativeStyle} type="submit" id="event-confirm" onClick={() => log('confirm')}>Save</button><button style={nativeStyle} disabled id="event-disabled" onClick={() => log('disabled')}>Disabled</button></DialogActions></form>
      <form id="bare-form" onSubmit={(event) => { event.preventDefault(); log('bare-submit', { submitter: event.nativeEvent.submitter?.id, payload: new FormData(event.currentTarget).get('name') }); }}><input name="name" defaultValue="journey" aria-label="Bare name" /><div id="event-bare"><button type="submit" id="bare-confirm" style={nativeStyle}>Save bare control</button></div></form>
    </section></main>;
}
function Overlay() {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  const [stacked, setStacked] = useState(false);
  const fullScreen = params.get('full') === 'true';
  return <main style={{ padding: 20 }}><h1>DialogActions integration</h1><div id="constrained-parent" style={{ height: 100, width: 240, overflow: 'hidden', border: '1px solid #777' }}><Button id="open-dialog" onClick={() => setOpen(true)}>Open task</Button><Dialog open={open} fullScreen={fullScreen} fullWidth onClose={() => setOpen(false)} data-testid="qa-popup" aria-labelledby="qa-title">
    <DialogTitle id="qa-title">Save this collection?</DialogTitle><DialogContent id="qa-body"><DialogContentText>A short description of the task.</DialogContentText><p><Native id="toggle-overlay-stack" onClick={() => setStacked(!stacked)}>Toggle stacked</Native></p>{Array.from({ length: params.get('long') === 'true' ? 35 : 2 }, (_, i) => <p key={i}>Item {i + 1}: choose a journey and confirm the collection.</p>)}</DialogContent>
    <DialogActions id="overlay-actions" stacked={stacked}><Native id="overlay-cancel" onClick={() => { log('overlay-cancel'); setOpen(false); }}>Cancel</Native><Native id="overlay-confirm" onClick={() => { log('overlay-confirm'); setNested(true); }}>Save</Native></DialogActions>
    <Dialog open={nested} onClose={() => setNested(false)} aria-label="Nested confirmation"><DialogContent><p>Confirm saving?</p></DialogContent><DialogActions id="nested-actions"><Native id="nested-cancel" onClick={() => setNested(false)}>Cancel nested</Native><Native id="nested-confirm" onClick={() => { log('nested-confirm'); setNested(false); }}>Confirm save</Native></DialogActions></Dialog>
  </Dialog></div></main>;
}
function App() {
  return <ThemeProvider theme={theme} colorScheme={colorScheme} data-harness-version="dialog-actions-v1" dir={params.get('dir') || 'ltr'} style={{ minHeight: '100vh', color: 'var(--md-sys-color-on-surface)', background: 'var(--md-sys-color-surface)' }}><style>{`body{margin:0;font-family:Roboto,sans-serif}main{padding:16px}h1{font-size:24px}section h2{font-size:16px}.cards{display:flex;align-items:flex-start;flex-wrap:wrap;gap:16px}button:focus-visible{outline:3px solid currentColor;outline-offset:2px}`}</style>{scenario === 'native' ? <NativeContract /> : scenario === 'overlay' ? <Overlay /> : <Static />}</ThemeProvider>;
}

createRoot(document.getElementById('root')).render(<App />);
