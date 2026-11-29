import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DateField, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const scenario = params.get('case') ?? 'main';
const direction = params.get('dir') ?? 'ltr';
const scheme = params.get('scheme') ?? 'light';
const theme = themes[params.get('brand') ?? 'material'];
const scale = params.get('scale') === '2' ? {
  '--md-sys-typescale-body-large-size': '32px', '--md-sys-typescale-body-large-line-height': '48px',
  '--md-sys-typescale-body-small-size': '24px', '--md-sys-typescale-body-small-line-height': '32px',
} : {};
window.qa = { events: [], resetMode: 'none', version: 'date-field-harness-v2' };
const log = (id, type, value, context) => window.qa.events.push({ id, type, value: value?.toString() ?? null, context, at: performance.now() });
const observe = (id) => ({ onChange: (v, c) => log(id, 'change', v, c), onError: (e, v) => log(id, 'error', v, { error: e }) });

function Main() {
  const [controlled, setControlled] = useState('2024-02-29');
  const form = useRef(null);
  useEffect(() => {
    const reset = (event) => {
      if (window.qa.resetMode === 'native') event.preventDefault();
      window.qa.events.push({ type: 'nativeReset', defaultPrevented: event.defaultPrevented, trusted: event.isTrusted });
      setTimeout(() => window.qa.events.push({ type: 'resetFinalMacrotask', defaultPrevented: event.defaultPrevented }), 0);
    };
    form.current.addEventListener('reset', reset);
    const capture = (event) => {
      if (event.target !== form.current) return;
      if (window.qa.resetMode === 'capture') event.preventDefault();
      window.qa.events.push({ type: 'resetCapture', defaultPrevented: event.defaultPrevented, trusted: event.isTrusted });
    };
    document.addEventListener('reset', capture, true);
    return () => { form.current?.removeEventListener('reset', reset); document.removeEventListener('reset', capture, true); };
  }, []);
  return <>
    <h1>DateField independent scenarios</h1><input id="before" aria-label="Before sentinel" />
    <form id="dates" ref={form} onSubmit={(e) => { e.preventDefault(); window.qa.events.push({ type: 'submit', values: Object.fromEntries(new FormData(e.currentTarget)) }); }}
      onReset={(event) => { if (window.qa.resetMode === 'react') event.preventDefault(); window.qa.events.push({ type: 'reactReset', defaultPrevented: event.defaultPrevented, trusted: event.isTrusted }); }}>
      <div className="grid">
        <DateField id="entry" label="Entry date" name="entry" today="2024-02-29" clearable helperText="MM/DD/YYYY" {...observe('entry')} />
        <DateField id="reset" label="Reset date" name="reset" defaultValue="2024-02-29" today="2024-02-29" clearable helperText="MM/DD/YYYY" {...observe('reset')} />
        <DateField id="filled" label="Filled date" name="filled" variant="filled" defaultValue="2024-02-29" today="2024-02-29" clearable {...observe('filled')} />
        <DateField id="bounded" label="Bounded date" name="bounded" minDate="2024-02-10" maxDate="2024-03-20" today="2024-02-29" helperText="MM/DD/YYYY" {...observe('bounded')} />
        <DateField id="restricted" label="Restricted date" name="restricted" shouldDisableDate={(d) => d.dayOfWeek > 5} shouldDisableMonth={(d) => d.month === 5} shouldDisableYear={(d) => d.year === 2025} today="2024-02-29" {...observe('restricted')} />
        <DateField id="required" label="Required date" name="required" required today="2024-02-29" {...observe('required')} />
        <DateField id="disabled" label="Disabled date" name="disabled" defaultValue="2024-02-29" disabled clearable today="2024-02-29" {...observe('disabled')} />
        <DateField id="readonly" label="Read only date" name="readonly" defaultValue="2024-02-29" readOnly clearable today="2024-02-29" {...observe('readonly')} />
        <DateField id="reject" label="Controlled reject" name="reject" value="2024-02-29" valueFormat="iso" today="2024-02-29" {...observe('reject')} />
        <DateField id="echo" label="Controlled echo" name="echo" value={controlled} valueFormat="iso" today="2024-02-29" onChange={(v,c) => { log('echo','change',v,c); setControlled(v); }} />
        <DateField id="uk" label="Українська дата" name="uk" locale="uk-UA" defaultValue="2024-02-29" today="2024-02-29" clearable {...observe('uk')} />
        <DateField id="iso" label="ISO date" name="iso" format="yyyy-MM-dd" today="2024-02-29" {...observe('iso')} />
        <DateField id="arabic" label="Arabic date" name="arabic" locale="ar-EG" dir="rtl" defaultValue="2024-02-29" today="2024-02-29" clearable {...observe('arabic')} />
        <DateField id="past" label="Past restriction" name="past" disablePast today="2024-02-29" {...observe('past')} />
        <DateField id="future" label="Future restriction" name="future" disableFuture today="2024-02-29" {...observe('future')} />
      </div>
      <label>Native reset control<input id="bare" name="bare" defaultValue="02/29/2024" /></label>
      <button id="reset-button" type="reset">Native reset</button><button type="submit">Submit</button>
    </form>
    <button id="external-update" onClick={() => setControlled('2024-03-10')}>External controlled update</button>
    <form id="associated"><label>External native<input name="externalNative" form="associated" defaultValue="2024-02-29" /></label></form>
    <DateField id="external" label="External form date" name="external" form="associated" defaultValue="2024-02-29" today="2024-02-29" />
    <form id="fieldset-form"><fieldset disabled><legend>Disabled group <DateField id="legend-date" label="Legend date" name="legend" defaultValue="2024-02-29" today="2024-02-29" clearable {...observe('legend')} /><label>Legend native<input id="legend-native" name="legendNative" defaultValue="02/29/2024" /></label></legend>
      <DateField id="fieldset-date" label="Fieldset date" name="fieldset" defaultValue="2024-02-29" today="2024-02-29" clearable {...observe('fieldset')} />
      <label>Disabled native<input id="fieldset-native" name="fieldsetNative" defaultValue="02/29/2024" /></label>
    </fieldset></form>
    <div className="grid"><DateField id="hidden-date" label="Hidden date" hidden today="2024-02-29" /><input id="hidden-native" aria-label="Hidden native" hidden /></div>
    <input id="after" aria-label="After sentinel" />
  </>;
}

function Motion() {
  return <><h1>Label motion</h1><input id="before" aria-label="Before sentinel" /><div id="motion-parent" style={{ width: 280, paddingTop: 24 }}>
    <DateField id="motion" label="Date" variant={params.get('variant') === 'filled' ? 'filled' : 'outlined'} helperText="MM/DD/YYYY" today="2024-02-29" />
    <p id="neighbor">Following content</p></div><input id="after" aria-label="After sentinel" /></>;
}

function Narrow() {
  return <><h1>Narrow RTL</h1><div id="constraint" style={{ width: 220, maxWidth: '100%' }}>
    <DateField id="narrow" fullWidth label="Дата відправлення тривалої подорожі" helperText="ДД.ММ.РРРР — введіть дату відправлення" locale="uk-UA" today="2024-02-29" clearable InputProps={{ startAdornment: <span aria-hidden="true" style={{ display: 'inline-block', width: 64 }}>DATE</span> }} />
    <DateField id="narrow-valid" fullWidth label="Дата відправлення тривалої подорожі" defaultValue="2024-02-29" locale="uk-UA" today="2024-02-29" clearable />
  </div><input aria-label="After sentinel" /></>;
}

function Nested() {
  const [open,setOpen] = useState(false);
  return <><h1>Nested entry</h1><button onClick={() => setOpen(true)}>Open dialog</button><Dialog open={open} onClose={() => setOpen(false)} role="dialog"><DialogTitle>Trip dates</DialogTitle><DialogContent>
    <div style={{ width: 250, maxHeight: 220, overflow: 'auto', transform: 'translateZ(0)' }}><DateField id="nested" label="Nested date" today="2024-02-29" clearable defaultValue="2024-02-29" />
    <Popover trigger={<button>Details</button>} aria-label="Date details"><DateField id="popover-date" label="Popover date" today="2024-02-29" clearable /></Popover><p>Scrollable integration content. Scrollable integration content.</p></div>
    <button onClick={() => setOpen(false)}>Close dialog</button></DialogContent></Dialog></>;
}

function ResetOnly() {
  const form = useRef(null);
  window.qa.resetMode = params.get('cancel') ?? 'none';
  useEffect(() => {
    const capture = (event) => { if(event.target !== form.current) return; if(window.qa.resetMode === 'capture') event.preventDefault(); window.qa.events.push({type:'captureReset',defaultPrevented:event.defaultPrevented,trusted:event.isTrusted}); setTimeout(() => window.qa.events.push({type:'finalReset',defaultPrevented:event.defaultPrevented,trusted:event.isTrusted}),0); };
    const native = (event) => { if(window.qa.resetMode === 'native') event.preventDefault(); window.qa.events.push({type:'nativeReset',defaultPrevented:event.defaultPrevented,trusted:event.isTrusted}); };
    document.addEventListener('reset',capture,true); form.current.addEventListener('reset',native);
    return () => { document.removeEventListener('reset',capture,true);form.current?.removeEventListener('reset',native); };
  },[]);
  return <><h1>Canceled native form reset</h1><p>Reset mode: {params.get('cancel') ?? 'none'}. Both defaults are February 29, 2024.</p><form id="dates" ref={form} onReset={(e)=>{if(window.qa.resetMode === 'react') e.preventDefault();window.qa.events.push({type:'reactReset',defaultPrevented:e.defaultPrevented,trusted:e.isTrusted});}}>
  <div style={{display:'flex',gap:32,alignItems:'center',flexWrap:'wrap'}}><DateField id="reset" label="DateField" name="reset" defaultValue="2024-02-29" today="2024-02-29" helperText="MM/DD/YYYY" {...observe('reset')} /><label>Equivalent native text input<input id="bare" name="bare" defaultValue="02/29/2024" style={{display:'block',height:48}} /></label></div><button id="reset-button" type="reset" style={{marginTop:24}}>Native reset (canceled)</button></form></>;
}

function App() {
  return <ThemeProvider theme={theme} colorScheme={scheme} dir={direction} data-harness-version="date-field-harness-v2" style={{ ...scale, minHeight: '100vh', padding: 20, boxSizing: 'border-box', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }}>
    <style>{`body{margin:0;font-family:Roboto, sans-serif}h1{font-size:24px}form{margin-block:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:24px;align-items:start;margin-block:24px}button,input{font:inherit}#constraint{display:grid;gap:32px}fieldset{min-width:0}legend{max-width:100%}`}</style>
    {scenario === 'reset' ? <ResetOnly /> : scenario === 'motion' ? <Motion /> : scenario === 'narrow' ? <Narrow /> : scenario === 'nested' ? <Nested /> : <Main />}
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
