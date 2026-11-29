import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ButtonGroup, ButtonGroupButton, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

declare global { interface Window { qa: { events: unknown[]; refs: Record<string, unknown> }; } }
window.qa = { events: [], refs: {} };
const log = (type: string, extra: unknown = {}) => window.qa.events.push({ type, extra, time: performance.now() });
const icon = <svg viewBox="0 0 24 24" aria-label="decorative test icon"><path fill="currentColor" d="M12 2 22 12 12 22 2 12Z" /></svg>;

function NativeForm({ bare = false }: { bare?: boolean }) {
  const id = bare ? 'bare' : 'product';
  const [cancelReset, setCancelReset] = useState(false);
  const item = (type: 'submit' | 'reset', text: string) => bare ?
    <button id={`${id}-${type}`} type={type} name="choice" value={type} onClick={() => log(`${id}-${type}-click`)}>{text}</button> :
    <ButtonGroupButton id={`${id}-${type}`} value={type} type={type} name="choice" onClick={() => log(`${id}-${type}-click`)}>{text}</ButtonGroupButton>;
  return <form id={`${id}-form`} onSubmit={event => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
    log(`${id}-submit`, { submitter: submitter.id, value: submitter.value, data: [...new FormData(event.currentTarget, submitter).entries()] });
  }} onReset={event => {
    log(`${id}-reset-event`, { before: event.defaultPrevented });
    if (cancelReset) event.preventDefault();
    log(`${id}-reset-final`, { prevented: event.defaultPrevented });
  }}>
    <label>{id} text <input id={`${id}-text`} name="text" defaultValue="initial" /></label>
    <label><input id={`${id}-cancel`} type="checkbox" checked={cancelReset} onChange={event => setCancelReset(event.target.checked)} />Cancel {id} reset</label>
    {bare ? <>{item('submit', 'Bare submit')}{item('reset', 'Bare reset')}</> : <ButtonGroup selectionMode="none" aria-label="Native action form">{item('submit', 'Product submit')}{item('reset', 'Product reset')}<ButtonGroupButton id="product-default" value="default" onClick={() => log('product-default')}>Default type</ButtonGroupButton></ButtonGroup>}
  </form>;
}

function App() {
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dialog, setDialog] = useState(false);
  const ref = useRef<HTMLButtonElement | null>(null);
  return <ThemeProvider colorScheme={dark ? 'dark' : 'light'}>
    <style>{`body{margin:0;font:16px Roboto,Arial,sans-serif}main{padding:24px;max-width:1000px}section{padding:14px 0;border-bottom:1px solid #888}h1{font-size:24px}h2{font-size:18px}form{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:12px 0}label{display:inline-flex;gap:6px}input[type=text],input:not([type]){width:100px}button:not([data-md3-button]){margin:4px;padding:6px}#stress{width:260px;max-width:100%;overflow:auto;border:1px solid #888;padding:10px}#stress [data-md3-button-group]{max-inline-size:none}#stress [data-md3-button]{white-space:nowrap}#standard{width:600px;max-width:100%}.spacer{height:8px}.largeText{font-size:200%}`}</style>
    <main data-harness-version="bgb-v1">
      <h1>ButtonGroupButton audit</h1>
      <button id="theme" onClick={() => setDark(value => !value)}>Change theme</button>
      <button id="loading-control" onClick={() => setLoading(value => !value)}>Change loading</button>
      <input id="entry" aria-label="Entry sentinel" />
      <section id="actions"><h2>Own action and unavailable states</h2>
        <ButtonGroup aria-label="Own actions" selectionMode="none">
          <ButtonGroupButton id="action" value="act" startIcon={icon} endIcon={icon} ref={node => { ref.current = node; window.qa.refs.action = node?.tagName; }} onClick={event => log('action', { detail: event.detail })}>Action</ButtonGroupButton>
          <ButtonGroupButton id="disabled" value="disabled" disabled onClick={() => log('disabled')}>Disabled action</ButtonGroupButton>
          <ButtonGroupButton id="loading" value="loading" loading={loading} loadingIndicator={<span>•</span>} onClick={() => log('loading')}>Save changes</ButtonGroupButton>
        </ButtonGroup>
        <input id="exit" aria-label="Exit sentinel" />
      </section>
      <section><h2>Native action form controls</h2><NativeForm /><NativeForm bare />
        <form id="toggle-form" onSubmit={event => { event.preventDefault();const submitter=(event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;log('toggle-submit',{value:submitter.value,data:[...new FormData(event.currentTarget,submitter)]}); }}>
          <ButtonGroup aria-label="Toggle submit"><ButtonGroupButton id="toggle-submit" value="toggle-value" type="submit" name="choice" onClick={() => log('toggle-submit-click')}>Toggle submit</ButtonGroupButton></ButtonGroup>
        </form>
      </section>
      <section><h2>Native fieldset and hidden</h2>
        <fieldset disabled><legend>Disabled fieldset with <ButtonGroup selectionMode="none" aria-label="Legend actions"><ButtonGroupButton id="legend-product" value="legend" onClick={() => log('legend-product')}>Legend product</ButtonGroupButton></ButtonGroup><button id="legend-bare" onClick={() => log('legend-bare')}>Legend bare</button></legend>
          <ButtonGroup selectionMode="none" aria-label="Fieldset actions"><ButtonGroupButton id="fieldset-product" value="fieldset" onClick={() => log('fieldset-product')}>Fieldset product</ButtonGroupButton></ButtonGroup><button id="fieldset-bare" onClick={() => log('fieldset-bare')}>Fieldset bare</button>
        </fieldset>
        <ButtonGroup selectionMode="none" aria-label="Hidden actions"><ButtonGroupButton id="hidden-product" value="hidden" hidden onClick={() => log('hidden-product')}>Hidden product</ButtonGroupButton><ButtonGroupButton id="shown-product" value="shown">Shown product</ButtonGroupButton></ButtonGroup>
        <button id="hidden-bare" hidden onClick={() => log('hidden-bare')}>Hidden bare</button>
      </section>
      <section id="coupled"><h2>Bounded coupling</h2>
        <ButtonGroup id="standard" variant="standard" aria-label="Standard actions" selectionMode="none"><ButtonGroupButton id="std-one" value="one" onClick={() => log('std-one')}>Previous</ButtonGroupButton><ButtonGroupButton id="std-two" value="two" onClick={() => log('std-two')}>Continue</ButtonGroupButton><ButtonGroupButton id="std-three" value="three" onClick={() => log('std-three')}>Later</ButtonGroupButton></ButtonGroup><div id="after-marker">Surrounding content</div>
        <input id="choice-entry" aria-label="Choice entry" />
        <ButtonGroup id="choices" aria-label="Connected choices" defaultValue="one" onChange={(_event, value) => log('change', value)}><ButtonGroupButton id="choice-one" value="one" onClick={() => log('choice-one')}>First</ButtonGroupButton><ButtonGroupButton id="choice-disabled" value="disabled" disabled>Unavailable</ButtonGroupButton><ButtonGroupButton id="choice-two" value="two" onClick={() => log('choice-two')}>Second</ButtonGroupButton></ButtonGroup>
        <input id="choice-exit" aria-label="Choice exit" />
        <ButtonGroup aria-label="Prevented choice" defaultValue="one"><ButtonGroupButton id="prevent-one" value="one">Kept</ButtonGroupButton><ButtonGroupButton id="prevent-two" value="two" onClick={event => {event.preventDefault();log('prevented');}}>Prevented</ButtonGroupButton></ButtonGroup>
      </section>
      <section><h2>Localized constraints</h2><div id="stress" dir="rtl"><ButtonGroup aria-label="Localized actions" selectionMode="none"><ButtonGroupButton id="long" value="long" startIcon={icon} endIcon={icon} onClick={() => log('long')}>Зберегти налаштування подорожі / Save travel settings</ButtonGroupButton></ButtonGroup></div></section>
      <section><h2>Nested overlay integration</h2><button id="open-dialog" onClick={() => setDialog(true)}>Open dialog</button>
        <Dialog open={dialog} onClose={() => setDialog(false)}><DialogTitle>Nested audit</DialogTitle><DialogContent><Popover aria-label="Action panel" trigger={<button id="open-popover">Open actions</button>}><ButtonGroup aria-label="Nested actions" selectionMode="none"><ButtonGroupButton id="nested-action" value="nested" onClick={() => log('nested')}>Nested action</ButtonGroupButton></ButtonGroup></Popover><button id="close-dialog" onClick={() => setDialog(false)}>Close dialog</button></DialogContent></Dialog>
      </section>
    </main>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
