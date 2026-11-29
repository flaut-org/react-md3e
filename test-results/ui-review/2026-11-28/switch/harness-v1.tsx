import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Switch, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import themes from './themes.json';

const version = 'switch-v1';
const logs: object[] = [];
const inputs: Record<string, HTMLInputElement | null> = {};
const roots: Record<string, HTMLSpanElement | null> = {};
const check = <svg viewBox="0 0 24 24" focusable="false"><path d="m9 16-4-4-1.4 1.4L9 18.8 21.4 6.4 20 5z" /></svg>;
const cross = <svg viewBox="0 0 24 24" focusable="false"><path d="m6 5 6 6 6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z" /></svg>;
const query = new URLSearchParams(location.search);
const log = (id: string, event: Event, next: boolean) => logs.push({ id, type: event.type, native: event instanceof Event, next, time: performance.now() });
const props = (id: string) => ({
  'data-qa': id,
  inputRef: (node: HTMLInputElement | null) => { inputs[id] = node; },
  ref: (node: HTMLSpanElement | null) => { roots[id] = node; },
  onChange: (event: Event, next: boolean) => log(id, event, next),
});

function App() {
  const [controlled, setControlled] = useState(false);
  const [fieldsetDisabled, setFieldsetDisabled] = useState(true);
  const [key, setKey] = useState(0);
  const [scheme, setScheme] = useState(query.get('scheme') ?? 'expressive');
  const [dark, setDark] = useState(query.get('dark') === '1');
  const [rtl, setRtl] = useState(query.get('rtl') === '1');
  const [open, setOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [large, setLarge] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    Object.assign(window, { qa: {
      version, logs, inputs, roots,
      clear: () => { logs.length = 0; },
      snapshot: () => ({ version, logs: [...logs], controlled, fieldsetDisabled,
        refs: Object.fromEntries(Object.entries(inputs).map(([id, input]) => [id, { inputTag: input?.tagName, inputType: input?.type, checked: input?.checked, disabledAttr: input?.disabled, effectiveDisabled: input?.matches(':disabled'), willValidate: input?.willValidate, valueMissing: input?.validity.valueMissing, form: input?.form?.id, rootTag: roots[id]?.tagName, ariaChecked: roots[id]?.getAttribute('aria-checked'), ariaDisabled: roots[id]?.getAttribute('aria-disabled'), tabIndex: roots[id]?.tabIndex }])) }),
    } });
  });

  return <ThemeProvider theme={themes[scheme as keyof typeof themes]} colorScheme={dark ? 'dark' : 'light'} dir={rtl ? 'rtl' : 'ltr'} data-harness-version={version} style={{ minHeight: '100vh', padding: 24, fontFamily: 'Roboto, sans-serif', fontSize: large ? 32 : 16, color: 'var(--md-sys-color-on-surface)', background: 'var(--md-sys-color-surface)' }}>
    <style>{`*{box-sizing:border-box}body{margin:0}.row{display:flex;align-items:center;flex-wrap:wrap;gap:24px;margin-block:16px}.setting{display:inline-flex;align-items:center;gap:16px;max-width:100%}.card{border:1px solid #888;border-radius:12px;padding:16px;margin-block:16px}h1{font-size:24px}h2{font-size:20px}button{font:inherit;margin:4px;padding:8px}fieldset{padding:16px}legend{padding:8px}.focus-sentinel{display:block}output{white-space:pre-wrap}`}</style>
    <h1>Switch independent QA</h1>
    <div className="row"><button data-qa="toggle-theme" onClick={() => setDark(x => !x)}>Toggle dark</button><button data-qa="toggle-rtl" onClick={() => setRtl(x => !x)}>Toggle RTL</button><button data-qa="toggle-scheme" onClick={() => setScheme(x => x === 'standard' ? 'expressive' : 'standard')}>Toggle scheme</button><button data-qa="toggle-large" onClick={() => setLarge(x => !x)}>Toggle large text</button></div>
    <section className="card" data-qa="core">
      <h2>Core states and input</h2>
      <button className="focus-sentinel" data-qa="before">Before switches</button>
      <div className="row">
        <label className="setting"><Switch {...props('plain')} aria-label="Plain setting" title="Native title" data-native-prop="forwarded" />Plain setting</label>
        <label className="setting"><Switch {...props('selected')} aria-label="Selected setting" defaultChecked />Selected setting</label>
        <label className="setting"><Switch {...props('selected-icon')} aria-label="Selected icon setting" checkedIcon={check} defaultChecked />Selected icon</label>
        <label className="setting"><Switch {...props('both-icons')} aria-label="Both icon setting" icon={cross} checkedIcon={check} />Both icons</label>
        <label className="setting"><Switch {...props('no-ripple')} aria-label="No ripple setting" disableRipple />No ripple</label>
      </div>
      <button className="focus-sentinel" data-qa="after">After switches</button>
      <div className="row">
        <label className="setting"><Switch {...props('controlled')} aria-label="Controlled setting" checked={controlled} onChange={(event, next) => { log('controlled', event, next); setControlled(next); }} />Controlled</label>
        <label className="setting"><Switch {...props('frozen')} aria-label="Frozen setting" checked={false} />Frozen</label>
        <label className="setting"><Switch {...props('veto')} aria-label="Veto setting" onChange={(event, next) => { log('veto', event, next); event.preventDefault(); }} />Veto</label>
        <label className="setting"><Switch {...props('disabled')} aria-label="Disabled setting" disabled defaultChecked />Disabled</label>
        <label className="setting"><Switch {...props('readonly')} aria-label="Readonly setting" readOnly defaultChecked />Readonly</label>
      </div>
      <button data-qa="code-update" onClick={() => setControlled(x => !x)}>Update controlled from code</button>
      <label className="setting"><Switch {...props('wrap-label')} />Wrapping label setting</label>
      <label htmlFor="sibling-id">Sibling label setting</label><Switch {...props('sibling')} id="sibling-id" />
      <p id="description">Additional setting description</p><Switch {...props('described')} aria-label="Described setting" aria-describedby="description" aria-invalid />
    </section>
    <section className="card" data-qa="forms">
      <h2>Native forms and fieldsets</h2>
      <form id="audit-form" key={key} onSubmit={e => e.preventDefault()} onReset={() => { setControlled(false); setKey(x => x + 1); }}>
        <div className="row">
          <label className="setting"><Switch {...props('form-on')} name="enabled" value="yes" defaultChecked />Form on</label>
          <label className="setting"><Switch {...props('form-default')} name="default" defaultChecked />Default value</label>
          <label className="setting"><Switch {...props('form-off')} name="off" />Form off</label>
          <label className="setting"><Switch {...props('form-disabled')} name="disabled" disabled defaultChecked />Form disabled</label>
          <label className="setting"><Switch {...props('form-readonly')} name="readonly" value="locked" readOnly defaultChecked />Form readonly</label>
          <label className="setting"><Switch {...props('required')} name="required" required />Required</label>
        </div>
        <fieldset disabled={fieldsetDisabled} data-qa="fieldset">
          <legend><label className="setting"><Switch {...props('legend-switch')} name="legendSwitch" defaultChecked />First legend Switch</label> <label><input data-qa="legend-native" type="checkbox" name="legendNative" defaultChecked /> First legend native</label></legend>
          <div className="row">
            <label className="setting"><Switch {...props('fieldset-switch')} name="fieldsetSwitch" defaultChecked />Fieldset Switch</label>
            <label><input data-qa="fieldset-native" type="checkbox" name="fieldsetNative" defaultChecked /> Fieldset native</label>
            <label className="setting"><Switch {...props('fieldset-required')} name="fieldsetRequired" required />Fieldset required Switch</label>
            <label><input data-qa="fieldset-required-native" type="checkbox" name="fieldsetRequiredNative" required /> Fieldset required native</label>
          </div>
        </fieldset>
        <button data-qa="submit" type="submit">Submit</button><button data-qa="reset" type="reset">App reset and remount</button>
      </form>
      <label className="setting"><Switch {...props('external')} name="external" value="linked" defaultChecked form="audit-form" />External associated</label>
      <button data-qa="toggle-fieldset" onClick={() => setFieldsetDisabled(x => !x)}>Toggle fieldset disabled</button>
    </section>
    <section className="card" data-qa="native-props"><h2>Native hidden control</h2>
      <Switch {...props('hidden-switch')} hidden aria-label="Hidden setting" />
      <span data-qa="hidden-span" hidden>Hidden native span</span><input data-qa="hidden-native" type="checkbox" hidden aria-label="Hidden native checkbox" />
      <button data-qa="hidden-after">After hidden controls</button>
    </section>
    <section className="card" data-qa="layout"><h2>Constrained and nested settings</h2>
      <div style={{ width: 80 }} data-qa="narrow-parent"><label className="setting"><Switch {...props('narrow')} aria-label="Narrow setting" /><span>A very long wrapping setting label in constrained space</span></label></div>
      <div style={{ overflow: 'auto', height: 160, transform: 'translateX(0)' }} data-qa="scroll-parent"><div style={{ height: 80 }} /><label className="setting"><Switch {...props('scroll')} aria-label="Scroll setting" />Scroll setting</label><div style={{ height: 500 }} /></div>
      <ThemeProvider theme={themes.standard} colorScheme="dark" dir="rtl" style={{ padding: 24 }} data-qa="nested-theme"><label className="setting"><Switch {...props('nested')} aria-label="Nested RTL dark setting" />Nested RTL dark</label></ThemeProvider>
    </section>
    <section className="card"><button data-qa="open-dialog" onClick={() => setOpen(true)}>Open setting dialog</button>
      <Dialog open={open} onClose={() => setOpen(false)}><DialogTitle>Switch settings dialog</DialogTitle><DialogContent><label className="setting"><Switch {...props('dialog-switch')} aria-label="Dialog setting" />Dialog setting</label><Popover aria-label="Nested settings" trigger={<button data-qa="popover-trigger" ref={trigger}>Open nested setting</button>} open={popoverOpen} onOpenChange={setPopoverOpen}><label className="setting"><Switch {...props('popover-switch')} aria-label="Nested popup setting" />Nested popup setting</label></Popover><button data-qa="close-dialog" onClick={() => setOpen(false)}>Close dialog</button></DialogContent></Dialog>
    </section>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
