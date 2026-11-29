import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Collapsible, Dialog, DialogContent, DialogTitle, Popover, ThemeProvider } from '@flaut-travel/react-md3e';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import themes from '../../../../stories/themes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const params = new URLSearchParams(location.search);
const qa = { events: [], refs: {}, clicks: {}, version: 'collapsible-v1' };
window.__qa = qa;
const log = (key, next, event) => qa.events.push({ key, next, type: event.type, constructor: event.constructor.name, target: event.target?.id || event.target?.textContent, defaultPrevented: event.defaultPrevented, at: performance.now() });
const clicked = (key) => { qa.clicks[key] = (qa.clicks[key] || 0) + 1; };
const NativeFunction = (props) => <button {...props} />;
const NonNativeFunction = (props) => <div {...props} />;

function MainContent({ extra = false, reference = false }) {
  return <div className="main-content"><p>Travel details stay in normal document flow.</p><label>Retained note<input id={reference ? 'reference-note' : 'retained-note'} defaultValue="Initial note" /></label>{extra && <p id={reference ? 'reference-extra' : 'extra-copy'}>Extra content grows after opening. This longer localized information must remain visible after resizing. Дополнительная информация о поездке должна оставаться читаемой.</p>}<button id={reference ? 'reference-action' : 'main-action'} type="button" onClick={() => clicked('main-action')}>Use details</button></div>;
}

function App() {
  const [controlled, setControlled] = useState(false);
  const [programmatic, setProgrammatic] = useState(false);
  const [extra, setExtra] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [trapClose, setTrapClose] = useState(true);
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    qa.refs = { root: rootRef.current?.id, panel: panelRef.current?.id, trigger: triggerRef.current?.tagName };
  }, []);

  const scheme = params.get('scheme') || 'expressive';
  const colorScheme = params.get('dark') ? 'dark' : 'light';
  const direction = params.get('rtl') ? 'rtl' : 'ltr';
  const scopeStyle = { ...motionSchemes[scheme].cssVariables, fontSize: params.get('large') ? '32px' : '16px' };
  return <ThemeProvider theme={params.get('forest') ? themes.forest : undefined} colorScheme={colorScheme} style={scopeStyle} dir={direction}>
    <style>{`
      * { box-sizing: border-box; } body { margin: 0; font-family: Roboto, sans-serif; }
      main { padding: 24px; color: var(--md-sys-color-on-surface); background: var(--md-sys-color-surface); min-height: 100vh; }
      section { margin-block-end: 28px; max-width: 700px; } h1 { font-size: 1.5em; } h2 { font-size: 1.1em; }
      button,input { font: inherit; } button { min-height: 32px; } label { display: block; } input { display: block; width: 100%; min-width: 0; }
      .case { border: 1px solid #888; padding: 12px; margin-block: 12px; }
      #motion-case { width: 360px; max-width: 100%; } #main-root { width: 100%; } #main-root > button { display: block; }
      .main-content { padding: 12px; display: grid; gap: 8px; line-height: 1.5; } .main-content p { margin: 0; } .after { height: 32px; background: #b6d8ac; color: #12330d; }
      #natural-reference { position: absolute; top: 0; left: -2000px; width: 360px; visibility: hidden; display: flow-root; }
      .non-native { border: 1px solid currentColor; padding: 6px; width: fit-content; } .non-native:focus-visible { outline: 3px solid blue; }
      #narrow-parent { width: 220px; max-width: 100%; } #narrow-parent p { overflow-wrap: anywhere; } #narrow-parent button { max-width: 100%; white-space: normal; }
      #scroll-parent { width: 260px; max-width: 100%; height: 130px; overflow: auto; border: 1px solid #888; }
      #hidden-parent { width: 260px; max-width: 100%; height: 100px; overflow: hidden; transform: translateZ(0); border: 1px solid #888; }
      .native-controls { display: flex; gap: 12px; } .forced-none { forced-color-adjust: none; background: rgb(10,100,200); color: white; }
      #main-trigger-wrap { display: block; } .tall { padding: 12px; min-height: 220px; } .wide-label { overflow-wrap: anywhere; }
    `}</style>
    <main data-harness-version="collapsible-v1">
      <h1>Collapsible independent QA</h1>
      <section id="motion-case" aria-label="Measured disclosure">
        <input aria-label="Before disclosure" id="before-main" />
        <Collapsible id="main-root" ref={rootRef} data-native="root-value" title="Root title" keepMounted trigger={<button type="button" data-testid="main-trigger" ref={triggerRef}>Travel details</button>} panelProps={{ id: 'main-panel', ref: panelRef, title: 'Panel title', 'data-native': 'panel-value' }} onOpenChange={(next, event) => log('main', next, event)}>
          <MainContent extra={extra} />
        </Collapsible>
        <div id="after-main" className="after">Following content</div>
        <input aria-label="After disclosure" id="after-input" />
        <button type="button" id="add-extra" onClick={() => setExtra((x) => !x)}>Toggle dynamic content</button>
      </section>
      <div id="natural-reference"><MainContent extra={extra} reference /></div>
      <section id="state-cases">
        <h2>State ownership and cancellation</h2>
        <Collapsible id="initial-open" defaultOpen trigger={<button type="button">Initially open</button>} onOpenChange={(n,e) => log('initial',n,e)}><p>Initially expanded content</p></Collapsible>
        <Collapsible id="controlled" open={controlled} onOpenChange={(n,e) => { log('controlled',n,e); setControlled(n); }} trigger={<button type="button">Controlled accepting</button>}><input aria-label="Controlled content" /></Collapsible>
        <Collapsible id="reject" open={false} onOpenChange={(n,e) => log('reject',n,e)} trigger={<button type="button">Controlled rejecting</button>}><p>Rejected content</p></Collapsible>
        <Collapsible id="cancel-false" onOpenChange={(n,e) => { log('false',n,e); return false; }} trigger={<button type="button">Cancel false</button>}><p>Cancelled false content</p></Collapsible>
        <Collapsible id="cancel-event" onOpenChange={(n,e) => { log('prevent',n,e); e.preventDefault(); }} trigger={<button type="button">Cancel event</button>}><p>Cancelled event content</p></Collapsible>
        <Collapsible id="disabled-root" disabled onOpenChange={(n,e) => log('disabled',n,e)} trigger={<button type="button">Disabled disclosure</button>}><p>Disabled content</p></Collapsible>
        <Collapsible id="trigger-disabled" onOpenChange={(n,e) => log('trigger-disabled',n,e)} trigger={<button type="button" disabled>Disabled trigger prop</button>}><p>Trigger disabled content</p></Collapsible>
        <Collapsible id="unmounted" trigger={<button type="button">Unmounting disclosure</button>} onOpenChange={(n,e) => log('unmounted',n,e)}><input aria-label="Unmounted note" defaultValue="Default unmounted" /></Collapsible>
        <button type="button" id="programmatic-toggle" onClick={() => setProgrammatic((x) => !x)}>Programmatic toggle</button>
        <Collapsible id="programmatic" open={programmatic} panelProps={{ 'aria-label': 'Programmatic details', role: 'region' }}><p>Programmatically controlled content</p></Collapsible>
        <Collapsible id="external-close" open={trapClose} keepMounted trigger={<button type="button" onClick={() => setTrapClose((x) => !x)}>External close test</button>}><input aria-label="Externally closed child" /><button type="button" onClick={() => setTrapClose(false)}>Close from content</button></Collapsible>
      </section>
      <section id="native-cases">
        <h2>Native and trigger composition</h2>
        <Collapsible id="intrinsic-span" trigger={<span className="non-native" data-testid="span-trigger">Span disclosure</span>} onOpenChange={(n,e) => log('span',n,e)}><p>Span details</p></Collapsible>
        <Collapsible id="function-div" trigger={<NonNativeFunction className="non-native" data-testid="function-trigger">Function div disclosure</NonNativeFunction>} onOpenChange={(n,e) => log('function',n,e)}><p>Function details</p></Collapsible>
        <Collapsible id="function-button" trigger={<NativeFunction type="button" data-testid="native-function-trigger">Function button disclosure</NativeFunction>} onOpenChange={(n,e) => log('native-function',n,e)}><p>Function button details</p></Collapsible>
        <Collapsible id="custom-id" trigger={<button type="button" id="consumer-trigger-id">Custom trigger id</button>}><p>Custom trigger name details</p></Collapsible>
        <Collapsible id="root-hidden" hidden defaultOpen trigger={<button type="button">Hidden root trigger</button>}><p>Hidden root content</p></Collapsible>
        <div id="bare-hidden" hidden><button>Bare hidden child</button></div>
        <Collapsible id="panel-hidden" defaultOpen trigger={<button type="button">Hidden panel disclosure</button>} panelProps={{ id: 'native-hidden-panel', hidden: true }}><button type="button">Should be natively hidden</button></Collapsible>
        <div id="bare-panel-hidden" hidden><button>Bare hidden panel child</button></div>
        <div className="native-controls"><button id="bare-button" type="button">Bare native</button><button id="auto-color" type="button">UA auto colors</button><button id="none-color" type="button" className="forced-none">UA none colors</button></div>
        <form id="form" onSubmit={(e) => { e.preventDefault(); clicked('form-submit'); }}><Collapsible id="form-disclosure" trigger={<button>Form disclosure</button>}><input name="detail" defaultValue="Form detail" /></Collapsible><Collapsible id="submit-disclosure" trigger={<button type="submit">Explicit submit disclosure</button>}><p>Submitted disclosure</p></Collapsible><button type="reset">Native reset</button></form>
        <fieldset disabled><legend>Native fieldset</legend><Collapsible id="fieldset-disclosure" onOpenChange={(n,e) => log('fieldset',n,e)} trigger={<button>Fieldset disclosure</button>}><p>Disabled by fieldset</p></Collapsible><button id="bare-fieldset-button">Bare fieldset button</button></fieldset>
      </section>
      <section id="layout-cases">
        <h2>Constrained and nested disclosure</h2>
        <div id="narrow-parent"><Collapsible defaultOpen trigger={<button type="button">Детали поездки / تفاصيل الرحلة</button>}><p>Localized disclosure text wraps without losing content. Дополнительная информация. تفاصيل الرحلة والنص الطويل.</p><p>unbroken-token-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p><button type="button" id="narrow-action" onClick={() => clicked('narrow')}>Use all narrow details</button></Collapsible></div>
        <div id="scroll-parent"><Collapsible defaultOpen trigger={<button type="button">Scrollable disclosure</button>}><div className="tall"><p>Intentional parent scrolling</p><button id="scroll-action" type="button" onClick={() => clicked('scroll')}>Bottom scroll action</button></div></Collapsible></div>
        <div id="hidden-parent"><Collapsible defaultOpen trigger={<button type="button">Hidden parent disclosure</button>}><div className="tall">Parent explicitly clips this long block.</div></Collapsible></div>
        <Collapsible id="outer" defaultOpen trigger={<button type="button">Outer disclosure</button>} onOpenChange={(n,e) => log('outer',n,e)}><Collapsible id="inner" trigger={<button type="button">Inner disclosure</button>} onOpenChange={(n,e) => log('inner',n,e)}><button id="inner-action" type="button" onClick={() => clicked('inner')}>Inner action</button></Collapsible><Popover aria-label="Disclosure popup" trigger={<Button>Open nested popup</Button>}><input aria-label="Popup input" /><button type="button" onClick={() => clicked('popup')}>Popup action</button></Popover></Collapsible>
        <button type="button" id="open-dialog" onClick={() => setDialog(true)}>Open dialog integration</button>
        <Dialog open={dialog} onClose={() => setDialog(false)} aria-labelledby="dialog-title"><DialogTitle id="dialog-title">Disclosure in dialog</DialogTitle><DialogContent><Collapsible id="dialog-disclosure" trigger={<Button>Modal details</Button>} keepMounted><input aria-label="Modal detail input" /><button type="button" onClick={() => clicked('modal')}>Modal detail action</button></Collapsible><button type="button" onClick={() => setDialog(false)}>Finish dialog</button></DialogContent></Dialog>
      </section>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')).render(<App />);
