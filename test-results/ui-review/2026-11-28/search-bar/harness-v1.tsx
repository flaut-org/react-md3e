import React, { useRef, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { SearchBar, ThemeProvider, IconButton, Dialog, DialogTitle, DialogContent, Button } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from '../../../../stories/themes.generated.json';
import motion from '../../../../stories/motion-schemes.generated.json';

const params = new URLSearchParams(location.search);
const scenario = params.get('case') ?? 'main';
const brand = params.get('brand') ?? 'material';
const mode = params.get('mode') ?? 'light';
const scheme = params.get('scheme') ?? 'expressive';
const dir = params.get('dir') ?? 'ltr';
const width = Number(params.get('width') ?? 360);
const large = params.get('large') === '1';
const log = (kind: string, detail: Record<string, unknown> = {}) => {
  (window as any).qaLog.push({ time: performance.now(), kind, ...detail });
};
(window as any).qaLog = [];
(window as any).qaClearLog = () => { (window as any).qaLog = []; };
const change = (id: string) => (event: Event, value: string, reason: string) => log('change', { id, event: event.type, native: event instanceof Event, value, reason });
const search = (id: string) => (event: Event, value: string) => { log('search', { id, event: event.type, native: event instanceof Event, value }); };
const submit = (id: string) => (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); log('submit', { id, data: Array.from(new FormData(event.currentTarget)), active: document.activeElement?.id }); };
const Trail = () => <IconButton id="trail" aria-label="Voice search" variant="standard" onClick={() => log('voice')}>●</IconButton>;

function Main() {
  const [value, setValue] = useState('Controlled');
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { (window as any).qaRefs = { root: rootRef.current?.tagName, input: inputRef.current?.tagName }; }, []);
  return <>
    <input id="before" aria-label="Before search" />
    <form id="main-form" onSubmit={submit('main')} onReset={() => log('reset', { id: 'main' })}>
      <SearchBar ref={rootRef} inputRef={inputRef} id="main-bar" label="Find destinations" name="query" defaultValue="Paris" onChange={change('main')} onSearch={search('main')} trailing={<Trail />} clearText="Erase query" inputProps={{ id: 'main-input', 'aria-describedby': 'hint', autoComplete: 'off', onBlur: () => log('blur', { id: 'main' }) }} />
      <p id="hint">Search anywhere</p>
      <button type="submit" id="submit">Submit search</button><button type="reset" id="reset">Reset search</button>
    </form>
    <input id="after" aria-label="After search" />
    <div id="neighbor">Following content</div>
    <section><h2>Controlled state</h2>
      <SearchBar id="controlled" label="Controlled update" value={value} onChange={(e, v, r) => { change('controlled')(e,v,r); setValue(v); }} />
      <SearchBar id="frozen" label="Controlled freeze" value="Frozen" onChange={change('frozen')} />
    </section>
    <section><h2>Native constraints</h2>
      <form id="constraints" onSubmit={submit('constraints')}>
        <SearchBar id="required" label="Required search" name="q" inputProps={{ required: true, maxLength: 5, minLength: 2, onKeyDown: (e) => { if (e.key === 'F2') { e.preventDefault(); log('prevent-key'); } } }} onSearch={search('required')} />
        <input id="native-required" aria-label="Native required" name="native" required maxLength={5} minLength={2} />
        <button type="submit">Validate</button>
      </form>
      <SearchBar id="cancel-false" label="Cancel false" defaultValue="cancel" onSearch={(e,v) => { search('cancel-false')(e,v); return false; }} form="main-form" />
      <SearchBar id="cancel-default" label="Cancel default" defaultValue="cancel" onSearch={(e,v) => { search('cancel-default')(e,v); e.preventDefault(); }} form="main-form" />
      <SearchBar id="cancel-key" label="Cancel key" defaultValue="cancel" form="main-form" inputProps={{ onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); log('cancel-key'); } } }} onSearch={search('cancel-key')} />
    </section>
  </>;
}

function Native() {
  return <>
    <input id="before" aria-label="Before native tests" />
    <form id="native-form" onSubmit={submit('native')} onReset={() => log('reset', {id:'native'})}>
      <SearchBar id="ordinary" label="Ordinary query" name="q" defaultValue="Initial" onChange={change('ordinary')} onSearch={search('ordinary')} />
      <input id="bare" name="bare" aria-label="Bare query" defaultValue="Initial" onChange={(e) => log('bare-change',{value:e.target.value})} />
      <SearchBar id="readonly" label="Readonly query" readOnly name="readonly" defaultValue="Read me" onChange={change('readonly')} onSearch={search('readonly')} />
      <input id="bare-readonly" aria-label="Bare readonly" name="bareReadonly" readOnly defaultValue="Read me" />
      <SearchBar id="disabled" label="Disabled query" disabled name="disabled" defaultValue="Disabled" onChange={change('disabled')} onSearch={search('disabled')} />
      <input id="bare-disabled" aria-label="Bare disabled" name="bareDisabled" disabled defaultValue="Disabled" />
      <fieldset id="disabled-fieldset" disabled>
        <legend>Legend controls <SearchBar id="legend" label="Legend query" name="legend" defaultValue="Legend" onChange={change('legend')} /><input id="bare-legend" aria-label="Bare legend" name="bareLegend" defaultValue="Legend" /></legend>
        <SearchBar id="inherited" label="Inherited disabled" name="inherited" defaultValue="Disabled" onChange={change('inherited')} onSearch={search('inherited')} />
        <input id="bare-inherited" aria-label="Bare inherited disabled" name="bareInherited" defaultValue="Disabled" />
      </fieldset>
      <button id="native-reset" type="reset">Reset native pair</button><button type="submit">Submit native pair</button>
    </form>
    <SearchBar id="external" label="External owner" name="external" form="native-form" defaultValue="Outside" onSearch={search('external')} onChange={change('external')} />
    <input id="bare-external" aria-label="Bare external" name="bareExternal" form="native-form" defaultValue="Outside" />
    <input id="after" aria-label="After native tests" />
  </>;
}

function Hidden() {
  return <>
    <p>Root hidden with ordinary SearchBar props:</p>
    <SearchBar id="hidden-root" hidden label="Hidden root query" defaultValue="Should be hidden" />
    <div id="native-hidden-div" hidden><input aria-label="Native hidden root query" defaultValue="Should be hidden" /></div>
    <p>Input hidden through accepted native inputProps:</p>
    <SearchBar id="hidden-input" label="Hidden input query" defaultValue="Hidden input" inputProps={{ hidden: true }} />
    <input id="native-hidden-input" hidden aria-label="Bare hidden input" defaultValue="Hidden input" />
    <p>Inert wrapper:</p>
    <SearchBar id="inert" inert label="Inert query" defaultValue="Cannot edit" onChange={change('inert')} />
    <div inert><input id="native-inert" aria-label="Bare inert query" defaultValue="Cannot edit" /></div>
    <input id="after" aria-label="After visibility tests" />
  </>;
}

function Stress() {
  return <>
    <input id="before" aria-label="Before stress" />
    <div id="constrained" style={{ width, maxWidth: '100%', overflow: 'hidden', padding: 0, border: '1px solid gray' }}>
      <SearchBar id="stress-bar" fullWidth label="Знайти найдешевший маршрут у міжнародному напрямку" defaultValue={'Київ — 東京 — الرياض — '.repeat(10)} clearText="Очистити пошуковий запит" onChange={change('stress')} trailing={<Trail />} />
      <div id="neighbor">Following content</div>
    </div>
    <div style={{width, maxWidth:'100%'}}><SearchBar id="omitted" label="No leading icon" leading={null} defaultValue="Lisbon" trailing={<Trail />} /></div>
    <SearchBar id="no-clear" label="No clear" defaultValue="Tokyo" disableClearable />
    <input id="after" aria-label="After stress" />
  </>;
}

function Overlay() {
  const [open,setOpen] = useState(false);
  return <>
    <Button id="open-dialog" onClick={() => setOpen(true)}>Open search dialog</Button>
    <Dialog open={open} onClose={() => setOpen(false)} initialFocus={false}>
      <DialogTitle>Find a destination</DialogTitle><DialogContent>
        <form onSubmit={submit('dialog')}><SearchBar id="dialog-bar" label="Dialog query" name="dialogQuery" defaultValue="Porto" onChange={change('dialog')} onSearch={search('dialog')} /><Button type="submit">Find</Button><Button onClick={() => setOpen(false)}>Close</Button></form>
      </DialogContent>
    </Dialog>
    <input id="after" aria-label="After dialog" />
  </>;
}

const picked = (themes as any)[brand] ?? themes.material;
const timing = (motion as any)[scheme] ?? motion.expressive;
const theme = { ...picked, ...timing, cssVariables: { ...picked.cssVariables, ...timing.cssVariables, ...(large ? {'--md-sys-typescale-body-large-size':'32px','--md-sys-typescale-body-large-line-height':'48px'} : {}) } };
const style = document.createElement('style');
style.textContent = 'body{margin:16px;font-family:Roboto,sans-serif}main{padding:16px;min-height:100vh;box-sizing:border-box}section{margin-top:20px}form>*,section>*{margin-block:8px}fieldset{max-width:700px}input:not([data-md3-search-input]){min-height:28px}#hint{font-size:14px}button{min-height:32px}#neighbor{margin-top:8px}h2{font-size:18px}';
document.head.append(style);
createRoot(document.getElementById('root')!).render(<ThemeProvider theme={theme} colorScheme={mode as any} dir={dir} data-harness-version="search-bar-v1" data-scenario={scenario}><main>{scenario === 'native' ? <Native /> : scenario === 'hidden' ? <Hidden /> : scenario === 'stress' ? <Stress /> : scenario === 'dialog' ? <Overlay /> : <Main />}</main></ThemeProvider>);
