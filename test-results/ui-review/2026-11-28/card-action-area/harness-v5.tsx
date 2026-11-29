import enlargedTheme from "./enlarged-theme.json";
import standardTheme from "./standard-theme.json";
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Card, CardActionArea, CardActions, ThemeProvider, Dialog, DialogTitle, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

declare global { interface Window { qaEvents: any[]; qaRefs: Record<string, Element | null>; } }
window.qaEvents = [];
window.qaRefs = {};
const log = (id: string, type: string, extra: object = {}) => window.qaEvents.push({ id, type, time: performance.now(), ...extra });
const ref = (id: string) => (node: any) => { window.qaRefs[id] = node; };
const events = (id: string) => ({
  onClick: (e: any) => log(id, 'click', { button: e.button, detail: e.detail, metaKey: e.metaKey, ctrlKey: e.ctrlKey, defaultPrevented: e.defaultPrevented }),
  onAuxClick: (e: any) => log(id, 'auxclick', { button: e.button }),
  onFocus: () => log(id, 'focus'), onBlur: () => log(id, 'blur'),
  onKeyDown: (e: any) => log(id, 'keydown', { key: e.key, repeat: e.repeat }),
  onKeyUp: (e: any) => log(id, 'keyup', { key: e.key }),
  onPointerDown: (e: any) => log(id, 'pointerdown', { pointerType: e.pointerType }),
  onPointerUp: (e: any) => log(id, 'pointerup', { pointerType: e.pointerType }),
  onPointerCancel: (e: any) => log(id, 'pointercancel', { pointerType: e.pointerType }),
});
const text = <span className="body"><strong>Mountain escape</strong>{" "}<span className="description">An alpine lake and a quiet weekend.</span></span>;
const longText = 'Mountain escape with a quiet weekend beside an alpine lake — Подорож до гір та озера — رحلة هادئة إلى الجبال والبحيرة. '.repeat(3);

function Main() {
  const [disabled, setDisabled] = useState(false);
  const [mounted, setMounted] = useState(true);
  return <>
    <label>Before action<input id="before" /></label>
    <div className="grid" id="action-grid">
      <Card id="primary-card" variant="elevated"><CardActionArea id="primary" ref={ref('primary')} aria-label="Open Mountain escape An alpine lake and a quiet weekend." aria-describedby="primary-description" disabled={disabled} {...events('primary')}>{text}</CardActionArea><CardActions id="primary-actions"><button id="save" {...events('save')}>Save trip</button></CardActions></Card>
      <Card id="link-card"><CardActionArea id="link" ref={ref('link')} href="#destination" aria-label="Read Mountain escape An alpine lake and a quiet weekend." {...events('link')}>{text}</CardActionArea></Card>
      <Card><CardActionArea id="disabled-button" disabled {...events('disabled-button')}><span className="body">Unavailable journey</span></CardActionArea></Card>
      <Card><CardActionArea id="disabled-link" href="#disabled-destination" disabled {...events('disabled-link')}><span className="body">Unavailable guide</span></CardActionArea></Card>
      <Card><CardActionArea id="no-ripple" disableRipple {...events('no-ripple')}><span className="body">No ripple journey</span></CardActionArea></Card>
      <Card><CardActionArea id="cancel" {...events('cancel')} onClick={(e) => { e.preventDefault(); log('cancel', 'click'); }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); } log('cancel', 'keydown', { key: e.key }); }}><span className="body">Canceled key action</span></CardActionArea></Card>
    </div>
    <p id="primary-description">Opens the trip details without changing this page.</p>
    <div className="controls"><button id="toggle-disabled" onClick={() => setDisabled(!disabled)}>Toggle unavailable</button><button id="toggle-mount" onClick={() => setMounted(!mounted)}>Toggle mounted</button></div>
    <div className="controls"><button id="native-button" type="button" {...events('native-button')}>Native action</button><a id="native-link" href="#destination" {...events('native-link')}>Native guide</a></div>
    <div className="controls"><CardActionArea id="target-link" href="?target=opened" target="_blank" rel="noopener" {...events('target-link')}>Open target</CardActionArea><CardActionArea id="download-link" href="data:text/plain,Trip%20guide" download="trip-guide.txt" {...events('download-link')}>Download guide</CardActionArea></div>
    {mounted && <CardActionArea id="mounted" ref={ref('mounted')} {...events('mounted')}>Mount lifecycle</CardActionArea>}
    <label>After action<input id="after" /></label>
    <div className="spacer" /><p id="destination" tabIndex={-1}>Trip destination</p>
  </>;
}

function Forms() {
  const submit = (event: any) => { event.preventDefault(); const submitter = event.nativeEvent.submitter; log('form', 'submit', { submitter: submitter?.id, data: [...new FormData(event.currentTarget, submitter).entries()] }); };
  return <>
    <form id="form" onSubmit={submit} onReset={() => log('form', 'reset')}>
      <label>Traveler<input id="traveler" name="traveler" defaultValue="Ada" /></label>
      <div className="grid">
        <Card><CardActionArea id="default-form" {...events('default-form')}>Default type</CardActionArea></Card>
        <Card><CardActionArea id="submit-form" type="submit" name="intent" value="book" {...events('submit-form')}>Submit booking</CardActionArea></Card>
        <Card><CardActionArea id="reset-form" type="reset" {...events('reset-form')}>Reset booking</CardActionArea></Card>
        <Card><CardActionArea id="cancel-submit" type="submit" onClick={(e) => { e.preventDefault(); log('cancel-submit', 'click'); }}>Canceled submit</CardActionArea></Card>
      </div>
      <button id="native-submit" type="submit" name="intent" value="native" {...events('native-submit')}>Native submit</button><button id="native-reset" type="reset">Native reset</button>
    </form>
    <CardActionArea id="external-submit" form="form" type="submit" name="intent" value="external">External submit</CardActionArea>
    <fieldset id="fieldset" disabled><legend>Unavailable choices <CardActionArea id="legend-library" {...events('legend-library')}>Legend library</CardActionArea><button id="legend-native" type="button" {...events('legend-native')}>Legend native</button></legend><CardActionArea id="fieldset-library" {...events('fieldset-library')}>Fieldset library</CardActionArea><button id="fieldset-native" type="button" {...events('fieldset-native')}>Fieldset native</button><CardActionArea id="fieldset-link" href="#fieldset-destination" {...events('fieldset-link')}>Fieldset link stays native</CardActionArea></fieldset>
    <section id="hidden-section"><h2>Hidden property comparison</h2><CardActionArea id="hidden-button" hidden {...events('hidden-button')}>Hidden library button</CardActionArea><button id="hidden-native-button" hidden type="button" {...events('hidden-native-button')}>Hidden native button</button><CardActionArea id="hidden-link" href="#hidden-destination" hidden {...events('hidden-link')}>Hidden library link</CardActionArea><a id="hidden-native-link" href="#hidden-destination" hidden>Hidden native link</a></section>
    <div hidden><CardActionArea id="hidden-parent" {...events('hidden-parent')}>Hidden parent</CardActionArea></div>
    <label>After forms<input id="after" /></label>
  </>;
}

function Layout() {
  return <><label>Before layout<input id="before" /></label><div id="layout-grid" className="layout-grid">{(['filled', 'elevated', 'outlined'] as const).map((variant) => <Card id={`layout-card-${variant}`} key={variant} variant={variant}><CardActionArea id={`layout-${variant}`} {...events(`layout-${variant}`)}><span id={`text-${variant}`} className="body long">{longText}</span></CardActionArea><CardActions><button {...events(`save-${variant}`)}>Save رحلة</button></CardActions></Card>)}</div><div id="scroll-parent"><div style={{ height: 160 }} /><Card id="scroll-card"><CardActionArea id="scroll-action" {...events('scroll-action')}><span className="body">Reachable action in scrolling parent</span></CardActionArea></Card><div style={{ height: 160 }} /></div><label>After layout<input id="after" /></label></>;
}

function Overlays() {
  const [open, setOpen] = useState(false);
  return <><Card><CardActionArea id="open-dialog" onClick={() => setOpen(true)}><span className="body">Open trip dialog</span></CardActionArea></Card><Dialog open={open} onClose={() => setOpen(false)}><DialogTitle>Trip dialog</DialogTitle><div style={{ padding: 24 }}><Card><CardActionArea id="dialog-action" {...events('dialog-action')}><span className="body">Explore from dialog</span></CardActionArea></Card><Popover aria-label="Trip details" trigger={<button id="open-popover">Open details</button>}><Card><CardActionArea id="popover-action" {...events('popover-action')}><span className="body">Book from nested popover</span></CardActionArea></Card></Popover><button id="close-dialog" onClick={() => setOpen(false)}>Close trip dialog</button></div></Dialog></>;
}

const query = new URLSearchParams(location.search);
const mode = query.get('mode') || 'main';
const direction = query.get('dir') || 'ltr';
const scale = Number(query.get('scale') || 1);
document.documentElement.dir = direction;
const style = document.createElement('style');
style.textContent = `body{margin:0;font-family:Roboto,sans-serif;} .shell{padding:24px;min-height:100vh;box-sizing:border-box;} h1{font-size:24px;margin:0 0 20px} label{display:block;margin:10px 0} label input{margin:0 8px} .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),340px));gap:20px;margin:20px 0} .body{display:block;padding:16px;line-height:1.5;} .description{display:block;font-size:.9em;margin-top:8px} .controls{display:flex;flex-wrap:wrap;gap:16px;margin:16px 0} .controls>*{flex:1;min-width:120px} .layout-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),220px));gap:20px;max-width:100%;} .long{overflow-wrap:normal} #scroll-parent{margin-top:16px;height:170px;overflow:auto;width:min(240px,100%);transform:translateZ(0);border:1px solid currentColor;} .spacer{height:650px} #fieldset{margin:24px 0} button,a{font:inherit;} input{font-size:16px;max-width:160px;}`;
document.head.append(style);
createRoot(document.getElementById('root')!).render(<ThemeProvider theme={scale === 2 ? enlargedTheme : query.get("scheme") === "standard" ? standardTheme : undefined} colorScheme={query.get('theme') === 'dark' ? 'dark' : 'light'} className="shell" style={{ fontSize: `${16 * scale}px` }} data-harness-version="card-action-area-v5"><h1>CardActionArea independent QA — {mode}</h1>{query.get("forced") === "1" && <div><button id="native-auto" style={{ color: "#112233", backgroundColor: "#ddeeff" }}>Native auto colors</button><button id="native-none" style={{ color: "#112233", backgroundColor: "#ddeeff", forcedColorAdjust: "none" }}>Native preserve colors</button></div>}{mode === 'forms' ? <Forms /> : mode === 'layout' ? <Layout /> : mode === 'overlays' ? <Overlays /> : <Main />}</ThemeProvider>);
