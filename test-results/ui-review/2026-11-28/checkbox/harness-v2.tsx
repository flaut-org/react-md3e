import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Checkbox, Dialog, Popover, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import '@fontsource/roboto/400.css';

declare global { interface Window { qa: { events: unknown[]; refs?: unknown; resetLog(): void; }; } }
window.qa = { events: [], resetLog() { this.events.length = 0; } };

function log(id: string, e: Event, checked: boolean) {
  window.qa.events.push({ id, type: e.type, native: e instanceof Event, checked, prevented: e.defaultPrevented, time: performance.now() });
}

function App() {
  const params = new URLSearchParams(location.search);
  const dark = params.get('scheme') === 'dark';
  const brand = params.get('brand') || 'material';
  const [controlled, setControlled] = useState(false);
  const [mixed, setMixed] = useState(true);
  const [mixedValue, setMixedValue] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitted, setSubmitted] = useState('');
  const rootRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const theme = themes[brand as keyof typeof themes] ?? themes.material;
  const on = (id: string) => (e: Event, next: boolean) => log(id, e, next);

  return <ThemeProvider theme={theme as never} colorScheme={dark ? 'dark' : 'light'} data-harness-version="checkbox-v2" dir={params.get('dir') || 'ltr'}>
    <style>{`
      * { box-sizing:border-box; }
      body { margin:0; font-family:Roboto,Arial,sans-serif; }
      main { padding:24px; color:var(--md-sys-color-on-surface); background:var(--md-sys-color-surface); min-height:100vh; }
      h1 { font-size:24px; } h2 { font-size:18px; margin:18px 0 8px; }
      .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr)); gap:8px; }
      .row { display:flex; align-items:center; min-height:54px; gap:8px; }
      label.row { cursor:pointer; }
      button { padding:8px 12px; margin:4px; font:inherit; }
      section { border:1px solid var(--md-sys-color-outline-variant); margin:12px 0; padding:12px; }
      .narrow { width:96px; overflow:auto; border:1px solid currentColor; }
      .long-label { line-height:1.4; overflow-wrap:anywhere; }
      .native-controls { display:flex; flex-wrap:wrap; gap:16px; align-items:center; }
      fieldset{min-inline-size:0} output{overflow-wrap:anywhere} label.row>span:last-child{min-width:0} #scroll-parent { height:100px; overflow:auto; transform:translateZ(0); }
      .nested { padding:12px; border:1px solid currentColor; }
      .overlay-content { padding:8px; }
      .overlay-content button { display:block; }
    `}</style>
    <main>
      <h1>Independent Checkbox QA</h1>
      <button id="before" type="button">Before controls</button>
      <section id="states" aria-labelledby="states-heading"><h2 id="states-heading">States and ownership</h2><div className="grid">
        <label className="row" id="u-label"><Checkbox data-testid="uncontrolled" ref={rootRef} inputRef={inputRef} name="u" onChange={on('uncontrolled')} /><span>Uncontrolled option</span></label>
        <label className="row"><Checkbox data-testid="initial-true" defaultChecked onChange={on('initial-true')} /><span>Initially selected</span></label>
        <label className="row"><Checkbox data-testid="controlled" checked={controlled} onChange={(e, next) => { log('controlled', e, next); setControlled(next); }} /><span>Controlled updating</span></label>
        <label className="row"><Checkbox data-testid="fixed-false" checked={false} onChange={on('fixed-false')} /><span>Fixed false</span></label>
        <label className="row"><Checkbox data-testid="fixed-true" checked onChange={on('fixed-true')} /><span>Fixed true</span></label>
        <label className="row"><Checkbox data-testid="veto" onChange={(e, next) => { e.preventDefault(); log('veto', e, next); }} /><span>Veto option</span></label>
        <label className="row"><Checkbox data-testid="mixed-false" indeterminate onChange={on('mixed-false')} /><span>Mixed unchecked owner</span></label>
        <label className="row"><Checkbox data-testid="mixed-true" defaultChecked indeterminate onChange={on('mixed-true')} /><span>Mixed checked owner</span></label>
        <label className="row"><Checkbox data-testid="mixed-clear" indeterminate={mixed} checked={mixedValue} onChange={(e, next) => { log('mixed-clear', e, next); setMixed(false); setMixedValue(next); }} /><span>Clear mixed on activation</span></label>
        <label className="row"><Checkbox data-testid="disabled" disabled onChange={on('disabled')} /><span>Disabled unchecked</span></label>
        <label className="row"><Checkbox data-testid="disabled-checked" disabled defaultChecked onChange={on('disabled-checked')} /><span>Disabled checked</span></label>
        <label className="row"><Checkbox data-testid="disabled-mixed" disabled indeterminate /><span>Disabled mixed</span></label>
        <label className="row"><Checkbox data-testid="readonly" readOnly defaultChecked onChange={on('readonly')} /><span>Read-only checked</span></label>
        <label className="row"><Checkbox data-testid="error" error aria-describedby="error-description" /><span>Error unchecked</span></label>
        <label className="row"><Checkbox data-testid="error-checked" error defaultChecked /><span>Error checked</span></label>
        <label className="row"><Checkbox data-testid="error-mixed" error indeterminate /><span>Error mixed</span></label>
        <label className="row"><Checkbox data-testid="no-ripple" disableRipple onChange={on('no-ripple')} /><span>Without ripple</span></label>
      </div><p id="error-description">Review this choice before continuing.</p></section>
      <section id="labels"><h2>Names and native span props</h2><div className="grid">
        <div className="row"><Checkbox id="for-input" data-testid="for-label" onChange={on('for-label')} /><label htmlFor="for-input">Explicit for label</label></div>
        <div className="row"><Checkbox data-testid="aria-label" aria-label="ARIA named option" title="Native title" onFocus={() => window.qa.events.push({ id:'native-focus' })} /><span>ARIA named option</span></div>
        <div className="row"><Checkbox data-testid="labelledby" aria-labelledby="associated-label" /><span id="associated-label">Referenced text</span></div>
        <div className="row"><Checkbox data-testid="tab-minus" aria-label="Excluded Tab option" tabIndex={-1} /><span>Explicit tabindex minus one</span></div>
      </div><div id="hidden-control-row" className="native-controls"><span>Hidden comparisons:</span><Checkbox hidden data-testid="hidden-checkbox" aria-label="Hidden custom checkbox" onChange={on('hidden-checkbox')} /><span hidden data-testid="hidden-span" tabIndex={0} role="checkbox" aria-checked="false" aria-label="Hidden bare span">Bare hidden</span><input hidden type="checkbox" aria-label="Hidden native input" /></div>
      <button id="refs" onClick={() => { window.qa.refs = { root:rootRef.current?.tagName, input:inputRef.current?.tagName, type:inputRef.current?.type, id:inputRef.current?.id }; }}>Record refs</button></section>
      <section id="forms"><h2>Native forms</h2><form id="qa-form" aria-label="QA preferences" onSubmit={(e) => { e.preventDefault(); setSubmitted(JSON.stringify([...new FormData(e.currentTarget)])); }} onReset={() => { setControlled(false); }}>
        <div className="grid"><label className="row"><Checkbox id="required-input" data-testid="required" name="required" value="accepted" required onChange={on('required')} /><span>Required agreement</span></label>
        <label className="row"><Checkbox name="choice" value="a" data-testid="form-a" defaultChecked /><span>Choice A</span></label>
        <label className="row"><Checkbox name="choice" value="b" data-testid="form-b" defaultChecked /><span>Choice B</span></label>
        <label className="row"><Checkbox name="omitted-disabled" disabled defaultChecked /><span>Disabled value omitted</span></label>
        <label className="row"><Checkbox name="omitted-unchecked" /><span>Unchecked value omitted</span></label>
        <label className="row"><Checkbox name="mixed-off" data-testid="mixed-form-off" indeterminate /><span>Mixed omitted</span></label>
        <label className="row"><Checkbox name="mixed-on" data-testid="mixed-form-on" defaultChecked indeterminate /><span>Mixed included</span></label></div>
        <button type="submit" id="submit">Submit preferences</button><button type="reset" id="reset">Reset preferences</button>
      </form><label className="row"><Checkbox form="qa-form" name="external" value="yes" defaultChecked data-testid="external" /><span>External associated choice</span></label><output id="submitted">{submitted}</output>
      <fieldset disabled id="disabled-fieldset"><legend>Disabled fieldset native comparison</legend><label className="row"><Checkbox data-testid="fieldset-checkbox" name="fieldset-custom" onChange={on('fieldset-checkbox')} /><span>Custom inherited disabled</span></label><label><input type="checkbox" id="fieldset-native"/>Native inherited disabled</label></fieldset></section>
      <section id="constraints"><h2>Constraints and direction</h2><div className="narrow" id="narrow"><label className="row long-label"><Checkbox data-testid="narrow-checkbox" /><span>Receive localized multilingual travel notifications</span></label></div>
        <div id="scroll-parent"><div style={{ height:60 }}/><label className="row"><Checkbox data-testid="scroll-checkbox" /><span>Scrolling transformed parent</span></label><div style={{ height:160 }}/></div>
        <div style={{ overflow:'hidden', width:72, height:60 }}><Checkbox data-testid="hidden-parent" aria-label="Hidden parent option" /></div>
        <label className="row" dir="rtl"><Checkbox data-testid="rtl-checkbox" /><span>تحديثات السفر والخيارات المتعلقة بالرحلة</span></label>
        <ThemeProvider colorScheme={dark ? 'light' : 'dark'} className="nested"><label className="row"><Checkbox defaultChecked data-testid="nested-theme"/><span>Nested opposite scheme</span></label></ThemeProvider>
      </section>
      <section id="integration"><h2>Overlay composition</h2><button id="open-dialog" onClick={() => setDialogOpen(true)}>Open preferences dialog</button><Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} aria-labelledby="dialog-title"><div className="overlay-content"><h2 id="dialog-title">Preferences</h2><label className="row"><Checkbox data-testid="dialog-checkbox" /><span>Dialog option</span></label><Popover trigger={<button>More preferences</button>} aria-label="More preferences"><label className="row"><Checkbox data-testid="popover-checkbox" /><span>Nested popover option</span></label><button type="button">Next popover action</button></Popover><button onClick={() => setDialogOpen(false)}>Close dialog</button></div></Dialog></section>
      <button id="after">After controls</button>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
