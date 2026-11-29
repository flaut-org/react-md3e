import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Chip, ChipSet, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from './themes.json';

const star = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" /></svg>;
const events: any[] = [];
const log = (type: string, data: any = {}) => { events.push({ type, ...data, at: performance.now() }); window.dispatchEvent(new Event('qa-log')); };
(window as any).qaEvents = events;
const SpanDelete = React.forwardRef<HTMLSpanElement, any>((props, ref) => <span {...props} ref={ref} />);

function App() {
  const params = new URLSearchParams(location.search);
  const [scheme] = useState(params.get('scheme') || 'expressive');
  const [dark] = useState(params.get('dark') === '1');
  const [controlled] = useState(true);
  const [items, setItems] = useState(['Alpha', 'Disabled neighbor', 'Beta', 'Gamma']);
  const [open, setOpen] = useState(false);
  const [cancelReset, setCancelReset] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<HTMLButtonElement>(null);
  const slotRef = useRef<HTMLButtonElement>(null);
  const theme = params.get('brand') === '1' ? themes.forest : themes[scheme];
  const remove = (label: string) => (event: any) => { log('remove', { label, eventType: event.type }); };

  return <ThemeProvider theme={theme} colorScheme={dark ? 'dark' : 'light'} data-harness-version="chip-v1">
    <style>{`
      * { box-sizing: border-box; } body { margin: 0; font-family: Roboto, sans-serif; }
      main { padding: 24px; color: var(--md-sys-color-on-surface); background: var(--md-sys-color-surface); }
      section { margin-block: 24px; border: 1px solid #8885; border-radius: 8px; padding: 16px; }
      h1 { margin: 0; font-size: 26px; } h2 { margin-top: 0; font-size: 18px; }
      .row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding-block: 12px; }
      .constrained { width: min(260px, 100%); overflow: auto; padding: 12px 8px; transform: translateZ(0); border: 1px dashed #999; }
      .scene { display: flex; flex-wrap: wrap; gap: 16px; }
      .scene > section { flex: 1 1 420px; min-width: 0; }
      button, input { font: inherit; } input { max-width: 180px; }
      @media (max-width: 500px) { main { padding: 8px; } section { padding: 12px; } }
    `}</style>
    <main>
      <h1>Chip independent QA</h1>
      <div className="scene">
      <section data-scene="core"><h2>Selection and actions</h2>
        <input aria-label="Before core" id="before-core" />
        <div className="row">
          <Chip id="assist" ref={rootRef} kind="assist" label="Assist action" icon={star} onClick={() => log('assist')} slotProps={{ action: { ref: actionRef } }} />
          <Chip id="suggest" kind="suggestion" label="Suggestion" variant="elevated" onClick={() => log('suggest')} />
          <Chip id="filter" kind="filter" label="Filter flight" shape="expressive" onSelectedChange={(_, selected) => log('selection', { selected })} />
          <Chip id="controlled" kind="filter" label="Held selected" selected={controlled} onSelectedChange={(_, selected) => log('controlled', { selected })} />
          <Chip id="false-veto" kind="filter" label="False veto" onSelectedChange={() => { log('false-veto'); return false; }} />
          <Chip id="prevent-veto" kind="filter" label="Event veto" onSelectedChange={event => { log('event-veto'); event.preventDefault(); }} />
          <Chip id="click-veto" kind="filter" label="Click veto" onClick={event => { log('click-veto'); event.preventDefault(); }} />
          <Chip id="disabled" kind="filter" label="Disabled filter" disabled onClick={() => log('disabled-primary')} onDelete={() => log('disabled-delete')} />
          <Chip id="read-only" kind="input" label="Read only" readOnly selected shape="expressive" avatar="RO" onClick={() => log('read-only-primary')} onDelete={() => log('read-only-delete')} />
          <Chip id="passive" kind="input" label="Passive token" />
          <Chip id="selectable-input" kind="input" label="Selectable input" defaultSelected={false} />
          <Chip id="dragged" kind="assist" label="Dragged state" dragged icon={star} />
        </div>
        <input aria-label="After core" id="after-core" />
        <button id="refs" onClick={() => log('refs', { root: rootRef.current?.tagName, action: actionRef.current?.tagName, slot: slotRef.current?.tagName })}>Check refs</button>
      </section>
      <section data-scene="remove"><h2>Independent removal</h2>
        <div className="row">
          <Chip id="short" kind="input" label="A" onClick={() => log('short-primary')} onDelete={remove('A')} />
          <Chip id="compound" kind="input" label="Long recipient" avatar="AM" onClick={() => log('compound-primary')} onDelete={remove('Long recipient')} />
          <Chip id="protected" kind="input" label="Retained recipient" onDelete={event => { event.preventDefault(); log('retained'); }} />
          <Chip id="native-slot" kind="input" label="Native slot" slots={{ deleteButton: 'button' }} onDelete={remove('native-slot')} />
          <Chip id="span-slot" kind="input" label="Intrinsic span" slots={{ deleteButton: 'span' }} onDelete={remove('span-slot')} />
          <Chip id="function-slot" kind="input" label="Function span" slots={{ deleteButton: SpanDelete }} slotProps={{ deleteButton: { ref: slotRef } }} onDelete={remove('function-slot')} />
          <Chip id="function-disabled" kind="input" label="Disabled function" slots={{ deleteButton: SpanDelete }} disabled onDelete={remove('function-disabled')} />
        </div>
        <ChipSet aria-label="Removal focus" id="removal-set">{items.map(label => <Chip key={label} kind="input" label={label} disabled={label === 'Disabled neighbor'} onClick={() => log('set-primary', { label })} onDelete={event => { log('set-remove', { label, eventType: event.type }); setItems(values => values.filter(value => value !== label)); }} />)}</ChipSet>
      </section>
      </div>
      <section data-scene="boundary"><h2>Constrained content and RTL</h2>
        <div className="row">
          <div className="constrained" id="constrained"><div style={{ overflow: 'hidden', paddingBlock: 8 }}><Chip id="long" kind="input" label="A very long recipient name which must remain accessible in a small constrained parent" avatar="AM" style={{ maxWidth: 160 }} onClick={() => log('long-primary')} onDelete={remove('long')} /></div></div>
          <div className="constrained" dir="rtl"><Chip id="rtl" kind="input" label="مستلم طويل الاسم" avatar="م" style={{ maxWidth: 210 }} onClick={() => log('rtl-primary')} onDelete={remove('rtl')} /></div>
          <div className="constrained" dir="rtl"><Chip id="rtl-filter" kind="filter" label="بدون توقف" icon={star} shape="expressive" /></div>
        </div>
        <div className="row">
          <Chip id="hidden-chip" hidden kind="assist" label="Hidden chip" onClick={() => log('hidden')} />
          <div id="hidden-native" hidden><button>Hidden native button</button></div>
          <Chip id="hidden-passive" hidden kind="input" label="Hidden passive" />
          <button id="forced-auto" style={{ forcedColorAdjust: 'auto' }}>Native auto color</button>
          <button id="forced-none" style={{ forcedColorAdjust: 'none', background: '#ab0055', color: '#fff' }}>Native fixed color</button>
        </div>
      </section>
      <section data-scene="forms"><h2>Native forms and fieldsets</h2>
        <form id="action-form" onSubmit={event => { event.preventDefault(); const submitter = (event.nativeEvent as SubmitEvent).submitter; log('submit', { submitter: submitter?.id, values: Array.from(new FormData(event.currentTarget, submitter as HTMLButtonElement).entries()) }); }} onReset={event => { log('reset', { cancelled: cancelReset }); if (cancelReset) event.preventDefault(); }}>
          <input name="query" defaultValue="initial" aria-label="Reset query" />
          <div className="row">
            <Chip id="default-action" kind="assist" label="Default button" onClick={() => log('default-action')} />
            <Chip id="submit-chip" kind="assist" label="Submit chip" type="submit" name="intent" value="chip" slotProps={{ action: { id: 'submit-chip-action' } }} />
            <button id="submit-native" type="submit" name="intent" value="native">Submit native</button>
            <Chip id="reset-chip" kind="suggestion" label="Reset chip" type="reset" />
            <button id="reset-native" type="reset">Reset native</button>
          </div>
          <fieldset disabled><legend>Enabled legend <Chip id="legend-chip" kind="assist" label="Legend chip" onClick={() => log('legend-chip')} /><button id="legend-native" onClick={() => log('legend-native')} type="button">Legend native</button></legend>
            <Chip id="fieldset-chip" kind="assist" label="Fieldset chip" onClick={() => log('fieldset-chip')} />
            <button id="fieldset-native" onClick={() => log('fieldset-native')} type="button">Fieldset native</button>
          </fieldset>
        </form>
        <Chip id="external-submit" kind="suggestion" label="External submit" type="submit" form="action-form" name="intent" value="external" />
        <label><input id="cancel-reset" type="checkbox" checked={cancelReset} onChange={event => setCancelReset(event.target.checked)} />Cancel reset</label>
      </section>
      <section data-scene="overlay"><h2>Overlay integration</h2><button id="open-dialog" onClick={() => setOpen(true)}>Open chip dialog</button>
        <Dialog open={open} onClose={() => setOpen(false)}><DialogTitle>Chip integration</DialogTitle><DialogContent>
          <Chip kind="filter" label="Dialog filter" />
          <Popover aria-label="Chip nested popover" trigger={<button>Nested chip popover</button>}><Chip kind="input" label="Nested recipient" onDelete={remove('nested')} /><button onClick={() => setOpen(false)}>Close all</button></Popover>
          <button onClick={() => setOpen(false)}>Close chip dialog</button>
        </DialogContent></Dialog>
      </section>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
